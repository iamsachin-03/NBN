"use client";

import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";
import { districtLabel } from "@/lib/geo";
import type { CorrespondentCard } from "@/lib/types";

export function CorrespondentCardView({ card, compact = false }: { card: CorrespondentCard; compact?: boolean }) {
  const { locale, f } = useLocale();
  const hindi = locale === "hi";
  const name = hindi ? card.displayNameHi : card.displayName;
  const initials = card.displayName
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Link
      href={`/correspondents/${card.slug}`}
      className="no-underline flex gap-3 rounded-lg border bg-white p-3 transition hover:border-brand dark:border-stone-700 dark:bg-stone-900"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-stone-900 bg-brand/15 font-bold text-brand" aria-hidden>
        {initials}
      </span>
      <span className="min-w-0 flex-1 text-sm">
        <span className="flex flex-wrap items-center gap-1.5 font-semibold text-stone-900 dark:text-stone-100">
          {name}
          <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${card.verified ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}`}>
            {card.verified ? `✓ ${f.correspondents.verified}` : f.correspondents.pending}
          </span>
        </span>
        <span className="block text-xs text-stone-500">
          📍 {districtLabel(card.district, hindi)} · {card.languages.join(", ")}
        </span>
        {!compact && <span className="mt-1 block text-xs text-stone-700 dark:text-stone-300">{hindi ? card.bioHi : card.bio}</span>}
        {!compact && card.beats.length > 0 && (
          <span className="mt-1 flex flex-wrap gap-1">
            {card.beats.map((b) => (
              <span key={b} className="rounded bg-stone-100 px-1.5 py-0.5 text-[10px] dark:bg-stone-800">{b}</span>
            ))}
          </span>
        )}
      </span>
    </Link>
  );
}
