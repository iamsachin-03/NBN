"use client";

import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";
import { HISTORY_UI as UI, getEra, type HeritageSite } from "@/data/history-atlas";
import { districtLabel } from "@/lib/geo";
import { SourceChip, usePick } from "@/components/culture/shared";

export function HeritageCard({ site, showDistrict = true }: { site: HeritageSite; showDistrict?: boolean }) {
  const pick = usePick();
  const { locale } = useLocale();
  const era = getEra(site.era);
  const place = pick(site.place);
  const district = site.district ? districtLabel(site.district, locale === "hi") : null;
  return (
    <article className="flex h-full flex-col rounded-xl border bg-white p-4 dark:border-stone-700 dark:bg-stone-900">
      <div className="flex flex-wrap items-center gap-2">
        {era && (
          <Link href={`/history/${era.id}`} className="history-badge no-underline hover:underline">
            {era.emoji} {pick(era.name)}
          </Link>
        )}
        {site.tradition && <span className="history-badge history-badge--tradition">{pick(UI.tradition)}</span>}
        {site.status && <span className="history-badge history-badge--status">{pick(site.status)}</span>}
      </div>
      <h3 className="mt-2 font-display text-lg font-bold text-stone-900 dark:text-stone-50">{pick(site.name)}</h3>
      <p className="text-xs font-semibold text-brand">
        📍 {place}
        {showDistrict && district && !place.includes(district) ? ` · ${district}` : ""}
      </p>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-700 dark:text-stone-300">{pick(site.note)}</p>
      <div className="mt-3">
        <SourceChip source={site.source.label} url={site.source.url} />
      </div>
    </article>
  );
}
