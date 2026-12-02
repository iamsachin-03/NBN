"use client";

import { useState } from "react";
import { NewsCard } from "@/components/NewsCard";
import { ContentFeedMeta, StaticSectionNotice } from "@/components/ContentFeedMeta";
import { useLocale } from "@/contexts/LocaleContext";
import type {
  HistoryFact,
  HistoryPillar,
  HistoryStory,
  NewsArticle,
} from "@/lib/types";

const ERA_LABELS: Record<HistoryStory["era"], string> = {
  "mithila-kingdom": "Mithila Kingdom",
  colonial: "Colonial Era",
  freedom: "Freedom Movement",
  archaeology: "Archaeology",
  trade: "Trade Routes",
  folklore: "Folklore",
};

function UndisclosedFactCard({ fact }: { fact: HistoryFact }) {
  const [open, setOpen] = useState(false);
  const { t } = useLocale();

  return (
    <article
      className="rounded-xl border border-amber-300/80 bg-gradient-to-br from-amber-50 to-orange-50 p-5 shadow-sm dark:border-amber-700/50 dark:from-amber-950/40 dark:to-stone-900"
    >
      <div className="flex items-start gap-3">
        <span className="text-3xl" aria-hidden>{fact.emoji}</span>
        <div className="min-w-0 flex-1">
          <span className="rounded bg-amber-200/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-950">
            {t.history.undisclosedBadge}
          </span>
          <h3 className="mt-2 font-bold text-gray-900">{fact.title}</h3>
          <p className="mt-2 text-sm font-medium text-amber-950/90">{fact.fact}</p>
          {fact.detail && (
            <>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="mt-3 text-xs font-semibold text-brand hover:underline"
              >
                {open ? t.history.hideDetail : t.history.readFullAccount}
              </button>
              {open && (
                <p className="mt-2 text-sm leading-relaxed text-stone-700">
                  {fact.detail}
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </article>
  );
}

function EnrichedStoryCard({ story }: { story: HistoryStory }) {
  const [expanded, setExpanded] = useState(story.featured ?? false);
  const { t } = useLocale();

  return (
    <article
      className={`rounded-xl border bg-white p-6 shadow-sm dark:bg-stone-900 ${
        story.featured
          ? "border-brand/30 ring-1 ring-brand/10 dark:border-brand/40"
          : "border-gray-200 dark:border-stone-700"
      }`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded bg-stone-100 px-2 py-0.5 text-xs font-semibold text-stone-700">
          {ERA_LABELS[story.era]}
        </span>
        {story.featured && (
          <span className="rounded bg-brand/10 px-2 py-0.5 text-xs font-bold text-brand">
            {t.history.featuredStory}
          </span>
        )}
        {story.readMinutes && (
          <span className="text-xs text-stone-500">
            {story.readMinutes} {t.history.minRead}
          </span>
        )}
      </div>
      <h3 className="mt-3 text-lg font-bold text-gray-900">{story.title}</h3>
      <p className="mt-2 text-sm text-gray-600">{story.excerpt}</p>
      {story.detail && (
        <>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mt-3 text-sm font-semibold text-brand hover:underline"
          >
            {expanded ? t.history.collapseStory : t.history.expandStory}
          </button>
          {expanded && (
            <div className="mt-3 space-y-3 border-t border-stone-100 pt-3 text-sm leading-relaxed text-stone-700">
              {story.detail.split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          )}
        </>
      )}
    </article>
  );
}

export function HistoryPageClient({
  pillars,
  facts,
  stories,
  liveArticles,
  prototype,
}: {
  pillars: HistoryPillar[];
  facts: HistoryFact[];
  stories: HistoryStory[];
  liveArticles: NewsArticle[];
  prototype?: boolean;
}) {
  const { t } = useLocale();

  const undisclosed = facts.filter((f) => f.undisclosed);
  const knownFacts = facts.filter((f) => !f.undisclosed);
  const featuredStories = stories.filter((s) => s.featured);
  const moreStories = stories.filter((s) => !s.featured);

  return (
    <div className="space-y-10">
      <div className="rounded-xl border border-mithila-gold/30 bg-gradient-to-r from-stone-100 to-amber-50 px-4 py-3 text-center text-sm text-mithila-earth dark:from-stone-800 dark:to-amber-950/40 dark:text-amber-100">
        {t.history.banner}
      </div>

      {undisclosed.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                {t.history.undisclosedTitle}
              </h2>
              <p className="mt-1 text-sm text-stone-600">
                {t.history.undisclosedSubtitle}
              </p>
            </div>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
              {undisclosed.length} {t.history.rareFinds}
            </span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {undisclosed.map((f) => (
              <UndisclosedFactCard key={f.id} fact={f} />
            ))}
          </div>
        </section>
      )}

      {stories.length > 0 && (
        <section className="space-y-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {t.history.enrichedTitle}
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              {t.history.enrichedSubtitle}
            </p>
          </div>
          {featuredStories.length > 0 && (
            <div className="space-y-4">
              {featuredStories.map((story) => (
                <EnrichedStoryCard key={story.id} story={story} />
              ))}
            </div>
          )}
          {moreStories.length > 0 && (
            <ul className="mt-4 space-y-4">
              {moreStories.map((story) => (
                <li key={story.id}>
                  <EnrichedStoryCard story={story} />
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {pillars.length > 0 && (
        <section>
          <h2 className="text-lg font-bold text-gray-900">{t.history.eras}</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p) => (
              <article
                key={p.id}
                className={`rounded-xl border p-5 ${p.color}`}
              >
                <span className="text-3xl" aria-hidden>{p.emoji}</span>
                <h3 className="mt-2 font-bold text-gray-900">{p.title}</h3>
                <p className="mt-1 text-sm text-gray-600">{p.excerpt}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="space-y-4">
        <ContentFeedMeta variant="history" />
        {liveArticles.length > 0 ? (
          <ul className="space-y-4">
            {liveArticles.map((article) => (
              <li key={article.id}>
                <NewsCard article={article} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-lg border border-dashed border-stone-300 bg-stone-50 px-4 py-6 text-center text-sm text-stone-600 dark:border-stone-600 dark:bg-stone-900 dark:text-stone-400">
            {t.history.noLiveStories}
          </p>
        )}
      </section>

      <StaticSectionNotice section="history" />

      {knownFacts.length > 0 && (
        <section>
          <h2 className="text-lg font-bold text-gray-900">{t.history.facts}</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {knownFacts.map((f) => (
              <div
                key={f.id}
                className="flex gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
              >
                <span className="shrink-0 text-2xl" aria-hidden>{f.emoji}</span>
                <div>
                  <h3 className="font-bold text-gray-900">{f.title}</h3>
                  <p className="mt-1 text-sm text-gray-600">{f.fact}</p>
                  {f.detail && (
                    <p className="mt-2 text-xs leading-relaxed text-stone-500">
                      {f.detail}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {prototype && (
        <p className="text-center text-xs text-stone-500">{t.history.sampleNote}</p>
      )}
    </div>
  );
}
