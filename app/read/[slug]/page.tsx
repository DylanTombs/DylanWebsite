import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { NEWSLETTER_POSTS, SITE_URL, cardImage, findPost, substackUrl } from "@/data/newsletter";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return NEWSLETTER_POSTS.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = findPost(params.slug);
  if (!post) return {};

  const image = { url: cardImage(post.slug), width: 1200, height: 630, alt: post.title };

  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: post.title },
    description: post.description,
    alternates: { canonical: `/read/${post.slug}` },
    openGraph: {
      type: "article",
      url: `/read/${post.slug}`,
      title: post.title,
      description: post.description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [image],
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
