import type { PlatformSegmentId } from "@/lib/platform-segments";

const VARIANT_STYLES: Record<
  PlatformSegmentId | "sponsored" | "breaking",
  string
> = {
  news: "bg-brand/15 text-brand border-brand/30",
  jobs: "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800",
  marketplace:
    "bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800",
  culture:
    "bg-amber-100 text-amber-900 border-amber-200 dark:bg-amber-950/50 dark:text-amber-200 dark:border-amber-800",
  gov: "bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-950/50 dark:text-teal-300 dark:border-teal-800",
  ads: "bg-stone-200 text-stone-700 border-stone-300 dark:bg-stone-700 dark:text-stone-200 dark:border-stone-600",
  sponsored:
    "bg-stone-200 text-stone-700 border-stone-300 dark:bg-stone-700 dark:text-stone-200 dark:border-stone-600",
  breaking: "bg-red-600 text-white border-red-700",
};

export function SegmentBadge({
  variant,
  label,
  compact,
}: {
  variant: PlatformSegmentId | "sponsored" | "breaking";
  label: string;
  compact?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center rounded border font-bold uppercase tracking-wide ${
        compact ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-xs"
      } ${VARIANT_STYLES[variant]}`}
    >
      {label}
    </span>
  );
}
