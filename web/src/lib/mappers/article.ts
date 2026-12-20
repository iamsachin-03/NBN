import type { Article, VerifiedSource } from "@prisma/client";
import { NEWS_DESK, SITE_NAME } from "@/lib/brand";
import type { NewsArticle, TopStoryCard } from "@/lib/types";
import { CATEGORY_STORY_META } from "@/lib/constants";
import { parseCitations } from "@/lib/newsroom/citations";
import { parseFormats } from "@/lib/newsroom/formats";

type OptionalFields = "sourceUrl" | "pinnedUntil" | "expiresAt" | "verification" | "citations" | "formats";

type ArticleWithSource = Omit<Article, OptionalFields> &
  Partial<Pick<Article, OptionalFields>> & {
  source?: Pick<VerifiedSource, "name" | "baseUrl"> | null;
  ingests?: { rawUrl: string }[];
};

export function mapArticleToNews(
  article: ArticleWithSource,
  sourceUrl?: string
): NewsArticle {
  const url =
    sourceUrl ??
    article.sourceUrl ??
    article.ingests?.[0]?.rawUrl ??
    (article.source?.baseUrl ? article.source.baseUrl : undefined);

  return {
    id: article.id,
    slug: article.slug,
    title: article.title,
    titleHindi: article.titleHindi ?? undefined,
    excerpt: article.excerpt,
    excerptHindi: article.excerptHindi ?? undefined,
    district: article.district as NewsArticle["district"],
    category: article.category as NewsArticle["category"],
    sourceName: article.source?.name ?? SITE_NAME,
    sourceUrl: url,
    correspondent: NEWS_DESK,
    verified: article.verified,
    verification: article.verification ?? (article.verified ? "OFFICIAL_SOURCE" : "SINGLE_SOURCE"),
    citations: parseCitations(article.citations),
    formats: parseFormats(article.formats),
    publishedAt: article.publishedAt?.toISOString() ?? article.createdAt.toISOString(),
    updatedAt: article.updatedAt.toISOString(),
    breaking: article.breaking,
    featured: false,
  };
}

export function mapArticleToTopStory(article: ArticleWithSource): TopStoryCard {
  const meta = CATEGORY_STORY_META[article.category] ?? {
    color: "blue" as const,
    emoji: "📰",
  };

  return {
    id: article.id,
    slug: article.slug,
    category: article.category,
    title: article.title,
    titleHindi: article.titleHindi ?? undefined,
    color: meta.color,
    emoji: meta.emoji,
  };
}
