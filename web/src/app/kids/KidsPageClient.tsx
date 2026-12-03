"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";
import { useExperience } from "@/contexts/ExperienceContext";
import { DISTRICT_INFO, districtHref, districtLabel } from "@/lib/geo";
import { KIDS_PALETTE, KIDS_QUIZ } from "@/data/kids";
import type { CultureStory, NewsArticle } from "@/lib/types";

const CARD = "kids-card rounded-3xl border-[3px] border-stone-900 bg-white p-5 shadow-[4px_4px_0_#141414] dark:border-stone-200 dark:bg-stone-900";

function Quiz() {
  const { f, locale } = useLocale();
  const hindi = locale === "hi";
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const q = KIDS_QUIZ[index];
  const done = picked !== null;
  const correct = picked === q.answer;

  function choose(i: number) {
    if (done) return;
    setPicked(i);
    if (i === q.answer) setScore((s) => s + 1);
  }

  function next() {
    setPicked(null);
    setIndex((i) => (i + 1) % KIDS_QUIZ.length);
  }

  return (
    <section className={CARD} aria-labelledby="kids-quiz">
      <div className="flex items-center justify-between">
        <h2 id="kids-quiz" className="text-xl font-extrabold">❓ {f.kids.quiz}</h2>
        <span className="rounded-full bg-amber-200 px-3 py-1 text-sm font-bold text-stone-900">⭐ {score}</span>
      </div>
      <p className="mt-3 text-lg font-semibold">{hindi ? q.qHi : q.q}</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {q.options.map((o, i) => (
          <button
            key={o.en}
            type="button"
            onClick={() => choose(i)}
            className={`rounded-2xl border-[3px] px-4 py-3 text-lg font-bold transition ${
              done && i === q.answer
                ? "border-green-700 bg-green-200 text-green-950"
                : done && i === picked
                  ? "border-red-700 bg-red-100 text-red-900"
                  : "border-stone-900 bg-sky-100 text-stone-900 hover:-translate-y-0.5 dark:border-stone-200"
            }`}
          >
            {hindi ? o.hi : o.en}
          </button>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between" aria-live="polite">
        <span className="text-lg font-bold">{done ? (correct ? f.kids.correct : f.kids.tryAgain) : ""}</span>
        {done && (
          <button type="button" onClick={next} className="btn-brand px-4 py-2">
            →
          </button>
        )}
      </div>
    </section>
  );
}

/** Tap a part of the fish, then a colour — a simple Madhubani colouring page */
function ColourFish() {
  const { f } = useLocale();
  const [colour, setColour] = useState(KIDS_PALETTE[0]);
  const [fills, setFills] = useState<Record<string, string>>({});
  const part = (id: string) => ({
    fill: fills[id] ?? "#fff",
    stroke: "#111",
    strokeWidth: 3,
    onClick: () => setFills((prev) => ({ ...prev, [id]: colour })),
    style: { cursor: "pointer" },
    role: "button" as const,
    "aria-label": id,
  });

  return (
    <section className={CARD} aria-labelledby="kids-colour">
      <h2 id="kids-colour" className="text-xl font-extrabold">🎨 {f.kids.colour}</h2>
      <p className="mt-1 text-sm text-stone-600 dark:text-stone-300">{f.kids.colourHint}</p>
      <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Colours">
        {KIDS_PALETTE.map((c) => (
          <button
            key={c}
            type="button"
            role="radio"
            aria-checked={colour === c}
            aria-label={c}
            onClick={() => setColour(c)}
            className={`h-10 w-10 rounded-full border-[3px] ${colour === c ? "border-stone-900 ring-4 ring-amber-300" : "border-stone-400"}`}
            style={{ background: c }}
          />
        ))}
      </div>
      <svg viewBox="0 0 320 180" className="mt-3 w-full max-w-md" aria-label="Madhubani fish">
        <rect x="4" y="4" width="312" height="172" {...part("border")} />
        <rect x="16" y="16" width="288" height="148" {...part("background")} />
        <path d="M60 90 Q140 20 230 90 Q140 160 60 90 Z" {...part("body")} />
        <path d="M230 90 L290 50 L275 90 L290 130 Z" {...part("tail")} />
        <path d="M120 60 Q140 90 120 120" fill="none" stroke="#111" strokeWidth="3" />
        <path d="M150 52 Q172 90 150 128" fill="none" stroke="#111" strokeWidth="3" />
        <path d="M180 58 Q200 90 180 122" fill="none" stroke="#111" strokeWidth="3" />
        <circle cx="92" cy="84" r="12" {...part("eye")} />
        <circle cx="92" cy="84" r="4" fill="#111" />
        <path d="M140 40 L150 20 L160 40 Z" {...part("fin-top")} />
        <path d="M140 140 L150 160 L160 140 Z" {...part("fin-bottom")} />
      </svg>
    </section>
  );
}

export function KidsPageClient({ tales, news }: { tales: CultureStory[]; news: NewsArticle[] }) {
  const { f, locale } = useLocale();
  const hindi = locale === "hi";
  const { audience, update } = useExperience();
  const facts = useMemo(() => [...DISTRICT_INFO].sort((a, b) => a.name.localeCompare(b.name)), []);

  return (
    <div className="space-y-6">
      <header className={`${CARD} bg-gradient-to-br from-amber-100 via-white to-sky-100 dark:from-stone-900 dark:to-stone-900`}>
        <p className="text-4xl" aria-hidden>🐟 🦚 🌞 🐘</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-stone-900 dark:text-stone-50">{f.kids.title}</h1>
        <p className="mt-2 max-w-2xl text-lg text-stone-700 dark:text-stone-300">{f.kids.subtitle}</p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          {audience !== "kids" ? (
            <button type="button" onClick={() => update({ audience: "kids" })} className="btn-brand rounded-full px-5 py-2 text-lg">
              🧒 {f.a11y.kids}
            </button>
          ) : (
            <button type="button" onClick={() => update({ audience: "adult" })} className="rounded-full border-2 border-stone-900 px-4 py-1.5 text-sm font-semibold">
              👤 {f.a11y.adult}
            </button>
          )}
          <span className="text-sm text-stone-600 dark:text-stone-400">🛡️ {f.kids.safeNote}</span>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <Quiz />
        <ColourFish />
      </div>

      {tales.length > 0 && (
        <section aria-labelledby="kids-tales">
          <h2 id="kids-tales" className="mb-3 text-2xl font-extrabold">📖 {f.kids.tales}</h2>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {tales.map((s) => (
              <article key={s.id} className={CARD}>
                <h3 className="text-lg font-bold">{hindi && s.titleHindi ? s.titleHindi : s.title}</h3>
                <p className="mt-2 text-base text-stone-700 dark:text-stone-300">{hindi && s.excerptHindi ? s.excerptHindi : s.excerpt}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="kids-facts">
        <h2 id="kids-facts" className="mb-3 text-2xl font-extrabold">💡 {f.kids.facts}</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((d) => (
            <li key={d.slug}>
              <Link href={districtHref(d)} className={`no-underline block ${CARD} p-4 hover:-translate-y-0.5`}>
                <span className="block text-sm font-bold text-brand">{hindi ? d.nameHi : d.name}</span>
                <span className="block text-base text-stone-800 dark:text-stone-200">{hindi ? d.knownHi : d.known}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {news.length > 0 && (
        <section aria-labelledby="kids-news">
          <h2 id="kids-news" className="mb-3 text-2xl font-extrabold">📰 {hindi ? "बच्चों के लिए खबरें" : "Good news nearby"}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {news.map((a) => (
              <Link key={a.id} href={`/news/${a.slug ?? a.id}`} className={`no-underline block ${CARD}`}>
                <span className="text-sm font-bold text-brand">{districtLabel(a.district, hindi)}</span>
                <span className="mt-1 block text-lg font-bold">{hindi && a.titleHindi ? a.titleHindi : a.title}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
