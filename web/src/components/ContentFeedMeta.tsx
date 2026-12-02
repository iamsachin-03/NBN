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

export function ContentFeedMeta({
  variant = "news",
}: {
  variant?: "news" | "home" | "history";
}) {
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
    <div
      className="madhubani-panel rounded-xl border border-mithila-gold/25 bg-white/80 px-4 py-3 text-sm shadow-card dark:border-stone-600/50 dark:bg-stone-900/90"
      role="status"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-semibold text-mithila-earth dark:text-stone-100">
          {variant === "home"
            ? t.freshness.feedTitleHome
            : variant === "history"
              ? t.freshness.feedTitleHistory
              : t.freshness.feedTitleNews}
        </p>
        {meta.prototype && (
          <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900 dark:bg-amber-950/60 dark:text-amber-200">
            {t.freshness.sampleMode}
          </span>
        )}
      </div>
      <ul className="mt-2 space-y-1 text-xs text-stone-600">
        {meta.lastNewsPublished && (
          <li>
            {t.freshness.latestStory}:{" "}
            <strong>
              {formatRelativeTime(meta.lastNewsPublished, locale)}
            </strong>
            {meta.publishedArticleCount > 0 && (
              <span className="text-stone-400">
                {" "}
                · {meta.publishedArticleCount} {t.freshness.storiesLive}
              </span>
            )}
          </li>
        )}
        {meta.lastAgentRun && (
          <li>
            {t.freshness.lastRefresh}:{" "}
            <strong>{formatRelativeTime(meta.lastAgentRun, locale)}</strong>
            {meta.lastAgentType && (
              <span className="text-stone-400"> ({meta.lastAgentType})</span>
            )}
          </li>
        )}
        {!meta.lastNewsPublished && !meta.prototype && (
          <li>{t.freshness.noLiveStories}</li>
        )}
      </ul>
      <p className="mt-2 text-[11px] text-stone-500">{t.freshness.legend}</p>
    </div>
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
