"use client";

import Link from "next/link";
import type { NewsArticle } from "@/lib/types";
import { getArticleFreshness } from "@/lib/content-freshness";
import { useLocale } from "@/contexts/LocaleContext";
import { useExperience } from "@/contexts/ExperienceContext";
import {
  localizedArticleTitle,
  localizedByline,
  localizedCategory,
  localizedDistrict,
  stripFeedSlug,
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
  const { locale, t } = useLocale();
  const { audience } = useExperience();
  const title = localizedArticleTitle(article, locale);
  const category = localizedCategory(article.category, locale);
  const freshness = getArticleFreshness(article.publishedAt, article.updatedAt);
  const formats = article.formats;
  const level = article.verification ?? (article.verified ? "OFFICIAL_SOURCE" : "SINGLE_SOURCE");

  return (
    <article className="mx-auto max-w-[44rem] space-y-6">
      <Link
        href="/news"
        className="inline-flex text-sm font-semibold text-brand hover:underline"
      >
        {t.common.backToNews}
      </Link>

      <div className="flex flex-wrap items-center gap-2">
        <ContentFreshnessBadge
          tier={freshness}
          breaking={article.breaking}
        />
        <span className="rounded-full bg-brand/10 px-2.5 py-0.5 text-xs font-semibold text-brand">
          {category}
        </span>
        <span className="text-xs font-medium text-ink-muted">{localizedDistrict(article.district, locale)}</span>
        <VerificationBadge level={level} />
        <SourceTooltip
          sourceName={article.sourceName}
          sourceUrl={article.sourceUrl}
          verification={level}
        />
      </div>

      <h1 className="font-display text-[1.85rem] font-bold leading-tight text-ink md:text-[2.6rem]">
        {title}
      </h1>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-hairline pb-4 text-sm text-ink-muted">
        <span className="font-semibold text-ink">{localizedByline(article.correspondent, locale)}</span>
        <span aria-hidden>·</span>
        <ContentTimestamp
          publishedAt={article.publishedAt}
          updatedAt={article.updatedAt}
          className="text-sm"
        />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {formats && <ListenButton script={formats.audio.script} language={formats.language} large={audience === "elder"} />}
        <ShareBar path={`/news/${article.slug}`} title={title} />
      </div>

      {formats && audience === "kids" && <SimpleRead kids={formats.kids} open />}

      <div className="story-body">
        {stripFeedSlug(body).split("\n\n").map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      {formats && <KeyFacts facts={formats.keyFacts} />}
      {formats && audience !== "kids" && <SimpleRead kids={formats.kids} open={false} />}

      <hr className="stitch-rule" />

      <SourcesBox level={level} citations={article.citations ?? []} fallbackName={article.sourceName} fallbackUrl={article.sourceUrl} />

      {formats && audience !== "kids" && <CreatorScripts formats={formats} />}
    </article>
  );
}
