"use client";

import { useState } from "react";
import type { VerificationLevel } from "@prisma/client";
import { useLocale } from "@/contexts/LocaleContext";
import { isVerifiedLevel, type Citation } from "@/lib/newsroom/citations";
import type { ArticleFormats } from "@/lib/newsroom/formats";

export function VerificationBadge({ level }: { level: VerificationLevel }) {
  const { f } = useLocale();
  const verified = isVerifiedLevel(level);
  return (
    <span
      title={f.newsroom.levelHelp[level]}
      className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-semibold ${
        verified ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300" : "bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200"
      }`}
    >
      <span aria-hidden>{verified ? "✓" : "ⓘ"}</span>
      {f.newsroom.levels[level]}
    </span>
  );
}

export function KeyFacts({ facts }: { facts: string[] }) {
  const { f } = useLocale();
  if (facts.length === 0) return null;
  return (
    <section className="rounded-lg border-l-4 border-brand bg-brand/5 p-4">
      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-brand">{f.newsroom.keyFacts}</h2>
      <ul className="list-disc space-y-1 pl-5 text-gray-800 dark:text-stone-200">
        {facts.map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>
    </section>
  );
}

export function SimpleRead({ kids, open }: { kids: ArticleFormats["kids"]; open: boolean }) {
  const { f } = useLocale();
  if (!kids) {
    return open ? <p className="rounded-lg bg-sky-50 p-4 text-sky-900 dark:bg-sky-950 dark:text-sky-200">{f.newsroom.kidsNotAvailable}</p> : null;
  }
  return (
    <details open={open} className="rounded-xl border-2 border-sky-300 bg-sky-50 p-4 dark:border-sky-800 dark:bg-sky-950">
      <summary className="cursor-pointer font-bold text-sky-900 dark:text-sky-200">
        🧒 {f.newsroom.simpleRead} <span className="font-normal text-sky-700 dark:text-sky-300">— {f.newsroom.simpleReadHint}</span>
      </summary>
      <p className="mt-3 text-lg leading-relaxed text-gray-900 dark:text-stone-100">{kids.text}</p>
      {kids.words.length > 0 && (
        <div className="mt-3">
          <p className="text-sm font-bold text-sky-900 dark:text-sky-200">{f.newsroom.wordsToKnow}</p>
          <dl className="mt-1 space-y-1 text-sm">
            {kids.words.map((w) => (
              <div key={w.term}>
                <dt className="inline font-semibold">{w.term}:</dt> <dd className="inline">{w.meaning}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </details>
  );
}

export function SourcesBox({ level, citations, fallbackName, fallbackUrl }: {
  level: VerificationLevel;
  citations: Citation[];
  fallbackName: string;
  fallbackUrl?: string;
}) {
  const { f } = useLocale();
  const list = citations.length ? citations : fallbackUrl ? [{ publisher: fallbackName, url: fallbackUrl }] : [];
  const primary = list[0];
  return (
    <section className="space-y-3 rounded-xl border bg-white p-4 dark:border-stone-700 dark:bg-stone-900">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="font-bold">{f.newsroom.sources}</h2>
        <VerificationBadge level={level} />
      </div>
      <p className="text-sm text-gray-600 dark:text-stone-400">{f.newsroom.levelHelp[level]}</p>
      {list.length > 0 && (
        <ul className="space-y-1 text-sm">
          {list.map((c) => (
            <li key={c.url}>
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">
                {c.publisher} ↗
              </a>
              {c.title && <span className="text-gray-600 dark:text-stone-400"> — {c.title}</span>}
            </li>
          ))}
        </ul>
      )}
      {primary && (
        <a
          href={primary.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
        >
          {f.newsroom.readFullAt} {primary.publisher} ↗
        </a>
      )}
    </section>
  );
}

function CopyButton({ text }: { text: string }) {
  const { f } = useLocale();
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="rounded border px-2 py-0.5 text-xs font-semibold"
      onClick={() => {
        void navigator.clipboard?.writeText(text).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        });
      }}
    >
      {copied ? f.newsroom.copied : f.newsroom.copy}
    </button>
  );
}

export function CreatorScripts({ formats }: { formats: ArticleFormats }) {
  const { f } = useLocale();
  const videoText = formats.video.scenes.map((s) => `[${s.label} · ${s.seconds}${f.newsroom.seconds}] ${s.text}`).join("\n");
  const total = formats.video.scenes.reduce((sum, s) => sum + s.seconds, 0);
  return (
    <details className="rounded-xl border bg-stone-50 p-4 text-sm dark:border-stone-700 dark:bg-stone-900">
      <summary className="cursor-pointer font-bold">🎬 {f.newsroom.scripts}</summary>
      <p className="mt-2 text-xs text-stone-500">{f.newsroom.scriptsHint}</p>
      <div className="mt-3 space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">
            {f.newsroom.videoScript} · {total}
            {f.newsroom.seconds}
          </h3>
          <CopyButton text={videoText} />
        </div>
        <ol className="space-y-1.5">
          {formats.video.scenes.map((s) => (
            <li key={`${s.label}-${s.text}`} className="grid grid-cols-[6rem_1fr] gap-2 rounded bg-white p-2 dark:bg-stone-800">
              <span className="text-xs font-bold text-brand">
                {s.label} · {s.seconds}
                {f.newsroom.seconds}
              </span>
              <span>{s.text}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">
            {f.newsroom.audioScript} · {formats.audio.seconds}
            {f.newsroom.seconds}
          </h3>
          <CopyButton text={formats.audio.script} />
        </div>
        <p className="rounded bg-white p-2 leading-relaxed dark:bg-stone-800">{formats.audio.script}</p>
      </div>
    </details>
  );
}
