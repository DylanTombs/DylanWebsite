#!/usr/bin/env node
// Make an X-friendly share link for a Substack post.
//
//   npm run share -- https://dylantombs.substack.com/p/<slug> [--no-push]
//
// Pulls the post from Substack, saves its cover, adds it to
// data/newsletter.json, renders the share card, then commits, pushes, waits
// for Vercel and prints https://www.dylantombs.com/read/<slug>.

import { execFileSync } from "node:child_process";
import { copyFile, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SITE_URL = "https://www.dylantombs.com";
const SUBSTACK_HOST = "dylantombs.substack.com";
const DATA_FILE = path.join(ROOT, "data/newsletter.json");
const COVER_SIZE = "w_1200,h_675,c_fill,f_jpg,q_auto:good,g_auto";
const EXCERPT_MAX = 200;
const DEPLOY_TIMEOUT_MS = 6 * 60 * 1000;
const POLL_MS = 10 * 1000;

const fail = (message) => {
  console.error(`\n✗ ${message}`);
  process.exit(1);
};

const step = (message) => console.log(`→ ${message}`);

const run = (cmd, args, opts = {}) =>
  execFileSync(cmd, args, { cwd: ROOT, stdio: "pipe", encoding: "utf8", ...opts });

function parseArgs(argv) {
  const push = !argv.includes("--no-push");
  const input = argv.find((arg) => !arg.startsWith("--"));
  if (!input) fail("Give a Substack post link: npm run share -- <url>");
  return { input, push };
}

function slugFrom(input) {
  if (/^[a-z0-9-]+$/.test(input)) return input;
  let url;
  try {
    url = new URL(input);
  } catch {
    fail(`Not a link or slug: ${input}`);
  }
  const match = url.pathname.match(/^\/p\/([a-z0-9-]+)\/?$/);
  if (!match) fail(`Expected a .../p/<post> link, got ${url.pathname}`);
  return match[1];
}

async function fetchPost(slug) {
  const res = await fetch(`https://${SUBSTACK_HOST}/api/v1/posts/${slug}`);
  if (res.status === 404) fail(`No published post "${slug}" on ${SUBSTACK_HOST}`);
  if (!res.ok) fail(`Substack returned ${res.status} for "${slug}"`);
  const post = await res.json();
  if (!post.title || !post.cover_image) fail(`Post "${slug}" needs a title and a cover image`);
  return post;
}

const stripTags = (html) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

// First paragraph, cut to whole sentences that fit in EXCERPT_MAX.
function excerptFrom(bodyHtml = "") {
  const first = bodyHtml.match(/<p[^>]*>(.*?)<\/p>/s);
  const text = first ? stripTags(first[1]) : "";
  const sentences = text.match(/[^.!?]+[.!?]+/g) ?? [text];
  const fitted = sentences.reduce(
    (acc, sentence) => ((acc + sentence).length <= EXCERPT_MAX ? acc + sentence : acc),
    "",
  );
  return (fitted || text.slice(0, EXCERPT_MAX)).trim();
}

// cover_image is a substackcdn fetch URL wrapping the original upload.
function originalCoverUrl(coverImage) {
  const marker = coverImage.indexOf("/https%3A");
  return marker === -1 ? coverImage : decodeURIComponent(coverImage.slice(marker + 1));
}

async function download(url, dest) {
  const res = await fetch(url);
  if (!res.ok) fail(`Couldn't download ${url} (${res.status})`);
  await writeFile(dest, Buffer.from(await res.arrayBuffer()));
}

async function saveCover(slug, coverImage) {
  const original = encodeURIComponent(originalCoverUrl(coverImage));
  const publicPath = `/newsletter/${slug}.jpg`;
  await download(
    `https://substackcdn.com/image/fetch/${COVER_SIZE}/${original}`,
    path.join(ROOT, "public", publicPath),
  );
  return publicPath;
}

async function upsertEntry(entry) {
  const posts = JSON.parse(await readFile(DATA_FILE, "utf8"));
  const exists = posts.some((p) => p.slug === entry.slug);
  const next = exists ? posts.map((p) => (p.slug === entry.slug ? entry : p)) : [...posts, entry];
  await writeFile(DATA_FILE, `${JSON.stringify(next, null, 2)}\n`);
  return exists;
}

// The card is rendered by app/read/[slug]/card at build time; keep it as a
// static JPG because that's what the share page points X at.
async function renderCard(slug) {
  try {
    run("npm", ["run", "build"]);
  } catch (err) {
    fail(`Site build failed:\n${err.stdout ?? ""}${err.stderr ?? ""}`);
  }
  const png = path.join(ROOT, ".next/server/app/read", slug, "card.body");
  const tmp = path.join(ROOT, `.next/${slug}-card.png`);
  const jpg = path.join(ROOT, "public/newsletter", `${slug}-card.jpg`);
  await copyFile(png, tmp);
  run("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "90", tmp, "--out", jpg]);
  await rm(tmp);
  return jpg;
}

function commitAndPush(slug, files) {
  run("git", ["add", ...files]);
  const staged = run("git", ["diff", "--cached", "--name-only"]).trim();
  if (!staged) return step("Nothing changed, skipping commit");
  run("git", ["commit", "-q", "-m", `feat: newsletter share page for ${slug}`]);
  run("git", ["push", "-q", "origin", "HEAD"]);
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForDeploy(pageUrl, cardUrl, commit) {
  const deadline = Date.now() + DEPLOY_TIMEOUT_MS;
  while (Date.now() < deadline) {
    const [page, card] = await Promise.all([fetch(pageUrl), fetch(cardUrl, { method: "HEAD" })]);
    const html = page.ok ? await page.text() : "";
    if (html.includes(cardUrl) && card.ok) return true;
    await sleep(POLL_MS);
  }
  return fail(`Not live after ${DEPLOY_TIMEOUT_MS / 60000} min (commit ${commit}). Check Vercel.`);
}

async function main() {
  const { input, push } = parseArgs(process.argv.slice(2));
  const slug = slugFrom(input);

  step(`Fetching "${slug}" from Substack`);
  const post = await fetchPost(slug);

  step("Saving cover image");
  const cover = await saveCover(slug, post.cover_image);

  const entry = {
    slug,
    title: post.title,
    description: post.subtitle || post.description || "",
    excerpt: excerptFrom(post.body_html),
    cover,
  };
  const existed = await upsertEntry(entry);

  step("Building site and rendering share card");
  const card = await renderCard(slug);

  const pageUrl = `${SITE_URL}/read/${slug}`;
  const cardUrl = `${SITE_URL}/newsletter/${slug}-card.jpg`;
  if (!push) {
    console.log(`\n✓ Ready locally (not pushed). Card: ${card}\n  ${pageUrl}`);
    return;
  }

  step("Committing and pushing");
  commitAndPush(slug, [DATA_FILE, path.join(ROOT, "public", cover), card]);
  const commit = run("git", ["rev-parse", "--short", "HEAD"]).trim();

  step("Waiting for Vercel to deploy");
  await waitForDeploy(pageUrl, cardUrl, commit);

  console.log(`\n✓ Live: ${pageUrl}`);
  if (existed) {
    console.log("  Note: X caches cards for days. If this link was pasted into X before,");
    console.log("  the old card may show until X refreshes it.");
  }
}

main().catch((err) => fail(err.stack ?? String(err)));
