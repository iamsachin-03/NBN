"use client";

import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";
import { PLATFORM_SEGMENTS } from "@/lib/platform-segments";

export function PlatformSegments() {
  const { t } = useLocale();

  return (
    <section
      className="madhubani-panel"
      aria-label={t.platform.stripAria}
    >
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-mithila-earth dark:text-amber-200/90">
        {t.platform.stripLabel}
      </p>
      <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
        {t.platform.stripSubtitle}
      </p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {PLATFORM_SEGMENTS.map((seg) => {
          const copy = t.platform.segments[seg.id];
          return (
            <li key={seg.id}>
              <Link
                href={seg.href}
                className={`segment-tile ${seg.accentClass} block h-full rounded-lg border p-3 transition hover:shadow-md`}
              >
                <span className="text-2xl" aria-hidden>
                  {seg.emoji}
                </span>
                <p className="mt-2 text-xs font-bold uppercase tracking-wide text-stone-800 dark:text-stone-100">
                  {copy.brand}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-stone-900 dark:text-stone-100">
                  {copy.title}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-stone-600 dark:text-stone-400">
                  {copy.desc}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
