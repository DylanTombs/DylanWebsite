// ─────────────────────────────────────────────────────────────────────────────
// Newsletter share pages — X won't build link cards for *.substack.com URLs,
// so each post gets a page on this domain carrying the card tags, which then
// forwards readers to the Substack post. Add one entry per post to share.
// ─────────────────────────────────────────────────────────────────────────────

import posts from "./newsletter.json";

export const SITE_URL = "https://www.dylantombs.com";
export const SUBSTACK_URL = "https://dylantombs.substack.com";

export const NEWSLETTER_AUTHOR = {
  name: "Dylan Tombs",
  /** Path under /public. */
  avatar: "/newsletter/avatar.jpg",
} as const;

export type NewsletterPost = {
  readonly slug: string;
  readonly title: string;
  /** Substack subtitle — also used as the meta description. */
  readonly description: string;
  /** Opening lines of the post, shown at the bottom of the card. */
  readonly excerpt: string;
  /** Cover image path under /public; drawn behind the card text. */
  readonly cover: string;
};

// Entries are written by `npm run share -- <substack post url>`.
export const NEWSLETTER_POSTS: readonly NewsletterPost[] = posts;

export const findPost = (slug: string): NewsletterPost | undefined =>
  NEWSLETTER_POSTS.find((post) => post.slug === slug);

/** Static card image rendered from /read/<slug>/card. */
export const cardImage = (slug: string): string => `/newsletter/${slug}-card.jpg`;

export const substackUrl = (slug: string): string => `${SUBSTACK_URL}/p/${slug}`;
