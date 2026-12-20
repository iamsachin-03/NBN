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

export function NewsCard({ article, featured }: { article: NewsArticle; featured?: boolean }) {
  const { locale } = useLocale();
  const title = localizedArticleTitle(article, locale);
  const excerpt = localizedArticleExcerpt(article, locale);
  const category = localizedCategory(article.category, locale);
  const freshness = getArticleFreshness(article.publishedAt, article.updatedAt);

  return (
    <article className="madhubani-panel card-lift rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-stone-700 dark:bg-stone-900">
      <div className="flex flex-wrap items-center gap-2">
        <ContentFreshnessBadge
          tier={freshness}
          breaking={article.breaking}
          compact
        />
        <span className="rounded bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700 dark:bg-stone-700 dark:text-stone-200">
          {category}
        </span>
        <span className="text-xs text-gray-500">{localizedDistrict(article.district, locale)}</span>
        <SourceTooltip
          sourceName={article.sourceName}
          sourceUrl={article.sourceUrl}
          verification={article.verification}
        />
      </div>
      <h2
        className={`mt-2 font-bold text-gray-900 dark:text-stone-100 ${
          featured ? "text-2xl" : "text-lg"
        }`}
      >
        <Link
          href={article.slug ? `/news/${article.slug}` : `/news#${article.id}`}
          className="hover:text-brand"
        >
          {title}
        </Link>
      </h2>
      {excerpt && <p className="mt-2 text-sm text-gray-600">{excerpt}</p>}
      <div className="mt-3 space-y-1">
        <ContentTimestamp
          publishedAt={article.publishedAt}
          updatedAt={article.updatedAt}
        />
        <p className="text-xs text-gray-500">{localizedByline(article.correspondent, locale)}</p>
      </div>
    </article>
  );
}
