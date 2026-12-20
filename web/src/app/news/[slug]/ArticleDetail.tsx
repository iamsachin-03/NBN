"use client";

import Link from "next/link";
import type { NewsArticle } from "@/lib/types";
import { getArticleFreshness } from "@/lib/content-freshness";
import { useLocale } from "@/contexts/LocaleContext";
import { useExperience } from "@/contexts/ExperienceContext";
import {
  localizedArticleTitle,
  localizedCategory,
} from "@/lib/i18n-content";
import { ContentFreshnessBadge } from "@/components/ContentFreshnessBadge";
import { ContentTimestamp } from "@/components/ContentTimestamp";
import { SourceTooltip } from "@/components/SourceTooltip";
import { ShareBar } from "@/components/ShareBar";
import { ListenButton } from "@/components/newsroom/ListenButton";
import { CreatorScripts, KeyFacts, SimpleRead, SourcesBox, VerificationBadge } from "@/components/newsroom/StoryFormats";

export function ArticleDetail({
  article,
  body,
}: {
  article: NewsArticle;
  body: string;
}) {
  const { locale } = useLocale();
  const { audience } = useExperience();
  const title = localizedArticleTitle(article, locale);
  const category = localizedCategory(article.category, locale);
  const freshness = getArticleFreshness(article.publishedAt, article.updatedAt);
  const formats = article.formats;
  const level = article.verification ?? (article.verified ? "OFFICIAL_SOURCE" : "SINGLE_SOURCE");

  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <Link
        href="/news"
        className="text-sm font-medium text-brand hover:underline"
      >
        ← Back to news
      </Link>

      <div className="flex flex-wrap items-center gap-2">
        <ContentFreshnessBadge
          tier={freshness}
          breaking={article.breaking}
        />
        <span className="rounded bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700">
          {category}
        </span>
        <span className="text-xs text-gray-500">{article.district}</span>
        <VerificationBadge level={level} />
        <SourceTooltip
          sourceName={article.sourceName}
          sourceUrl={article.sourceUrl}
          verification={level}
        />
      </div>

      <h1 className="font-display text-2xl font-bold text-gray-900 md:text-3xl">
        {title}
      </h1>

      <ContentTimestamp
        publishedAt={article.publishedAt}
        updatedAt={article.updatedAt}
        className="text-sm"
      />
      <p className="text-sm text-gray-500">{article.correspondent}</p>
      <div className="flex flex-wrap items-center gap-3">
        {formats && <ListenButton script={formats.audio.script} language={formats.language} large={audience === "elder"} />}
        <ShareBar path={`/news/${article.slug}`} title={title} />
      </div>

      {formats && audience === "kids" && <SimpleRead kids={formats.kids} open />}

      <div className="prose prose-sm max-w-none text-gray-700">
        {body.split("\n\n").map((para, i) => (
          <p key={i} className="mb-4 leading-relaxed">{para}</p>
        ))}
      </div>

      {formats && <KeyFacts facts={formats.keyFacts} />}
      {formats && audience !== "kids" && <SimpleRead kids={formats.kids} open={false} />}

      <SourcesBox level={level} citations={article.citations ?? []} fallbackName={article.sourceName} fallbackUrl={article.sourceUrl} />

      {formats && audience !== "kids" && <CreatorScripts formats={formats} />}
    </article>
  );
}
