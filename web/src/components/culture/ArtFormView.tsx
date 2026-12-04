"use client";

import Link from "next/link";
import { useState } from "react";
import { useExperience } from "@/contexts/ExperienceContext";
import { CULTURE_UI as UI, getZone, type ArtForm, type Motif } from "@/data/culture-atlas";
import { exhibitsForArtForm } from "@/data/museum-collection";
import { MuseumStrip } from "@/components/museum/ExhibitTile";
import { AiImage, ReadAloud, SourceChip, usePick } from "./shared";

function MotifDecoder({ art, game }: { art: ArtForm; game: boolean }) {
  const pick = usePick();
  const [selected, setSelected] = useState<Motif | null>(null);
  const [targetIdx, setTargetIdx] = useState(0);
  const [feedback, setFeedback] = useState<"found" | "wrong" | null>(null);
  const target = art.motifs[targetIdx % art.motifs.length];

  function tap(m: Motif) {
    setSelected(m);
    if (game) setFeedback(m.id === target.id ? "found" : "wrong");
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.1fr)_1fr] [&>*]:min-w-0">
      <div className="relative">
        <AiImage image={art.image} sizes="(min-width: 1024px) 640px, 100vw" priority className="rounded-2xl" />
        {art.motifs.map((m, i) => (
          <button
            key={m.id}
            type="button"
            className="culture-hotspot"
            style={{ left: `${m.x}%`, top: `${m.y}%` }}
            aria-pressed={selected?.id === m.id}
            aria-label={game ? `${i + 1}` : pick(m.name)}
            onClick={() => tap(m)}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <div>
        <h2 className="font-display text-2xl font-bold">{game ? `🎯 ${pick(UI.findGame)}` : pick(UI.motifDecoder)}</h2>
        {game ? (
          <div className="mt-3 rounded-2xl bg-amber-100 p-5 text-stone-900">
            <p className="text-xl font-bold">
              {pick(UI.findPrompt)} <span className="text-brand">{pick(target.name)}</span>?
            </p>
            {feedback === "found" && (
              <div className="mt-3">
                <p className="text-lg font-bold text-green-700">{pick(UI.found)}</p>
                <p className="mt-1">{pick(target.meaning)}</p>
                <button
                  type="button"
                  className="mt-3 rounded-full bg-brand px-4 py-2 font-bold text-white"
                  onClick={() => {
                    setTargetIdx((i) => i + 1);
                    setFeedback(null);
                    setSelected(null);
                  }}
                >
                  {pick(UI.nextOne)} →
                </button>
              </div>
            )}
            {feedback === "wrong" && <p className="mt-3 font-semibold text-red-700">{pick(UI.tryAgain)}</p>}
          </div>
        ) : (
          <>
            <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{pick(UI.motifHint)}</p>
            <ol className="mt-4 space-y-2">
              {art.motifs.map((m, i) => (
                <li key={m.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(m)}
                    className={`w-full rounded-xl border-2 p-3 text-left transition ${selected?.id === m.id ? "border-brand bg-brand/10" : "border-stone-200 bg-white dark:border-stone-700 dark:bg-stone-900"}`}
                  >
                    <span className="font-bold">{i + 1}. {pick(m.name)}</span>
                    {selected?.id === m.id && <span className="mt-1 block text-sm text-stone-700 dark:text-stone-200">{pick(m.meaning)}</span>}
                  </button>
                </li>
              ))}
            </ol>
          </>
        )}
      </div>
    </div>
  );
}

export function ArtFormView({ art }: { art: ArtForm }) {
  const pick = usePick();
  const { audience } = useExperience();
  const zone = art.zone ? getZone(art.zone) : null;
  const game = audience === "kids" && art.motifs.length > 0;

  return (
    <article className="space-y-10">
      <header>
        <Link href={zone ? `/culture/${zone.id}` : "/culture"} className="text-xs font-bold uppercase tracking-wider text-brand">
          ← {zone ? pick(zone.name) : pick(UI.atlasKicker)}
        </Link>
        <h1 className="mt-2 font-display text-3xl font-bold sm:text-5xl">{pick(art.name)}</h1>
        <p className="mt-2 text-sm font-semibold text-stone-600 dark:text-stone-400">
          📍 {pick(UI.origin)}: {pick(art.origin)}
          {art.recognition && (
            <span className="ml-2 rounded bg-green-100 px-2 py-0.5 text-xs font-bold text-green-800">{pick(art.recognition.text)}</span>
          )}
        </p>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone-700 dark:text-stone-200">{pick(art.summary)}</p>
        <div className="mt-3">
          <ReadAloud text={`${pick(art.name)}. ${pick(art.summary)}`} className="text-brand" />
        </div>
        {art.note && <p className="mt-3 max-w-3xl rounded-lg bg-sky-50 p-3 text-sm text-sky-900 dark:bg-sky-950/40 dark:text-sky-200">ℹ️ {pick(art.note)}</p>}
      </header>

      {art.motifs.length > 0 ? (
        <MotifDecoder art={art} game={game} />
      ) : (
        <AiImage image={art.image} sizes="(min-width: 1024px) 900px, 100vw" priority className="max-w-4xl rounded-2xl" />
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border bg-white p-5 dark:border-stone-700 dark:bg-stone-900">
          <h2 className="font-display text-xl font-bold">{pick(UI.howMade)}</h2>
          <ol className="mt-3 space-y-3">
            {art.steps.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand font-bold text-white">{i + 1}</span>
                <span className="pt-1">{pick(s)}</span>
              </li>
            ))}
          </ol>
        </section>
        <section className="rounded-2xl border bg-white p-5 dark:border-stone-700 dark:bg-stone-900">
          <h2 className="font-display text-xl font-bold">{pick(UI.materials)}</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            {art.materials.map((m, i) => (
              <li key={i}>{pick(m)}</li>
            ))}
          </ul>
          <h2 className="mt-6 font-display text-xl font-bold">{pick(UI.learnMore)}</h2>
          <ul className="mt-2 space-y-1 text-sm">
            {art.learnMore.map((l) => (
              <li key={l.label}>
                {l.url ? (
                  <a href={l.url} target="_blank" rel="noopener noreferrer" className="text-brand underline">{l.label}</a>
                ) : (
                  l.label
                )}
              </li>
            ))}
            <li>
              <Link href="/marketplace" className="text-brand underline">NBN Bazaar</Link>
            </li>
          </ul>
          {art.recognition && (
            <p className="mt-3">
              <SourceChip source={art.recognition.source} />
            </p>
          )}
        </section>
      </div>
      <MuseumStrip exhibits={exhibitsForArtForm(art.id)} />
      <p className="text-xs text-stone-500">✦ {pick(UI.aiNote)}</p>
    </article>
  );
}
