"use client";

import Link from "next/link";
import type { TopStoryCard } from "@/lib/types";
import { useLocale } from "@/contexts/LocaleContext";
import { localizedCategory } from "@/lib/i18n-content";
import { pickLocalized } from "./LanguageToggle";

const DOT_COLOR: Record<TopStoryCard["color"], string> = {
  green: "bg-mithila-leaf",
  orange: "bg-brand",
  pink: "bg-mithila-saffron",
  blue: "bg-mithila-indigo",
};

function StoryLink({ story, className }: { story: TopStoryCard; className?: string }) {
  const { locale } = useLocale();
  const title = pickLocalized(locale, story.title, story.titleHindi);
  if (!story.slug) return <span className={className}>{title}</span>;
  return (
    <Link href={`/news/${story.slug}`} className={`${className ?? ""} after:absolute after:inset-0 hover:underline`}>
      {title}
    </Link>
  );
}

function CategoryLabel({ story }: { story: TopStoryCard }) {
  const { locale } = useLocale();
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
      <span className={`h-1.5 w-1.5 rounded-full ${DOT_COLOR[story.color]}`} aria-hidden />
      {localizedCategory(story.category, locale)}
    </span>
  );
}

/** Numbered headline list that sits beside the lead story. */
export function TopStoriesList({ stories, title }: { stories: TopStoryCard[]; title: string }) {
  return (
    <section className="madhubani-panel flex h-full flex-col" aria-label={title}>
      <h2 className="madhubani-section-title">{title}</h2>
      <ol className="mt-2 flex-1 divide-y divide-[color:var(--hairline)]">
        {stories.map((s, i) => (
          <li key={s.id} className="relative flex gap-3 py-3 first:pt-2 last:pb-0">
            <span className="font-display text-2xl font-bold leading-none text-brand/70" aria-hidden>
              {i + 1}
            </span>
            <div className="min-w-0">
              <CategoryLabel story={s} />
              <h3 className="mt-0.5 text-[0.95rem] font-semibold leading-snug text-ink">
                <StoryLink story={s} />
              </h3>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function TopStoriesGrid({ stories, title }: { stories: TopStoryCard[]; title?: string }) {
  const { t } = useLocale();

  return (
    <section>
      <div>
        <h2 className="madhubani-section-title">{title ?? t.home.topStories}</h2>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {stories.map((s) => (
          <article key={s.id} className="madhubani-panel card-lift relative">
            <div className="flex items-center gap-2">
              <span className="text-xl" aria-hidden>{s.emoji}</span>
              <CategoryLabel story={s} />
            </div>
            <h3 className="mt-2 font-semibold leading-snug text-ink">
              <StoryLink story={s} />
            </h3>
          </article>
        ))}
      </div>
    </section>
  );
}
