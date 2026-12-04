"use client";

import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";
import { SegmentBadge } from "@/components/SegmentBadge";

export function CultureTeaser() {
  const { t } = useLocale();
  const teaser = t.platform.cultureTeaser;

  return (
    <section className="madhubani-panel">
      <div className="flex flex-wrap items-center gap-2">
        <SegmentBadge variant="culture" label={t.segmentBadges.heritage} compact />
        <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">
          {teaser.title}
        </h2>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
        {teaser.desc}
      </p>
      <ul className="mt-3 flex flex-wrap gap-2 text-xs text-stone-500">
        {teaser.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
          >
            {tag}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-4">
        <Link
          href="/culture"
          className="text-sm font-semibold text-brand hover:underline"
        >
          {teaser.cta}
        </Link>
        <Link
          href="/heritage"
          className="text-sm font-semibold text-mithila-earth hover:underline dark:text-amber-200"
        >
          {teaser.museumCta}
        </Link>
      </div>
    </section>
  );
}
