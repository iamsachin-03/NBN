"use client";

import type { MarketplaceListing } from "@/lib/types";
import { useLocale } from "@/contexts/LocaleContext";
import { SegmentBadge } from "./SegmentBadge";

export function MarketplaceGrid({
  items,
  title,
  showBazaarBadge,
}: {
  items: MarketplaceListing[];
  title?: string;
  showBazaarBadge?: boolean;
}) {
  const { t } = useLocale();
  const heading = title ?? t.home.marketplace;

  return (
    <section>
      <div className="flex flex-wrap items-center gap-2">
        {showBazaarBadge && (
          <SegmentBadge variant="marketplace" label={t.segmentBadges.bazaar} compact />
        )}
        <h2 className="text-lg font-bold text-gray-900 dark:text-stone-100">{heading}</h2>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((m) => (
          <article
            key={m.id}
            className="madhubani-panel text-center transition hover:shadow-md"
          >
            <span className="text-[10px] font-bold uppercase tracking-wide text-sky-700 dark:text-sky-300">
              {t.segmentBadges.localSeller}
            </span>
            <span className="mt-2 block text-3xl" aria-hidden>{m.imageEmoji}</span>
            <h3 className="mt-2 text-sm font-semibold text-gray-800 line-clamp-2 dark:text-stone-100">
              {m.title}
            </h3>
            <p className="mt-1 text-lg font-bold text-brand">{m.price}</p>
            <p className="text-xs text-gray-500">{m.district}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
