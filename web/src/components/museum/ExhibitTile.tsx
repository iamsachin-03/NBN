"use client";

import Image from "next/image";
import Link from "next/link";
import { MEDIA_KIND_LABEL, MUSEUM_UI as UI, type MuseumExhibit } from "@/data/museum-collection";
import { usePick } from "@/components/culture/shared";

export function exhibitHref(e: MuseumExhibit): string {
  return `/museum/${e.gallery}#${e.id}`;
}

export function ExhibitTile({ exhibit }: { exhibit: MuseumExhibit }) {
  const pick = usePick();
  return (
    <Link href={exhibitHref(exhibit)} className="museum-tile">
      <span className="museum-tile__img">
        <Image src={exhibit.media.src} alt={pick(exhibit.alt)} fill sizes="(min-width: 1024px) 260px, 45vw" className="object-cover" />
        <span className={`museum-kind-chip museum-kind-chip--${exhibit.media.kind}`}>{pick(MEDIA_KIND_LABEL[exhibit.media.kind])}</span>
      </span>
      <span className="block p-3">
        <span className="block text-[11px] font-bold uppercase tracking-wider text-stone-500">{pick(exhibit.when)}</span>
        <span className="mt-0.5 block font-semibold leading-snug">{pick(exhibit.title)}</span>
      </span>
    </Link>
  );
}

/** Cross-link strip used on Culture and History pages. Renders nothing when there are no exhibits. */
export function MuseumStrip({ exhibits, title }: { exhibits: MuseumExhibit[]; title?: string }) {
  const pick = usePick();
  if (exhibits.length === 0) return null;
  return (
    <section className="museum-strip">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-xl font-bold">🏛️ {title ?? pick(UI.seeInMuseum)}</h2>
        <Link href="/museum" className="text-sm font-semibold text-brand">
          {pick(UI.allGalleries)} →
        </Link>
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {exhibits.slice(0, 4).map((e) => (
          <li key={e.id}>
            <ExhibitTile exhibit={e} />
          </li>
        ))}
      </ul>
    </section>
  );
}
