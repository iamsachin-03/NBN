"use client";

import { wasContentUpdated, getDirectoryFreshness } from "@/lib/content-freshness";
import { useLocale } from "@/contexts/LocaleContext";
import {
  formatAbsoluteDateTime,
  formatRelativeTime,
} from "@/lib/i18n-content";
import { ContentFreshnessBadge } from "./ContentFreshnessBadge";

export function ContentTimestamp({
  publishedAt,
  updatedAt,
  className = "",
  light,
}: {
  publishedAt: string;
  updatedAt?: string | null;
  className?: string;
  light?: boolean;
}) {
  const { locale, t } = useLocale();
  const updated = wasContentUpdated(publishedAt, updatedAt);
  const textClass = light ? "text-orange-100/80" : "text-stone-500";
  const labelClass = light ? "text-orange-100/60" : "text-stone-400";

  return (
    <div className={`flex flex-wrap gap-x-2 gap-y-0.5 text-xs ${textClass} ${className}`}>
      <span>
        <span className={labelClass}>{t.freshness.publishedLabel}</span>{" "}
        <time dateTime={publishedAt}>
          {formatRelativeTime(publishedAt, locale)}
        </time>
        {!light && (
          <span className="hidden sm:inline text-stone-400">
            {" "}
            ({formatAbsoluteDateTime(publishedAt, locale)})
          </span>
        )}
      </span>
      {updated && updatedAt && (
        <span>
          <span className={labelClass}>{t.freshness.updatedLabel}</span>{" "}
          <time dateTime={updatedAt}>
            {formatRelativeTime(updatedAt, locale)}
          </time>
        </span>
      )}
    </div>
  );
}

export function DirectoryPostedAt({ postedAt }: { postedAt: string }) {
  const { locale, t } = useLocale();
  const tier = getDirectoryFreshness(postedAt);

  return (
    <div className="mt-2 flex flex-wrap items-center gap-2">
      <ContentFreshnessBadge tier={tier} compact />
      <span className="text-xs text-gray-500">
        {t.freshness.postedLabel}{" "}
        <time dateTime={postedAt}>{formatRelativeTime(postedAt, locale)}</time>
      </span>
    </div>
  );
}
