"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useExperience } from "@/contexts/ExperienceContext";
import { useLocale } from "@/contexts/LocaleContext";
import {
  ART_FORMS,
  ATLAS_HERO,
  CULTURE_IMAGES,
  CULTURE_UI as UI,
  CULTURE_ZONES,
  DISHES,
  VOICE_FORMS,
  festivalsInMonth,
  zoneOfDistrict,
  type CultureZoneId,
} from "@/data/culture-atlas";
import { AiImage, ReadAloud, Reveal, usePick } from "./shared";

const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_HI = ["जन", "फ़र", "मार्च", "अप्रै", "मई", "जून", "जुला", "अग", "सित", "अक्टू", "नव", "दिस"];

function zoneName(id: CultureZoneId | "all", pick: (b: { en: string; hi: string }) => string) {
  if (id === "all") return pick({ en: "All North Bihar", hi: "पूरा उत्तर बिहार" });
  const z = CULTURE_ZONES.find((x) => x.id === id);
  return z ? pick(z.name) : "";
}

export function CultureAtlas({ month }: { month: number }) {
  const pick = usePick();
  const { locale } = useLocale();
  const { district } = useExperience();
  const mine = zoneOfDistrict(district);
  const [selectedMonth, setSelectedMonth] = useState(month);
  const [thaliZone, setThaliZone] = useState<CultureZoneId>(mine?.id ?? "mithila");
  const months = locale === "hi" ? MONTHS_HI : MONTHS_EN;

  const nowFestivals = festivalsInMonth(selectedMonth);
  const next = useMemo(() => {
    for (let i = 1; i <= 12; i++) {
      const m = ((selectedMonth - 1 + i) % 12) + 1;
      const list = festivalsInMonth(m).filter((f) => !f.months.includes(selectedMonth));
      if (list.length) return { month: m, list };
    }
    return null;
  }, [selectedMonth]);

  return (
    <div className="space-y-14">
      <section className="culture-hero">
        <AiImage image={ATLAS_HERO} fill priority sizes="(min-width: 1280px) 1240px, 100vw" />
        <div className="culture-hero__shade" aria-hidden />
        <div className="culture-hero__body max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-200">{pick(UI.atlasKicker)}</p>
          <h1 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-5xl">{pick(UI.atlasTitle)}</h1>
          <p className="mt-3 max-w-2xl text-base text-stone-100 sm:text-lg">{pick(UI.atlasIntro)}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a href="#zones" className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-stone-900 no-underline">
              {pick(UI.exploreZones)} ↓
            </a>
            {mine && (
              <Link href={`/culture/${mine.id}`} className="rounded-full border-2 border-white px-5 py-2 text-sm font-bold text-white no-underline">
                📍 {pick(UI.yourZone)}: {pick(mine.name)}
              </Link>
            )}
            <ReadAloud text={`${pick(UI.atlasTitle)}. ${pick(UI.atlasIntro)}`} className="text-white" />
          </div>
        </div>
      </section>

      <Reveal id="zones">
        <h2 className="font-display text-2xl font-bold">{pick(UI.exploreZones)}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CULTURE_ZONES.map((z) => (
            <Link key={z.id} href={`/culture/${z.id}`} className="culture-zone-card">
              <Image src={z.hero.src} alt={pick(z.hero.alt)} fill sizes="(min-width: 1024px) 240px, (min-width: 640px) 45vw, 90vw" className="object-cover" />
              <span className="culture-ai-chip" style={{ top: "0.5rem", bottom: "auto" }}>✦ {pick(UI.aiLabel)}</span>
              <span className="culture-zone-card__text">
                {mine?.id === z.id && (
                  <span className="mb-1 inline-block rounded-full bg-amber-300 px-2 py-0.5 text-[10px] font-bold text-stone-900">📍 {pick(UI.yourZone)}</span>
                )}
                <span className="block font-display text-xl font-bold">{pick(z.name)}</span>
                <span className="mt-1 block text-xs leading-snug text-stone-200 hide-for-elder">{pick(z.tagline)}</span>
                <span className="mt-2 block text-[11px] font-semibold text-amber-200">
                  {z.districts.length} {pick(UI.districts).toLowerCase()} · {z.languages.slice(0, 2).join(", ")}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </Reveal>

      <Reveal className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_1fr] [&>*]:min-w-0">
        <div>
          <h2 className="font-display text-2xl font-bold">{pick(UI.yearWheel)}</h2>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{pick(UI.yearNote)}</p>
          <div className="culture-months mt-4 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label={pick(UI.yearWheel)}>
            {months.map((label, i) => {
              const m = i + 1;
              const count = festivalsInMonth(m).length;
              return (
                <button
                  key={label}
                  type="button"
                  role="tab"
                  aria-selected={selectedMonth === m}
                  onClick={() => setSelectedMonth(m)}
                  className={`culture-month min-w-[3.6rem] rounded-xl border-2 px-2 py-2 text-center text-sm font-bold ${
                    selectedMonth === m ? "border-brand bg-brand text-white" : "border-stone-300 bg-white text-stone-700 dark:border-stone-600 dark:bg-stone-900 dark:text-stone-200"
                  }`}
                >
                  {label}
                  <span className="mt-1 flex justify-center gap-0.5" aria-hidden>
                    {Array.from({ length: count }).map((_, k) => (
                      <span key={k} className={`h-1.5 w-1.5 rounded-full ${selectedMonth === m ? "bg-white" : "bg-brand"}`} />
                    ))}
                  </span>
                  {m === month && <span className="block text-[9px] font-semibold uppercase">{pick(UI.thisMonth)}</span>}
                </button>
              );
            })}
          </div>
          <h3 className="mt-4 text-xs font-bold uppercase tracking-wider text-brand">
            {selectedMonth === month ? pick(UI.happeningNow) : months[selectedMonth - 1]}
          </h3>
          <ul className="mt-2 space-y-3">
            {nowFestivals.length === 0 && <li className="text-sm text-stone-500">—</li>}
            {nowFestivals.map((f) => (
              <li key={f.id} className="rounded-xl border bg-white p-4 dark:border-stone-700 dark:bg-stone-900">
                <p className="font-bold">{pick(f.name)}</p>
                <p className="text-xs font-semibold text-brand">{pick(f.when)} · {zoneName(f.zone, pick)}</p>
                <p className="mt-1 text-sm text-stone-600 dark:text-stone-300">{pick(f.summary)}</p>
              </li>
            ))}
          </ul>
          {next && (
            <p className="mt-3 text-sm text-stone-600 dark:text-stone-400">
              <b>{pick(UI.comingUp)} ({months[next.month - 1]}):</b> {next.list.map((f) => pick(f.name)).join(" · ")}
            </p>
          )}
        </div>
        <AiImage image={nowFestivals.some((f) => f.id === "sama-chakeva") ? CULTURE_IMAGES.samaChakeva : CULTURE_IMAGES.chhath} sizes="(min-width: 1024px) 560px, 100vw" className="self-start rounded-2xl" />
      </Reveal>

      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold">{pick(UI.artStudio)}</h2>
            <p className="text-sm text-stone-600 dark:text-stone-400">{pick(UI.artIntro)}</p>
          </div>
          <Link href="/culture/art/madhubani" className="kids-only rounded-full bg-amber-300 px-4 py-2 text-sm font-bold text-stone-900 no-underline">
            🐟 {pick({ en: "Play: find the fish!", hi: "खेलो: मछली ढूँढो!" })}
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-5">
          {ART_FORMS.map((a) => (
            <Link key={a.id} href={`/culture/art/${a.id}`} className="group block overflow-hidden rounded-xl border bg-white no-underline dark:border-stone-700 dark:bg-stone-900">
              <span className="relative block aspect-square">
                <Image src={a.image.src} alt={pick(a.image.alt)} fill sizes="(min-width: 768px) 240px, 45vw" className="object-cover transition group-hover:scale-105" />
                <span className="culture-ai-chip">✦ {pick(UI.aiLabel)}</span>
              </span>
              <span className="block p-3">
                <span className="block font-bold text-stone-900 dark:text-stone-100">{pick(a.name)}</span>
                <span className="block text-xs text-stone-500">{pick(a.origin)}</span>
                {a.recognition && <span className="mt-1 inline-block rounded bg-green-100 px-1.5 py-0.5 text-[10px] font-bold text-green-800">GI</span>}
              </span>
            </Link>
          ))}
        </div>
      </Reveal>

      <Reveal className="grid items-start gap-6 lg:grid-cols-2">
        <AiImage image={CULTURE_IMAGES.thali} sizes="(min-width: 1024px) 600px, 100vw" className="rounded-2xl" />
        <div>
          <h2 className="font-display text-2xl font-bold">{pick(UI.thali)}</h2>
          <div className="mt-3 flex flex-wrap gap-2" role="tablist">
            {CULTURE_ZONES.map((z) => (
              <button
                key={z.id}
                type="button"
                role="tab"
                aria-selected={thaliZone === z.id}
                onClick={() => setThaliZone(z.id)}
                className={`rounded-full border-2 px-3 py-1 text-sm font-semibold ${thaliZone === z.id ? "border-brand bg-brand text-white" : "border-stone-300 dark:border-stone-600"}`}
              >
                {pick(z.name)}
              </button>
            ))}
          </div>
          <ul className="mt-4 space-y-3">
            {DISHES.filter((d) => d.zone === thaliZone).map((d) => (
              <li key={d.id} className="rounded-xl border-l-4 border-brand bg-white p-4 dark:bg-stone-900">
                <p className="font-bold">{pick(d.name)}</p>
                <p className="mt-1 text-sm text-stone-600 dark:text-stone-300">{pick(d.story)}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_1.1fr] [&>*]:min-w-0">
        <div>
          <h2 className="font-display text-2xl font-bold">{pick(UI.voices)}</h2>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{pick(UI.voicesIntro)}</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {VOICE_FORMS.map((v) => (
              <li key={v.id} className="rounded-xl border bg-white p-3 dark:border-stone-700 dark:bg-stone-900">
                <p className="font-bold">🎵 {pick(v.name)}</p>
                <p className="text-[11px] font-semibold text-brand">{zoneName(v.zone, pick)}</p>
                <p className="mt-1 text-sm text-stone-600 dark:text-stone-300">{pick(v.desc)}</p>
              </li>
            ))}
          </ul>
          <Link href="/correspondent" className="mt-4 inline-block rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white no-underline">
            🎙️ {pick(UI.recordCta)}
          </Link>
        </div>
        <AiImage image={CULTURE_IMAGES.music} sizes="(min-width: 1024px) 640px, 100vw" className="rounded-2xl" />
      </Reveal>

      <p className="rounded-xl border border-dashed border-stone-300 p-4 text-xs text-stone-600 dark:border-stone-600 dark:text-stone-400">
        ✦ {pick(UI.aiNote)}
      </p>
    </div>
  );
}
