// ─────────────────────────────────────────────────────────────────────────────
// Newsletter share pages — X won't build link cards for *.substack.com URLs,
// so each post gets a page on this domain carrying the card tags, which then
// forwards readers to the Substack post. Add one entry per post to share.
// ─────────────────────────────────────────────────────────────────────────────

export const SITE_URL = "https://www.dylantombs.com";
export const SUBSTACK_URL = "https://dylantombs.substack.com";

export type NewsletterPost = {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  /** Path under /public, 1200x675 for summary_large_image. */
  readonly image: string;
};

export const NEWSLETTER_POSTS: readonly NewsletterPost[] = [
  {
    slug: "openai-and-anthropic-say-go-post",
    title: "OpenAI and Anthropic say go post-quantum.",
    description:
      "This week AI labs found holes in internet encryption, Amazon gave away a huge coding model, and there's a 5-minute check you can run tonight. 3-minute read.",
    image: "/newsletter/openai-and-anthropic-say-go-post.jpg",
  },
];

export const findPost = (slug: string): NewsletterPost | undefined =>
  NEWSLETTER_POSTS.find((post) => post.slug === slug);

export const substackUrl = (slug: string): string => `${SUBSTACK_URL}/p/${slug}`;
