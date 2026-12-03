"use client";

import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";
import { NewsCard } from "@/components/NewsCard";
import { districtHref, districtLabel, getDistrictByName } from "@/lib/geo";
import type { CorrespondentCard, NewsArticle } from "@/lib/types";

export function CorrespondentProfileView({ card, articles }: { card: CorrespondentCard; articles: NewsArticle[] }) {
  const { f, locale } = useLocale();
  const hindi = locale === "hi";
  const district = getDistrictByName(card.district);

  return (
    <div className="space-y-6">
      <nav className="text-xs text-stone-500">
        <Link href="/correspondents" className="hover:text-brand">{f.correspondents.title}</Link> / {hindi ? card.displayNameHi : card.displayName}
      </nav>
      <header className="madhubani-panel flex flex-wrap gap-5 p-5">
        <span className="flex h-20 w-20 items-center justify-center rounded-full border-[3px] border-stone-900 bg-brand/15 text-2xl font-bold text-brand" aria-hidden>
          {card.displayName.split(/\s+/).map((p) => p[0]).join("").slice(0, 2).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-2xl font-bold">{hindi ? card.displayNameHi : card.displayName}</h1>
          <p className="text-sm text-stone-600">
            📍 {district ? <Link href={districtHref(district)} className="text-brand">{districtLabel(card.district, hindi)}</Link> : card.district}
            {" · "}
            <span className={card.verified ? "text-green-700" : "text-amber-700"}>{card.verified ? `✓ ${f.correspondents.verified}` : f.correspondents.pending}</span>
          </p>
          <p className="mt-2 max-w-2xl text-sm text-stone-700 dark:text-stone-300">{hindi ? card.bioHi : card.bio}</p>
          <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
            <div><dt className="inline font-semibold">{f.correspondents.languages}: </dt><dd className="inline">{card.languages.join(", ")}</dd></div>
            <div><dt className="inline font-semibold">{f.correspondents.beats}: </dt><dd className="inline">{card.beats.join(", ")}</dd></div>
          </dl>
        </div>
      </header>
      <section className="space-y-3">
        <h2 className="madhubani-section-title text-lg">{f.correspondents.stories}</h2>
        {articles.length === 0 ? <p className="text-sm text-stone-500">{f.regions.noItems}</p> : articles.map((a) => <NewsCard key={a.id} article={a} />)}
      </section>
    </div>
  );
}
