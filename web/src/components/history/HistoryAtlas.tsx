"use client";

import Image from "next/image";
import Link from "next/link";
import { CULTURE_UI } from "@/data/culture-atlas";
import { HISTORY_ERAS, HISTORY_HERO, HISTORY_UI as UI, TIMELINE, allHistorySources } from "@/data/history-atlas";
import { AiImage, ReadAloud, Reveal, usePick } from "@/components/culture/shared";
import { HeritageFinder } from "./HeritageFinder";
import { HistoryQuiz } from "./HistoryQuiz";
import { HistoryTimeline } from "./HistoryTimeline";

const SOURCES = allHistorySources();

export function HistoryAtlas() {
  const pick = usePick();

  return (
    <div className="space-y-14">
      <section className="culture-hero">
        <AiImage image={HISTORY_HERO} fill priority sizes="(min-width: 1280px) 1240px, 100vw" />
        <div className="culture-hero__shade" aria-hidden />
        <div className="culture-hero__body max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-200">{pick(UI.kicker)}</p>
          <h1 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-5xl">{pick(UI.title)}</h1>
          <p className="mt-3 max-w-2xl text-base text-stone-100 sm:text-lg">{pick(UI.intro)}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a href="#eras" className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-stone-900 no-underline">
              {pick(UI.exploreEras)} ↓
            </a>
            <a href="#heritage" className="rounded-full border-2 border-white px-5 py-2 text-sm font-bold text-white no-underline">
              📍 {pick(UI.heritage)}
            </a>
            <ReadAloud text={`${pick(UI.title)}. ${pick(UI.intro)}`} className="text-white" />
          </div>
        </div>
      </section>

      <Reveal id="eras" className="scroll-mt-32">
        <h2 className="font-display text-2xl font-bold">{pick(UI.eras)}</h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HISTORY_ERAS.map((e, i) => (
            <li key={e.id}>
              <Link href={`/history/${e.id}`} className="culture-zone-card history-era-card">
                <Image src={e.image.src} alt={pick(e.image.alt)} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw" className="object-cover" />
                <span className="culture-ai-chip" style={{ top: "0.5rem", bottom: "auto" }}>✦ {pick(CULTURE_UI.aiLabel)}</span>
                <span className="culture-zone-card__text">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-amber-200">
                    {i + 1} · {pick(e.years)}
                  </span>
                  <span className="mt-1 block font-display text-xl font-bold leading-snug">
                    {e.emoji} {pick(e.name)}
                  </span>
                  <span className="mt-1 block text-xs leading-snug text-stone-200 hide-for-elder">{pick(e.tagline)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </Reveal>

      <div className="kids-only">
        <HistoryQuiz />
      </div>

      <Reveal id="timeline" className="scroll-mt-32">
        <h2 className="font-display text-2xl font-bold">{pick(UI.timeline)}</h2>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{pick(UI.timelineNote)}</p>
        <div className="mt-4">
          <HistoryTimeline events={TIMELINE} filterable />
        </div>
      </Reveal>

      <Reveal id="heritage" className="scroll-mt-32">
        <h2 className="font-display text-2xl font-bold">{pick(UI.heritage)}</h2>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{pick(UI.heritageNote)}</p>
        <div className="mt-4">
          <HeritageFinder />
        </div>
      </Reveal>

      <section id="sources" className="space-y-3">
        <details className="rounded-xl border bg-white p-4 dark:border-stone-700 dark:bg-stone-900">
          <summary className="cursor-pointer font-display text-lg font-bold">
            📚 {pick(UI.sources)} ({SOURCES.length})
          </summary>
          <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">{pick(UI.sourcesNote)}</p>
          <ul className="mt-3 grid gap-1 text-sm sm:grid-cols-2">
            {SOURCES.map((s) => (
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
        </details>
        <p className="rounded-xl border border-dashed border-stone-300 p-4 text-xs text-stone-600 dark:border-stone-600 dark:text-stone-400">
          ✦ {pick(UI.aiNote)}
        </p>
      </section>
    </div>
  );
}
