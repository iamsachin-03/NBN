"use client";

import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";
import { getArtForm, getZone } from "@/data/culture-atlas";
import { getEra } from "@/data/history-atlas";
import { MUSEUM_UI as UI, type MuseumExhibit } from "@/data/museum-collection";
import { districtLabel } from "@/lib/geo";
import { ReadAloud, usePick } from "@/components/culture/shared";
import { MuseumFigure } from "./MuseumFigure";

function RelatedLinks({ exhibit }: { exhibit: MuseumExhibit }) {
  const pick = usePick();
  const era = exhibit.era ? getEra(exhibit.era) : undefined;
  const zone = exhibit.zone ? getZone(exhibit.zone) : null;
  const art = exhibit.artForm ? getArtForm(exhibit.artForm) : null;
  if (!era && !zone && !art) return null;

  return (
    <div className="mt-4 border-t border-stone-200 pt-3 dark:border-stone-700">
      <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">{pick(UI.related)}</p>
      <ul className="mt-2 flex flex-wrap gap-2 text-sm">
        {era && (
          <li>
            <Link href={`/history/${era.id}`} className="museum-related museum-related--history">
              📜 {pick(UI.inHistory)}: {pick(era.name)}
            </Link>
          </li>
        )}
        {art && (
          <li>
            <Link href={`/culture/art/${art.id}`} className="museum-related museum-related--culture">
              🖌️ {pick(UI.artForm)}: {pick(art.name)}
            </Link>
          </li>
        )}
        {zone && (
          <li>
            <Link href={`/culture/${zone.id}`} className="museum-related museum-related--culture">
              🎨 {pick(UI.inCulture)}: {pick(zone.name)}
            </Link>
          </li>
        )}
      </ul>
    </div>
  );
}

export function ExhibitLabel({ exhibit, index }: { exhibit: MuseumExhibit; index: number }) {
  const pick = usePick();
  const { locale } = useLocale();
  const where = pick(exhibit.where);
  const district = exhibit.district ? districtLabel(exhibit.district, locale === "hi") : null;

  return (
    <article id={exhibit.id} className="museum-label scroll-mt-32">
      <div className="museum-label__media">
        <MuseumFigure exhibit={exhibit} sizes="(min-width: 1024px) 520px, 100vw" priority={index === 0} />
      </div>
      <div className="museum-label__text">
        <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
          {String(index + 1).padStart(2, "0")} · {pick(exhibit.when)}
        </p>
        <h3 className="mt-1 font-display text-2xl font-bold leading-snug">{pick(exhibit.title)}</h3>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
          📍 {where}
          {district && !where.includes(district) && ` · ${district}`}
        </p>

        <p className="museum-label__lead mt-3">{pick(exhibit.label)}</p>
        <p className="mt-3 leading-relaxed text-stone-700 hide-for-kids dark:text-stone-300">{pick(exhibit.story)}</p>

        <div className="kids-only mt-3 rounded-xl bg-amber-50 p-3 text-base dark:bg-amber-950/40">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-200">🧒 {pick(UI.forKids)}</p>
          <p className="mt-1">{pick(exhibit.kids)}</p>
        </div>

        {exhibit.lookCloser.length > 0 && (
          <div className="mt-3">
            <p className="text-xs font-bold uppercase tracking-wider text-stone-500">🔍 {pick(UI.lookCloser)}</p>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-stone-700 dark:text-stone-300">
              {exhibit.lookCloser.map((l) => (
                <li key={l.en}>{pick(l)}</li>
              ))}
            </ul>
          </div>
        )}

        {exhibit.tradition && (
          <p className="mt-3 text-xs text-stone-600 dark:text-stone-400">
            <span className="history-badge history-badge--tradition">{pick(UI.tradition)}</span> {pick(UI.traditionNote)}
          </p>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <ReadAloud text={`${pick(exhibit.title)}. ${pick(exhibit.label)} ${pick(exhibit.story)}`} />
        </div>

        <p className="mt-3 text-xs text-stone-500 dark:text-stone-400">
          {pick(UI.sources)}:{" "}
          {exhibit.sources.map((s, i) => (
            <span key={s.label}>
              {i > 0 && " · "}
              {s.url ? (
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline">
                  {s.label}
                </a>
              ) : (
                s.label
              )}
            </span>
          ))}
        </p>

        <RelatedLinks exhibit={exhibit} />
      </div>
    </article>
  );
}
