"use client";

import { NewsCard } from "@/components/NewsCard";
import { ContentFeedMeta } from "@/components/ContentFeedMeta";
import { useLocale } from "@/contexts/LocaleContext";
import { HISTORY_UI as UI } from "@/data/history-atlas";
import { usePick } from "@/components/culture/shared";
import type { NewsArticle } from "@/lib/types";

export function HistoryNews({ articles }: { articles: NewsArticle[] }) {
  const pick = usePick();
  const { t } = useLocale();
  return (
    <section className="space-y-4">
      <h2 className="font-display text-2xl font-bold">📰 {pick(UI.liveNews)}</h2>
      <ContentFeedMeta variant="history" />
      {articles.length > 0 ? (
        <ul className="space-y-4">
          {articles.map((article) => (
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
  );
}
