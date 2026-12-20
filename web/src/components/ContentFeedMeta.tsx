"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/contexts/LocaleContext";
import { formatRelativeTime } from "@/lib/i18n-content";

type FeedMeta = {
  prototype: boolean;
  serverTime: string;
  lastAgentRun: string | null;
  lastAgentType: string | null;
  lastNewsPublished: string | null;
  publishedArticleCount: number;
};

/** One-line live status: when the newest story landed and how many are live. */
export function ContentFeedMeta() {
  const { locale, t } = useLocale();
  const [meta, setMeta] = useState<FeedMeta | null>(null);

  useEffect(() => {
    fetch("/api/content/meta")
      .then((r) => r.json())
      .then(setMeta)
      .catch(() => {});
  }, []);

  if (!meta) return null;

  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-muted" role="status">
      <span className="relative flex h-2 w-2" aria-hidden>
        <span className="absolute inline-flex h-full w-full rounded-full bg-mithila-leaf opacity-60 motion-safe:animate-ping" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-mithila-leaf" />
      </span>
      {meta.lastNewsPublished ? (
        <span>
          {t.freshness.latestStory}: <strong className="text-ink">{formatRelativeTime(meta.lastNewsPublished, locale)}</strong>
          {meta.publishedArticleCount > 0 && <> · {meta.publishedArticleCount} {t.freshness.storiesLive}</>}
        </span>
      ) : (
        <span>{meta.prototype ? t.freshness.sampleMode : t.freshness.noLiveStories}</span>
      )}
    </p>
  );
}

export function StaticSectionNotice({
  section,
}: {
  section: "jobs" | "marketplace" | "culture" | "history";
}) {
  const { t } = useLocale();
  const text =
    section === "jobs"
      ? t.freshness.staticJobs
      : section === "marketplace"
        ? t.freshness.staticMarketplace
        : section === "culture"
          ? t.freshness.staticCulture
          : t.freshness.staticHistory;

  return (
    <div
      className="rounded-lg border border-amber-200/80 bg-amber-50/80 px-4 py-3 text-xs text-amber-950 dark:border-amber-700/40 dark:bg-amber-950/40 dark:text-amber-100"
      role="note"
    >
      <span className="font-semibold">{t.freshness.staticLabel}</span> {text}
    </div>
  );
}
