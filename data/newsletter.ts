// ─────────────────────────────────────────────────────────────────────────────
// Newsletter share pages — X won't build link cards for *.substack.com URLs,
// so each post gets a page on this domain carrying the card tags, which then
// forwards readers to the Substack post. Add one entry per post to share.
// ─────────────────────────────────────────────────────────────────────────────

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

export const NEWSLETTER_POSTS: readonly NewsletterPost[] = [
  {
    slug: "openai-and-anthropic-say-go-post",
    title: "OpenAI and Anthropic say go post-quantum.",
    description:
      "This week AI labs found holes in internet encryption, Amazon gave away a huge coding model, and there's a 5-minute check you can run tonight. 3-minute read.",
    excerpt:
      "On Friday, OpenAI and Anthropic put out a joint statement. While testing unreleased models, both labs separately found weaknesses in some of the encryption the internet runs on.",
    cover: "/newsletter/openai-and-anthropic-say-go-post.jpg",
  },
];

export const findPost = (slug: string): NewsletterPost | undefined =>
  NEWSLETTER_POSTS.find((post) => post.slug === slug);

/** Static card image rendered from /read/<slug>/card. */
export const cardImage = (slug: string): string => `/newsletter/${slug}-card.jpg`;

export const substackUrl = (slug: string): string => `${SUBSTACK_URL}/p/${slug}`;
