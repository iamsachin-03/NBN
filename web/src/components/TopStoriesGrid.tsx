"use client";

import Link from "next/link";
import type { TopStoryCard } from "@/lib/types";
import { useLocale } from "@/contexts/LocaleContext";
import { localizedCategory } from "@/lib/i18n-content";
import { pickLocalized } from "./LanguageToggle";

const COLOR_MAP = {
  green: "bg-emerald-50 border-emerald-100 hover:bg-emerald-100/80",
  orange: "bg-orange-50 border-orange-100 hover:bg-orange-100/80",
  pink: "bg-pink-50 border-pink-100 hover:bg-pink-100/80",
  blue: "bg-sky-50 border-sky-100 hover:bg-sky-100/80",
};

const LABEL_COLOR = {
  green: "text-emerald-700",
  orange: "text-orange-700",
  pink: "text-pink-700",
  blue: "text-sky-700",
};

export function TopStoriesGrid({ stories }: { stories: TopStoryCard[] }) {
  const { locale, t } = useLocale();

  return (
    <section>
      <h2 className="text-lg font-bold text-mithila-earth">{t.home.topStories}</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stories.map((s) => {
          const title = pickLocalized(locale, s.title, s.titleHindi);
          const category = localizedCategory(s.category, locale);
          return (
            <article
              key={s.id}
              className={`relative rounded-xl border p-4 transition ${COLOR_MAP[s.color]}`}
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl" aria-hidden>{s.emoji}</span>
                <span className={`text-xs font-bold uppercase ${LABEL_COLOR[s.color]}`}>
                  {category}
                </span>
              </div>
              <h3 className="mt-2 text-sm font-semibold leading-snug text-gray-800">
                {s.slug ? (
                  <Link href={`/news/${s.slug}`} className="after:absolute after:inset-0 hover:underline">
                    {title}
                  </Link>
                ) : (
                  title
                )}
              </h3>
            </article>
          );
        })}
      </div>
    </section>
  );
}
