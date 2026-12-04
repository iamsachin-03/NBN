"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useExperience } from "@/contexts/ExperienceContext";
import { useLocale } from "@/contexts/LocaleContext";
import { CULTURE_UI, zoneOfDistrict } from "@/data/culture-atlas";
import { HERITAGE_JOURNEYS, HERITAGE_UI as UI, HERITAGE_WINGS } from "@/data/heritage-hub";
import { sitesForDistrict } from "@/data/history-atlas";
import { exhibitsForDistrict } from "@/data/museum-collection";
import { DISTRICT_INFO, districtLabel } from "@/lib/geo";
import type { HeritageWingId } from "@/lib/heritage-routes";
import { ReadAloud, Reveal, usePick } from "@/components/culture/shared";
import { exhibitHref } from "@/components/museum/ExhibitTile";

const WING_EMOJI = Object.fromEntries(HERITAGE_WINGS.map((w) => [w.id, w.emoji])) as Record<HeritageWingId, string>;

function DistrictAcrossWings() {
  const pick = usePick();
  const { locale } = useLocale();
  const { district: home } = useExperience();
  const [district, setDistrict] = useState<string>(home ?? "Darbhanga");
  const zone = zoneOfDistrict(district);
  const sites = sitesForDistrict(district);
  const exhibits = exhibitsForDistrict(district);

  return (
    <div>
      <label className="flex flex-wrap items-center gap-3 text-sm font-semibold">
        {pick(UI.chooseDistrict)}
        <select value={district} onChange={(e) => setDistrict(e.target.value)} className="input-brand min-w-[14rem] rounded-lg border px-3 py-2 text-base">
          {DISTRICT_INFO.map((d) => (
            <option key={d.slug} value={d.name}>
              {districtLabel(d.name, locale === "hi")}
            </option>
          ))}
        </select>
      </label>
      <div className="heritage-district mt-4">
        <section className="heritage-district__col heritage-district__col--culture">
          <h3 className="font-display text-lg font-bold">🎨 {pick(UI.regionLabel)}</h3>
          {zone ? (
            <Link href={`/culture/${zone.id}`} className="mt-2 block font-semibold text-brand">
              {pick(zone.name)} →
            </Link>
          ) : (
            <p className="mt-2 text-sm text-stone-500">{pick(UI.noneYet)}</p>
          )}
          {zone && <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{pick(zone.tagline)}</p>}
        </section>
        <section className="heritage-district__col heritage-district__col--history">
          <h3 className="font-display text-lg font-bold">📜 {pick(UI.placesLabel)}</h3>
          {sites.length === 0 ? (
            <p className="mt-2 text-sm text-stone-500">{pick(UI.noneYet)}</p>
          ) : (
            <ul className="mt-2 space-y-1 text-sm">
              {sites.slice(0, 4).map((s) => (
                <li key={s.id}>
                  <Link href={`/history/${s.era}`} className="font-semibold text-brand">
                    {pick(s.name)}
                  </Link>{" "}
                  <span className="text-stone-500">· {pick(s.place)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="heritage-district__col heritage-district__col--museum">
          <h3 className="font-display text-lg font-bold">🏛️ {pick(UI.exhibitsLabel)}</h3>
          {exhibits.length === 0 ? (
            <p className="mt-2 text-sm text-stone-500">{pick(UI.noneYet)}</p>
          ) : (
            <ul className="mt-2 space-y-1 text-sm">
              {exhibits.slice(0, 4).map((e) => (
                <li key={e.id}>
                  <Link href={exhibitHref(e)} className="font-semibold text-brand">
                    {pick(e.title)}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

export function HeritageHub() {
  const pick = usePick();

  return (
    <div className="space-y-14">
      <header className="heritage-hub-header">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand">{pick(UI.kicker)}</p>
        <h1 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-5xl">{pick(UI.title)}</h1>
        <p className="mt-3 max-w-3xl text-lg text-stone-700 dark:text-stone-300">{pick(UI.lead)}</p>
        <div className="mt-3">
          <ReadAloud text={`${pick(UI.title)}. ${pick(UI.lead)}`} />
        </div>
      </header>

      <ol className="heritage-wings">
        {HERITAGE_WINGS.map((w) => (
          <li key={w.id}>
            <Link href={w.href} className={`heritage-wing heritage-wing--${w.id}`}>
              <span className="heritage-wing__img">
                <Image src={w.image.src} alt={pick(w.image.alt)} fill sizes="(min-width: 1024px) 400px, 92vw" className="object-cover" />
                <span className="culture-ai-chip">✦ {pick(CULTURE_UI.aiLabel)}</span>
              </span>
              <span className="block p-5">
                <span className="block text-xs font-bold uppercase tracking-wider text-stone-500">{pick(w.question)}</span>
                <span className="mt-1 block font-display text-2xl font-bold">
                  {w.emoji} {pick(w.name)} <span className="text-base font-semibold text-stone-500">· {pick(w.native)}</span>
                </span>
                <span className="mt-2 block text-stone-700 dark:text-stone-300">{pick(w.blurb)}</span>
                <span className="mt-3 block text-sm font-semibold text-stone-500">{pick(w.stats)}</span>
                <span className="mt-3 inline-block font-bold text-brand">
                  {pick(UI.enter)} {pick(w.name)} →
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <Reveal>
        <h2 className="font-display text-2xl font-bold">🧭 {pick(UI.journeys)}</h2>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{pick(UI.journeysLead)}</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {HERITAGE_JOURNEYS.map((j) => (
            <section key={j.id} className="museum-trail">
              <h3 className="font-display text-lg font-bold">
                {j.emoji} {pick(j.title)}
              </h3>
              <ol className="museum-trail__stops mt-3">
                {j.steps.map((s, i) => (
                  <li key={s.href}>
                    <Link href={s.href} className="museum-trail__stop">
                      <span className={`museum-trail__num heritage-step--${s.wing}`}>{i + 1}</span>
                      <span className="font-semibold leading-snug">
                        <span aria-hidden>{WING_EMOJI[s.wing]}</span> {pick(s.label)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <h2 className="font-display text-2xl font-bold">📍 {pick(UI.district)}</h2>
        <div className="mt-4">
          <DistrictAcrossWings />
        </div>
      </Reveal>

      <p className="rounded-xl border border-dashed border-stone-300 p-4 text-xs text-stone-600 dark:border-stone-600 dark:text-stone-400">✦ {pick(UI.aiNote)}</p>
    </div>
  );
}
