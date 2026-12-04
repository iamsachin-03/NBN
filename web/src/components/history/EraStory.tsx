"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useExperience } from "@/contexts/ExperienceContext";
import { useLocale } from "@/contexts/LocaleContext";
import { HERITAGE_SITES, HISTORY_ERAS, HISTORY_UI as UI, TIMELINE, type HistoryEra } from "@/data/history-atlas";
import { districtHref, districtLabel, getDistrictByName } from "@/lib/geo";
import { AiImage, ReadAloud, Reveal, SourceChip, usePick } from "@/components/culture/shared";
import { exhibitsForEra } from "@/data/museum-collection";
import { MuseumStrip } from "@/components/museum/ExhibitTile";
import { HeritageCard } from "./HeritageCard";
import { HistoryTimeline } from "./HistoryTimeline";

export function EraStory({ era }: { era: HistoryEra }) {
  const pick = usePick();
  const { locale } = useLocale();
  const { audience } = useExperience();
  const kids = audience === "kids";
  const [active, setActive] = useState(era.chapters[0]?.id);
  const idx = HISTORY_ERAS.findIndex((e) => e.id === era.id);
  const prev = idx > 0 ? HISTORY_ERAS[idx - 1] : null;
  const next = idx < HISTORY_ERAS.length - 1 ? HISTORY_ERAS[idx + 1] : null;
  const events = TIMELINE.filter((t) => t.era === era.id);
  const sites = HERITAGE_SITES.filter((s) => s.era === era.id);

  useEffect(() => {
    const els = era.chapters.map((c) => document.getElementById(`ch-${c.id}`)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const top = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (top) setActive(top.target.id.slice(3));
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [era]);

  return (
    <article className="space-y-10">
      <header className="culture-hero">
        <AiImage image={era.image} fill priority sizes="(min-width: 1280px) 1240px, 100vw" />
        <div className="culture-hero__shade" aria-hidden />
        <div className="culture-hero__body max-w-3xl">
          <Link href="/history" className="text-xs font-bold uppercase tracking-[0.25em] text-amber-200 no-underline">
            ← {pick(UI.backToAtlas)}
          </Link>
          <p className="mt-3 text-sm font-bold text-amber-200">
            {idx + 1}/{HISTORY_ERAS.length} · {pick(era.years)}
          </p>
          <h1 className="mt-1 font-display text-4xl font-bold sm:text-6xl">
            {era.emoji} {pick(era.name)}
          </h1>
          <p className="mt-3 text-lg text-stone-100">{pick(era.tagline)}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {era.districts.map((d) => {
              const info = getDistrictByName(d);
              return info ? (
                <Link key={d} href={districtHref(info)} className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white no-underline backdrop-blur hover:bg-white/30">
                  {districtLabel(d, locale === "hi")}
                </Link>
              ) : null;
            })}
          </div>
        </div>
      </header>

      <div className="culture-story-grid grid grid-cols-1 gap-8 lg:grid-cols-[200px_1fr] [&>*]:min-w-0">
        <nav className="culture-chapter-rail hide-for-elder lg:sticky lg:top-24 lg:self-start" aria-label={pick(UI.chapters)}>
          <p className="text-xs font-bold uppercase tracking-wider text-stone-500">{pick(UI.chapters)}</p>
          <ol className="mt-2 flex gap-2 overflow-x-auto lg:flex-col lg:gap-0">
            {era.chapters.map((c, i) => (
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
            {events.length > 0 && (
              <li>
                <a href="#era-timeline" className="block whitespace-nowrap py-1.5 text-sm text-stone-600 no-underline lg:border-l-2 lg:border-transparent lg:pl-3 dark:text-stone-300">
                  🕰️ {pick(UI.inThisEra)}
                </a>
              </li>
            )}
            {sites.length > 0 && (
              <li>
                <a href="#era-sites" className="block whitespace-nowrap py-1.5 text-sm text-stone-600 no-underline lg:border-l-2 lg:border-transparent lg:pl-3 dark:text-stone-300">
                  📍 {pick(UI.sitesOfEra)}
                </a>
              </li>
            )}
          </ol>
        </nav>

        <div className="space-y-16">
          {era.chapters.map((c) => {
            const text = kids ? pick(c.kids) : pick(c.body);
            return (
              <Reveal key={c.id} id={`ch-${c.id}`} className="scroll-mt-32">
                <div className="max-w-3xl">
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
              </Reveal>
            );
          })}

          {events.length > 0 && (
            <Reveal id="era-timeline" className="scroll-mt-32">
              <h2 className="font-display text-2xl font-bold">🕰️ {pick(UI.inThisEra)}</h2>
              <div className="mt-4">
                <HistoryTimeline events={events} linkEras={false} />
              </div>
              <Link href="/history#timeline" className="mt-3 inline-block text-sm font-semibold text-brand">
                {pick(UI.timeline)} →
              </Link>
            </Reveal>
          )}

          {sites.length > 0 && (
            <Reveal id="era-sites" className="scroll-mt-32">
              <h2 className="font-display text-2xl font-bold">📍 {pick(UI.sitesOfEra)}</h2>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                {sites.map((s) => (
                  <li key={s.id}>
                    <HeritageCard site={s} />
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          <section className="rounded-xl border bg-white p-4 dark:border-stone-700 dark:bg-stone-900">
            <h2 className="font-display text-lg font-bold">📚 {pick(UI.sources)}</h2>
            <ul className="mt-2 space-y-1 text-sm">
              {era.sources.map((s) => (
                <li key={s.label}>
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-brand underline">
                      {s.label}
                    </a>
                  ) : (
                    s.label
                  )}
                </li>
              ))}
            </ul>
          </section>

          <MuseumStrip exhibits={exhibitsForEra(era.id)} />

          <div className="flex flex-wrap justify-between gap-3 border-t pt-6 dark:border-stone-700">
            {prev ? (
              <Link href={`/history/${prev.id}`} className="font-semibold text-brand">
                ← {pick(UI.prevEra)}: {pick(prev.name)}
              </Link>
            ) : (
              <Link href="/history" className="font-semibold text-brand">← {pick(UI.backToAtlas)}</Link>
            )}
            {next ? (
              <Link href={`/history/${next.id}`} className="font-semibold text-brand">
                {pick(UI.nextEra)}: {pick(next.name)} →
              </Link>
            ) : (
              <Link href="/history" className="font-semibold text-brand">{pick(UI.backToAtlas)} →</Link>
            )}
          </div>
          <p className="text-xs text-stone-500">✦ {pick(UI.aiNote)}</p>
        </div>
      </div>
    </article>
  );
}
