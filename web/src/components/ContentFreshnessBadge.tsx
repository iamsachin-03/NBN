"use client";

import type { FreshnessTier } from "@/lib/content-freshness";
import { useLocale } from "@/contexts/LocaleContext";

const STYLES: Record<
  FreshnessTier,
  { className: string; showPulse?: boolean }
> = {
  live: {
    className: "bg-emerald-600 text-white",
    showPulse: true,
  },
  new: {
    className: "bg-sky-600 text-white",
  },
  recent: {
    className:
      "bg-stone-100 text-stone-700 border border-stone-200 dark:bg-stone-700 dark:text-stone-100 dark:border-stone-600",
  },
  older: {
    className:
      "bg-amber-50 text-amber-900 border border-amber-200 dark:bg-amber-950/50 dark:text-amber-200 dark:border-amber-700/50",
  },
  archive: {
    className: "bg-stone-200 text-stone-600 dark:bg-stone-700 dark:text-stone-300",
  },
};

export function ContentFreshnessBadge({
  tier,
  breaking,
  compact,
}: {
  tier: FreshnessTier;
  breaking?: boolean;
  compact?: boolean;
}) {
  const { t } = useLocale();
  const style = STYLES[tier];
  const label = t.freshness[tier];

  return (
    <span className="inline-flex flex-wrap items-center gap-1">
      {breaking && (
        <span
          className={`rounded px-1.5 py-0.5 font-bold uppercase tracking-wide ${
            compact ? "text-[10px]" : "text-xs"
          } bg-red-600 text-white`}
        >
          {t.freshness.breaking}
        </span>
      )}
      {(tier === "live" || tier === "new" || tier === "older" || tier === "archive") && (
        <span
          className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-semibold uppercase tracking-wide ${
            compact ? "text-[10px]" : "text-xs"
          } ${style.className}`}
        >
          {style.showPulse && (
            <span
              className="h-1.5 w-1.5 rounded-full bg-white animate-pulse"
              aria-hidden
            />
          )}
          {label}
        </span>
      )}
    </span>
  );
}
