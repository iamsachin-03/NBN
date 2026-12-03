"use client";

import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";
import { CorrespondentCardView } from "@/components/regions/CorrespondentCardView";
import { RegionFilterBar } from "@/components/regions/RegionFilterBar";
import type { CorrespondentCard } from "@/lib/types";

export function CorrespondentsDirectory({ cards }: { cards: CorrespondentCard[] }) {
  const { f } = useLocale();
  return (
    <div className="space-y-5">
      <header className="madhubani-panel flex flex-wrap items-end justify-between gap-3 p-5">
        <div>
          <h1 className="font-display text-2xl font-bold text-mithila-indigo dark:text-stone-100">🎙️ {f.correspondents.title}</h1>
          <p className="mt-1 max-w-2xl text-sm text-stone-700 dark:text-stone-300">{f.correspondents.subtitle}</p>
        </div>
        <Link href="/correspondent" className="btn-brand px-4 py-2 text-sm">
          {f.correspondents.become}
        </Link>
      </header>
      <RegionFilterBar />
      {cards.length === 0 ? (
        <p className="madhubani-panel p-4 text-sm text-stone-600">{f.correspondents.none}</p>
      ) : (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {cards.map((c) => (
            <CorrespondentCardView key={c.slug} card={c} />
          ))}
        </div>
      )}
    </div>
  );
}
