"use client";

import Link from "next/link";
import type { NewsArticle } from "@/lib/types";
import { getArticleFreshness } from "@/lib/content-freshness";
import { useLocale } from "@/contexts/LocaleContext";
import {
  localizedArticleExcerpt,
  localizedByline,
  localizedDistrict,
  localizedArticleTitle,
  localizedCategory,
} from "@/lib/i18n-content";
import { ContentFreshnessBadge } from "./ContentFreshnessBadge";
import { ContentTimestamp } from "./ContentTimestamp";
import { SourceTooltip } from "./SourceTooltip";

export function HeroBanner({ article }: { article: NewsArticle }) {
  const { locale } = useLocale();
  const title = localizedArticleTitle(article, locale);
  const excerpt = localizedArticleExcerpt(article, locale);
  const category = localizedCategory(article.category, locale);
  const freshness = getArticleFreshness(article.publishedAt, article.updatedAt);

  return (
    <article
      className="relative flex h-full min-h-[20rem] flex-col justify-end overflow-hidden rounded-xl bg-hero-mithila p-6 text-white md:p-9"
    >
      <div className="motif-coil-field text-white" aria-hidden />
      <span className="motif-kachni absolute inset-x-0 top-0 text-white/25" aria-hidden />
      <div className="relative">
        <div className="flex flex-wrap items-center gap-2">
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
        <h1 className="mt-4 font-display text-[1.75rem] font-bold leading-tight md:text-4xl lg:text-[2.6rem]">
          {article.slug ? (
            <Link href={`/news/${article.slug}`} className="text-white no-underline hover:underline">
              {title}
            </Link>
          ) : (
            title
          )}
        </h1>
        {excerpt && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 md:text-lg">
            {excerpt}
          </p>
        )}
        <div className="mt-4 space-y-1">
          <ContentTimestamp
            publishedAt={article.publishedAt}
            updatedAt={article.updatedAt}
            light
          />
          <p className="text-xs text-white/80">
            {localizedByline(article.correspondent, locale)}, {localizedDistrict(article.district, locale)}
          </p>
        </div>
      </div>
    </article>
  );
}
