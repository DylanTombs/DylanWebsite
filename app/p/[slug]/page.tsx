import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { NEWSLETTER_POSTS, SITE_URL, findPost, substackUrl } from "@/data/newsletter";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return NEWSLETTER_POSTS.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = findPost(params.slug);
  if (!post) return {};

  // Card images come from opengraph-image.tsx / twitter-image.tsx.
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: post.title },
    description: post.description,
    alternates: { canonical: `/p/${post.slug}` },
    openGraph: {
      type: "article",
      url: `/p/${post.slug}`,
      title: post.title,
      description: post.description,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
    robots: { index: false, follow: true },
  };
}

// Forwarding is JS-only on purpose: a server redirect or <meta refresh> would
// send X's crawler to substack.com, where it refuses to build a card.
export default function NewsletterForward({ params }: Props) {
  const post = findPost(params.slug);
  if (!post) notFound();

  const target = substackUrl(post.slug);

  return (
    <main className="flex min-h-screen items-center justify-center p-8 text-center">
      <script
        dangerouslySetInnerHTML={{ __html: `window.location.replace(${JSON.stringify(target)})` }}
      />
      <p>
        Redirecting to <a href={target}>{post.title}</a>…
      </p>
    </main>
  );
}
