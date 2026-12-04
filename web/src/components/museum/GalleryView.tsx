"use client";

import Link from "next/link";
import { MUSEUM_GALLERIES, MUSEUM_UI as UI, exhibitsInGallery, type MuseumGallery } from "@/data/museum-collection";
import { ReadAloud, usePick } from "@/components/culture/shared";
import { ExhibitLabel } from "./ExhibitLabel";

export function GalleryView({ gallery }: { gallery: MuseumGallery }) {
  const pick = usePick();
  const exhibits = exhibitsInGallery(gallery.id);
  const i = MUSEUM_GALLERIES.findIndex((g) => g.id === gallery.id);
  const prev = i > 0 ? MUSEUM_GALLERIES[i - 1] : null;
  const next = i < MUSEUM_GALLERIES.length - 1 ? MUSEUM_GALLERIES[i + 1] : null;

  return (
    <div className="space-y-10">
      <header className="museum-gallery-header">
        <Link href="/museum" className="text-xs font-bold uppercase tracking-[0.25em] text-brand no-underline">
          ← {pick(UI.allGalleries)}
        </Link>
        <h1 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl">
          {gallery.emoji} {pick(gallery.name)}
        </h1>
        <p className="mt-1 text-lg text-stone-600 dark:text-stone-300">{pick(gallery.tagline)}</p>
        <p className="mt-3 max-w-3xl leading-relaxed text-stone-700 dark:text-stone-300">{pick(gallery.intro)}</p>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
          <span className="font-semibold text-stone-500">
            {exhibits.length} {pick(UI.exhibits)}
          </span>
          <ReadAloud text={`${pick(gallery.name)}. ${pick(gallery.intro)}`} />
        </div>
        <nav aria-label={pick(UI.exhibits)} className="museum-index mt-4 hide-for-elder">
          {exhibits.map((e, n) => (
            <a key={e.id} href={`#${e.id}`} className="museum-index__link">
              {String(n + 1).padStart(2, "0")} {pick(e.title)}
            </a>
          ))}
        </nav>
      </header>

      <div className="space-y-10">
        {exhibits.map((e, n) => (
          <ExhibitLabel key={e.id} exhibit={e} index={n} />
        ))}
      </div>

      <nav className="flex flex-wrap justify-between gap-3 border-t border-stone-200 pt-6 dark:border-stone-700">
        {prev ? (
          <Link href={`/museum/${prev.id}`} className="font-semibold text-brand">
            ← {pick(UI.prevGallery)}: {prev.emoji} {pick(prev.name)}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/museum/${next.id}`} className="font-semibold text-brand">
            {pick(UI.nextGallery)}: {next.emoji} {pick(next.name)} →
          </Link>
        ) : (
          <Link href="/museum" className="font-semibold text-brand">
            {pick(UI.allGalleries)} →
          </Link>
        )}
      </nav>
    </div>
  );
}
