"use client";

import Link from "next/link";
import type { NewsArticle } from "@/lib/types";
import { getArticleFreshness } from "@/lib/content-freshness";
import { useLocale } from "@/contexts/LocaleContext";
import {
  localizedArticleExcerpt,
  localizedArticleTitle,
  localizedCategory,
} from "@/lib/i18n-content";
import { ContentFreshnessBadge } from "./ContentFreshnessBadge";
import { ContentTimestamp } from "./ContentTimestamp";
import { SourceTooltip } from "./SourceTooltip";
import { SegmentBadge } from "./SegmentBadge";

export function HeroBanner({ article }: { article: NewsArticle }) {
  const { locale, t } = useLocale();
  const title = localizedArticleTitle(article, locale);
  const excerpt = localizedArticleExcerpt(article, locale);
  const category = localizedCategory(article.category, locale);
  const freshness = getArticleFreshness(article.publishedAt, article.updatedAt);

  return (
    <article
      className="relative overflow-hidden rounded-xl bg-hero-mithila p-6 text-white shadow-brand md:p-8"
    >
      <div className="absolute inset-0 mithila-pattern opacity-25" aria-hidden />
      <div className="relative">
        <div className="flex flex-wrap items-center gap-2">
          <SegmentBadge variant="news" label={t.segmentBadges.news} compact />
          <ContentFreshnessBadge
            tier={freshness}
            breaking={article.breaking}
          />
          <span className="rounded bg-white/20 px-2 py-0.5 text-xs font-medium">
            {category}
          </span>
          <SourceTooltip
            sourceName={article.sourceName}
            sourceUrl={article.sourceUrl}
            verification={article.verification}
            dark
          />
        </div>
        <h1 className="mt-3 font-display text-xl font-bold leading-snug md:text-2xl lg:text-3xl">
          {article.slug ? (
            <Link href={`/news/${article.slug}`} className="text-white no-underline hover:underline">
              {title}
            </Link>
          ) : (
            title
          )}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-white/90 md:text-base">
          {excerpt}
        </p>
        <div className="mt-4 space-y-1">
          <ContentTimestamp
            publishedAt={article.publishedAt}
            updatedAt={article.updatedAt}
            light
          />
          <p className="text-xs text-white/80">
            {article.correspondent}, {article.district}
          </p>
        </div>
      </div>
    </article>
  );
}
