"use client";

import Image from "next/image";
import Link from "next/link";
import { useExperience } from "@/contexts/ExperienceContext";
import { useLocale } from "@/contexts/LocaleContext";
import {
  MUSEUM_GALLERIES,
  MUSEUM_HERO,
  MUSEUM_TRAILS,
  MUSEUM_UI as UI,
  exhibitsForDistrict,
  exhibitsInGallery,
  getExhibit,
} from "@/data/museum-collection";
import { districtLabel } from "@/lib/geo";
import { AiImage, ReadAloud, Reveal, usePick } from "@/components/culture/shared";
import { ExhibitTile, exhibitHref } from "./ExhibitTile";

export function MuseumHall() {
  const pick = usePick();
  const { locale } = useLocale();
  const { district } = useExperience();
  const local = exhibitsForDistrict(district);

  return (
    <div className="space-y-14">
      <section className="culture-hero">
        <AiImage image={MUSEUM_HERO} fill priority sizes="(min-width: 1280px) 1240px, 100vw" />
        <div className="culture-hero__shade" aria-hidden />
        <div className="culture-hero__body max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-200">{pick(UI.kicker)}</p>
          <h1 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-5xl">{pick(UI.title)}</h1>
          <p className="mt-3 max-w-2xl text-base text-stone-100 sm:text-lg">{pick(UI.lead)}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a href="#galleries" className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-stone-900 no-underline">
              {pick(UI.galleries)} ↓
            </a>
            <a href="#trails" className="rounded-full border-2 border-white px-5 py-2 text-sm font-bold text-white no-underline">
              🧭 {pick(UI.trails)}
            </a>
            <ReadAloud text={`${pick(UI.title)}. ${pick(UI.lead)}`} className="text-white" />
          </div>
        </div>
      </section>

      <Reveal id="galleries" className="scroll-mt-32">
        <h2 className="font-display text-2xl font-bold">{pick(UI.galleries)}</h2>
        <ol className="museum-gallery-grid mt-4">
          {MUSEUM_GALLERIES.map((g, i) => {
            const cover = getExhibit(g.cover);
            const count = exhibitsInGallery(g.id).length;
            return (
              <li key={g.id}>
                <Link href={`/museum/${g.id}`} className="museum-gallery-card">
                  {cover && (
                    <Image src={cover.media.src} alt={pick(cover.alt)} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 45vw, 92vw" className="object-cover" />
                  )}
                  <span className="culture-zone-card__text">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-amber-200">
                      {pick(UI.gallery)} {i + 1} · {count} {pick(UI.exhibits)}
                    </span>
                    <span className="mt-1 block font-display text-2xl font-bold leading-snug">
                      {g.emoji} {pick(g.name)}
                    </span>
                    <span className="mt-1 block text-sm leading-snug text-stone-200 hide-for-elder">{pick(g.tagline)}</span>
                    <span className="mt-2 inline-block text-sm font-bold text-white underline">{pick(UI.enterGallery)} →</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </Reveal>

      {local.length > 0 && district && (
        <Reveal>
          <h2 className="font-display text-2xl font-bold">
            📍 {pick(UI.yourDistrict)}: {districtLabel(district, locale === "hi")}
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {local.map((e) => (
              <li key={e.id}>
                <ExhibitTile exhibit={e} />
              </li>
            ))}
          </ul>
        </Reveal>
      )}

      <Reveal id="trails" className="scroll-mt-32">
        <h2 className="font-display text-2xl font-bold">🧭 {pick(UI.trails)}</h2>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{pick(UI.trailsLead)}</p>
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {MUSEUM_TRAILS.map((t) => (
            <section key={t.id} className="museum-trail">
              <h3 className="font-display text-lg font-bold">
                {t.emoji} {pick(t.name)}
              </h3>
              <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{pick(t.blurb)}</p>
              <ol className="museum-trail__stops mt-3">
                {t.stops.map((s, i) => {
                  const e = getExhibit(s.exhibit);
                  if (!e) return null;
                  return (
                    <li key={s.exhibit}>
                      <Link href={exhibitHref(e)} className="museum-trail__stop">
                        <span className="museum-trail__num">{i + 1}</span>
                        <span>
                          <span className="block font-semibold leading-snug">{pick(e.title)}</span>
                          <span className="block text-xs text-stone-500 dark:text-stone-400">{pick(s.note)}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}
        </div>
      </Reveal>

      <section className="space-y-2">
        <p className="rounded-xl border border-dashed border-stone-300 p-4 text-xs text-stone-600 dark:border-stone-600 dark:text-stone-400">
          📷 {pick(UI.photoNote)} {pick(UI.removedNote)}
        </p>
      </section>
    </div>
  );
}
