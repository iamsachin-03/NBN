import type { Metadata } from "next";
import { NEWS_DESK, SITE_NAME, SITE_ORG, SITE_URL } from "@/lib/brand";
import type { NewsArticle } from "@/lib/types";

export const DEFAULT_OG_IMAGE = "/opengraph-image";
export const PUBLISHER_LOGO = "/icon/512";

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

/** Search and share snippets: whitespace collapsed, cut at a word boundary. */
export function snippet(text: string, max = 160): string {
  const flat = text.replace(/\s+/g, " ").trim();
  if (flat.length <= max) return flat;
  const cut = flat.slice(0, max - 1);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), max * 0.6))}…`;
}

const OG_IMAGE = { url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME };

export function articleMetadata(article: NewsArticle): Metadata {
  const path = `/news/${article.slug}`;
  const title = article.titleHindi ?? article.title;
  const description = snippet(article.excerptHindi ?? article.excerpt);
  // A page-level openGraph replaces the root one wholesale, so site name, locale and image are restated here.
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      locale: "hi_IN",
      url: path,
      images: [OG_IMAGE],
      title,
      description,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? undefined,
      section: article.category,
      tags: [article.district, article.category],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

export function articleJsonLd(article: NewsArticle, body: string) {
  const url = absoluteUrl(`/news/${article.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    mainEntityOfPage: url,
    url,
    headline: snippet(article.titleHindi ?? article.title, 110),
    alternativeHeadline: article.titleHindi ? article.title : undefined,
    description: snippet(article.excerptHindi ?? article.excerpt),
    articleBody: snippet(body, 5000),
    articleSection: article.category,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    contentLocation: { "@type": "Place", name: `${article.district}, Bihar, India` },
    image: [absoluteUrl(DEFAULT_OG_IMAGE)],
    author: { "@type": "Organization", name: NEWS_DESK, url: SITE_URL },
    publisher: {
      "@type": "NewsMediaOrganization",
      name: SITE_NAME,
      legalName: SITE_ORG,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: absoluteUrl(PUBLISHER_LOGO) },
    },
    isBasedOn: article.sourceUrl,
  };
}

/** `<` is escaped so article text can never close the script tag. */
export function jsonLdScript(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
