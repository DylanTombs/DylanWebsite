import { readFile } from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";

import { NEWSLETTER_AUTHOR, NEWSLETTER_POSTS, findPost } from "@/data/newsletter";

// Renders a post's share card at /p/<slug>/card. X wouldn't load this PNG
// route directly as twitter:image, so save the output to
// public/newsletter/<slug>-card.jpg and the share page points at that file.

// 1200x630 is fully shown (no crop) in X's large card.
const size = { width: 1200, height: 630 };

const NAVY = "#1b2366";
const SUBTITLE = "#b9b8f5";

export function generateStaticParams() {
  return NEWSLETTER_POSTS.map(({ slug }) => ({ slug }));
}

const readAsset = (...parts: string[]) => readFile(path.join(process.cwd(), ...parts));

const publicDataUrl = async (publicPath: string, mime: string) =>
  `data:${mime};base64,${(await readAsset("public", publicPath)).toString("base64")}`;

const clamp = (lines: number) =>
  ({
    display: "block",
    lineClamp: lines,
    overflow: "hidden",
  }) as const;

export async function GET(_req: Request, { params }: { params: { slug: string } }) {
  const post = findPost(params.slug);
  if (!post) return new Response("Unknown newsletter post", { status: 404 });

  const [cover, avatar, regular, semibold, bold] = await Promise.all([
    publicDataUrl(post.cover, "image/jpeg"),
    publicDataUrl(NEWSLETTER_AUTHOR.avatar, "image/jpeg"),
    readAsset("assets/og/Inter-400.ttf"),
    readAsset("assets/og/Inter-600.ttf"),
    readAsset("assets/og/Inter-700.ttf"),
  ]);

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        position: "relative",
        fontFamily: "Inter",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={cover}
        alt=""
        width={1200}
        height={675}
        style={{ position: "absolute", top: -30, left: 0 }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundImage: `linear-gradient(to bottom, rgba(27,35,102,0) 20%, rgba(27,35,102,0.8) 48%, ${NAVY} 66%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 44,
          right: 120,
          bottom: 40,
          display: "flex",
          flexDirection: "column",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", marginBottom: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={avatar}
            alt=""
            width={44}
            height={44}
            style={{ borderRadius: 8, marginRight: 18 }}
          />
          <span style={{ fontSize: 24, fontWeight: 600, letterSpacing: 2, color: SUBTITLE }}>
            {NEWSLETTER_AUTHOR.name.toUpperCase()}
          </span>
        </div>
        <div
          style={{ ...clamp(2), fontSize: 44, fontWeight: 700, lineHeight: 1.15, marginBottom: 18 }}
        >
          {post.title}
        </div>
        <div
          style={{ ...clamp(1), fontSize: 28, fontWeight: 400, color: SUBTITLE, marginBottom: 20 }}
        >
          {post.description}
        </div>
        <div style={{ ...clamp(2), fontSize: 28, fontWeight: 400, lineHeight: 1.45 }}>
          {post.excerpt}
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Inter", data: regular, weight: 400, style: "normal" },
        { name: "Inter", data: semibold, weight: 600, style: "normal" },
        { name: "Inter", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
