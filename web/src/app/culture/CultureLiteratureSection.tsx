"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";
import type { CultureLiteratureKind, CultureStory } from "@/lib/types";

const KIND_STYLE: Record<CultureLiteratureKind, string> = {
  story: "bg-sky-100 text-sky-800 dark:bg-sky-950/50 dark:text-sky-300",
  poem: "bg-purple-100 text-purple-800 dark:bg-purple-950/50 dark:text-purple-300",
  tale: "bg-amber-100 text-amber-900 dark:bg-amber-950/50 dark:text-amber-200",
};

function CultureLiteratureCard({ story }: { story: CultureStory }) {
  const { locale, t } = useLocale();
  const [expanded, setExpanded] = useState(false);
  const cp = t.culturePage;

  const title =
    locale === "hi" && story.titleHindi ? story.titleHindi : story.title;
  const excerpt =
    locale === "hi" && story.excerptHindi ? story.excerptHindi : story.excerpt;
  const body =
    locale === "hi" && story.bodyHindi ? story.bodyHindi : story.body;
  const author =
    locale === "hi" && story.authorHindi ? story.authorHindi : story.author;
  const era =
    locale === "hi" && story.eraHindi ? story.eraHindi : story.era;
  const sourceNote =
    locale === "hi" && story.sourceNoteHindi
      ? story.sourceNoteHindi
      : story.sourceNote;

  const kindLabel =
    story.kind === "story"
      ? cp.kindStory
      : story.kind === "poem"
        ? cp.kindPoem
        : cp.kindTale;

  const pillarLabel =
    cp.pillarLabels[story.pillar] ?? story.pillar.replace(/-/g, " ");

  return (
    <article className="madhubani-panel">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${KIND_STYLE[story.kind]}`}
        >
          {kindLabel}
        </span>
        <span className="rounded bg-stone-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-stone-600 dark:bg-stone-800 dark:text-stone-300">
          {pillarLabel}
        </span>
        {story.district && (
          <span className="text-[10px] font-medium text-stone-500">
            {cp.districtLabel}: {story.district}
          </span>
        )}
      </div>

      <h3 className="mt-3 font-bold text-stone-900 dark:text-stone-100">{title}</h3>

      {author && (
        <p className="mt-1 text-xs text-stone-500">
          {cp.authorLabel}: <span className="text-stone-700 dark:text-stone-300">{author}</span>
        </p>
      )}
      {era && (
        <p className="mt-0.5 text-xs text-stone-500">
          {cp.eraLabel}: <span className="text-stone-700 dark:text-stone-300">{era}</span>
        </p>
      )}

      <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
        {excerpt}
      </p>

      {body && (
        <>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mt-3 text-xs font-semibold text-brand hover:underline"
          >
            {expanded ? cp.collapse : cp.readFull}
          </button>
          {expanded && (
            <div className="mt-3 whitespace-pre-line text-sm leading-relaxed text-stone-700 dark:text-stone-300">
              {body}
            </div>
          )}
        </>
      )}

      {(story.sourceName || sourceNote) && (
        <div className="mt-4 rounded-lg border border-stone-200 bg-stone-50/80 p-3 dark:border-stone-700 dark:bg-stone-900/50">
          <p className="text-[10px] font-bold uppercase tracking-wide text-stone-500">
            {cp.sourceLabel}
          </p>
          {story.sourceName && (
            <p className="mt-1 text-sm font-semibold text-stone-800 dark:text-stone-200">
              {story.sourceName}
            </p>
          )}
          {story.sourceUrl && (
            <a
              href={story.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex text-sm font-semibold text-brand hover:underline"
            >
              {t.common.viewSource} ↗
            </a>
          )}
          {sourceNote && (
            <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
              {sourceNote}
            </p>
          )}
        </div>
      )}
    </article>
  );
}

export function CultureLiteratureSection({ stories }: { stories: CultureStory[] }) {
  const { t } = useLocale();
  const cp = t.culturePage;

  const storiesByKind = {
    story: stories.filter((s) => s.kind === "story"),
    poem: stories.filter((s) => s.kind === "poem"),
    tale: stories.filter((s) => s.kind === "tale"),
  };

  const groups: {
    key: CultureLiteratureKind;
    title: string;
    items: CultureStory[];
  }[] = [
    { key: "story", title: cp.storiesTitle, items: storiesByKind.story },
    { key: "poem", title: cp.poemsTitle, items: storiesByKind.poem },
    { key: "tale", title: cp.talesTitle, items: storiesByKind.tale },
  ];

  return (
    <section className="space-y-8">
      <div className="madhubani-panel">
        <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
          {cp.literatureIntro}
        </p>
        <p className="mt-3 text-xs text-stone-500">
          <Link href="/how-we-verify" className="font-semibold text-brand hover:underline">
            {cp.verifyLink}
          </Link>
          {" · "}
          <Link href="/sources" className="font-semibold text-brand hover:underline">
            {cp.sourcesLink}
          </Link>
        </p>
      </div>

      {groups.map(
        (group) =>
          group.items.length > 0 && (
            <div key={group.key}>
              <h2 className="font-display text-xl font-bold text-stone-900 dark:text-stone-100">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-4">
                {group.items.map((story) => (
                  <li key={story.id}>
                    <CultureLiteratureCard story={story} />
                  </li>
                ))}
              </ul>
            </div>
          )
      )}
    </section>
  );
}
