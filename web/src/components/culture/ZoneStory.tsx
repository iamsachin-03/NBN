"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useExperience } from "@/contexts/ExperienceContext";
import { CULTURE_UI as UI, CULTURE_ZONES, getArtForm, type CultureZone } from "@/data/culture-atlas";
import { districtHref, districtLabel, getDistrictByName } from "@/lib/geo";
import { useLocale } from "@/contexts/LocaleContext";
import { HERITAGE_UI, erasForZone } from "@/data/heritage-hub";
import { exhibitsForZone } from "@/data/museum-collection";
import { MuseumStrip } from "@/components/museum/ExhibitTile";
import { AiImage, ReadAloud, Reveal, SourceChip, usePick } from "./shared";

export function ZoneStory({ zone }: { zone: CultureZone }) {
  const pick = usePick();
  const { locale } = useLocale();
  const { audience, theme, update } = useExperience();
  const kids = audience === "kids";
  const [active, setActive] = useState(zone.chapters[0]?.id);
  const idx = CULTURE_ZONES.findIndex((z) => z.id === zone.id);
  const nextZone = CULTURE_ZONES[(idx + 1) % CULTURE_ZONES.length];

  useEffect(() => {
    const els = zone.chapters.map((c) => document.getElementById(`ch-${c.id}`)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const top = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (top) setActive(top.target.id.slice(3));
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [zone]);

  return (
    <article className="space-y-10">
      <header className="culture-hero">
        <AiImage image={zone.hero} fill priority sizes="(min-width: 1280px) 1240px, 100vw" />
        <div className="culture-hero__shade" aria-hidden />
        <div className="culture-hero__body max-w-3xl">
          <Link href="/culture" className="text-xs font-bold uppercase tracking-[0.25em] text-amber-200 no-underline">
            ← {pick(UI.atlasKicker)}
          </Link>
          <h1 className="mt-2 font-display text-4xl font-bold sm:text-6xl">{pick(zone.name)}</h1>
          <p className="mt-3 text-lg text-stone-100">{pick(zone.tagline)}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {zone.districts.map((d) => {
              const info = getDistrictByName(d);
              return info ? (
                <Link key={d} href={districtHref(info)} className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white no-underline backdrop-blur hover:bg-white/30">
                  {districtLabel(d, locale === "hi")}
                </Link>
              ) : null;
            })}
          </div>
          {theme !== zone.theme && (
            <button type="button" onClick={() => update({ theme: zone.theme })} className="mt-4 rounded-full border-2 border-white px-4 py-1.5 text-sm font-bold text-white">
              🎨 {pick(UI.useTheme)}
            </button>
          )}
        </div>
      </header>

      <div className="culture-story-grid grid grid-cols-1 gap-8 lg:grid-cols-[200px_1fr] [&>*]:min-w-0">
        <nav className="culture-chapter-rail hide-for-elder lg:sticky lg:top-24 lg:self-start" aria-label={pick(UI.chapters)}>
          <p className="text-xs font-bold uppercase tracking-wider text-stone-500">{pick(UI.chapters)}</p>
          <ol className="mt-2 flex gap-2 overflow-x-auto lg:flex-col lg:gap-0">
            {zone.chapters.map((c, i) => (
              <li key={c.id}>
                <a
                  href={`#ch-${c.id}`}
                  aria-current={active === c.id}
                  className="block whitespace-nowrap border-b-2 border-transparent py-1.5 text-sm text-stone-600 no-underline lg:whitespace-normal lg:border-b-0 lg:border-l-2 lg:pl-3 dark:text-stone-300"
                >
                  {i + 1}. {pick(c.title)}
                </a>
              </li>
            ))}
          </ol>
          <div className="mt-6 hidden rounded-xl bg-brand/10 p-3 text-sm lg:block">
            <p className="text-xs font-bold text-brand">{pick(UI.sayIt)} {zone.phrase.language}</p>
            <p className="mt-1 text-lg font-bold">{zone.phrase.text}</p>
            <p className="text-xs text-stone-600 dark:text-stone-400">{pick(zone.phrase.meaning)}</p>
            <p className="mt-1 text-[10px] italic text-stone-500">{pick(UI.phraseNote)}</p>
          </div>
        </nav>

        <div className="space-y-16">
          {zone.chapters.map((c, i) => {
            const text = kids ? pick(c.kids) : pick(c.body);
            return (
              <Reveal key={c.id} id={`ch-${c.id}`} className="scroll-mt-24">
                <div className={`grid items-center gap-6 ${c.image ? "md:grid-cols-2" : ""}`}>
                  {c.image && (
                    <AiImage image={c.image} sizes="(min-width: 768px) 520px, 100vw" className={`rounded-2xl ${i % 2 ? "md:order-2" : ""}`} />
                  )}
                  <div className={c.image ? "" : "max-w-3xl"}>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand">{pick(c.kicker)}</p>
                    <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">{pick(c.title)}</h2>
                    <p className={`mt-3 leading-relaxed text-stone-700 dark:text-stone-200 ${kids ? "text-xl" : "text-lg"}`}>{text}</p>
                    <div className="mt-3">
                      <ReadAloud text={`${pick(c.title)}. ${text}`} className="text-brand" />
                    </div>
                    {c.fact && !kids && (
                      <aside className="mt-4 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-3 dark:bg-stone-800">
                        <p className="text-sm font-semibold text-stone-800 dark:text-stone-100">💡 {pick(c.fact.text)}</p>
                        <SourceChip source={c.fact.source} url={c.fact.url} />
                      </aside>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}

          {zone.artForms.length > 0 && (
            <Reveal>
              <h2 className="font-display text-2xl font-bold">{pick(UI.crafts)}</h2>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                {zone.artForms.map((id) => {
                  const a = getArtForm(id);
                  if (!a) return null;
                  return (
                    <Link key={id} href={`/culture/art/${id}`} className="flex gap-3 rounded-xl border bg-white p-3 no-underline dark:border-stone-700 dark:bg-stone-900">
                      <span className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg">
                        <Image src={a.image.src} alt={pick(a.image.alt)} fill sizes="96px" className="object-cover" />
                      </span>
                      <span>
                        <span className="block font-bold text-stone-900 dark:text-stone-100">{pick(a.name)}</span>
                        <span className="mt-1 block text-sm text-stone-600 dark:text-stone-300 line-clamp-3">{pick(a.summary)}</span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </Reveal>
          )}

          {erasForZone(zone).length > 0 && (
            <section>
              <h2 className="font-display text-xl font-bold">📜 {pick(HERITAGE_UI.inHistory)}</h2>
              <ul className="mt-3 flex flex-wrap gap-2 text-sm">
                {erasForZone(zone).map((e) => (
                  <li key={e.id}>
                    <Link href={`/history/${e.id}`} className="museum-related museum-related--history">
                      {e.emoji} {pick(e.name)} · {pick(e.years)}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <MuseumStrip exhibits={exhibitsForZone(zone.id)} />

          <div className="flex flex-wrap justify-between gap-3 border-t pt-6 dark:border-stone-700">
            <Link href="/culture" className="font-semibold text-brand">← {pick(UI.allZones)}</Link>
            <Link href={`/culture/${nextZone.id}`} className="font-semibold text-brand">
              {pick(UI.nextZone)}: {pick(nextZone.name)} →
            </Link>
          </div>
          <p className="text-xs text-stone-500">✦ {pick(UI.aiNote)}</p>
        </div>
      </div>
    </article>
  );
}
