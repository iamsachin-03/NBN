"use client";

import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";
import { GOVERNMENT_SERVICE_CATEGORIES } from "@/lib/government-services";
import { SegmentBadge } from "@/components/SegmentBadge";

export function GovQuickLinks() {
  const { locale, t } = useLocale();
  const stateCategory = GOVERNMENT_SERVICE_CATEGORIES.find((c) => c.id === "state");
  const links = stateCategory?.links.slice(0, 3) ?? [];

  return (
    <section className="madhubani-panel">
      <div className="flex flex-wrap items-center gap-2">
        <SegmentBadge variant="gov" label={t.segmentBadges.gov} compact />
        <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">
          {t.platform.govQuickTitle}
        </h2>
      </div>
      <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
        {t.platform.govQuickDesc}
      </p>
      <ul className="mt-3 space-y-2">
        {links.map((link) => {
          const name =
            locale === "hi" && link.nameHindi ? link.nameHindi : link.name;
          return (
            <li key={link.id}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded-lg border border-stone-200 bg-white/60 px-3 py-2 text-sm font-medium text-brand hover:underline dark:border-stone-700 dark:bg-stone-900/40"
              >
                <span>{name}</span>
                <span aria-hidden>↗</span>
              </a>
            </li>
          );
        })}
      </ul>
      <Link
        href="/services"
        className="mt-3 inline-block text-sm font-semibold text-brand hover:underline"
      >
        {t.platform.govQuickMore}
      </Link>
    </section>
  );
}
