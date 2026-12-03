"use client";

import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";
import { districtHref, districtLabel, getDistrictByName } from "@/lib/geo";
import type { NewsArticle } from "@/lib/types";

export function MyDistrictStrip({ district, stories, jobCount }: { district: string; stories: NewsArticle[]; jobCount: number }) {
  const { locale, f } = useLocale();
  const info = getDistrictByName(district);
  if (!info) return null;
  const hindi = locale === "hi";
  const href = districtHref(info);

  return (
    <section className="region-band border-b bg-brand/5 dark:border-stone-700" aria-label={f.regions.isMine}>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 text-sm">
        <Link href={href} className="font-bold text-brand no-underline">
          📍 {f.regions.isMine}: {districtLabel(district, hindi)}
        </Link>
        <ul className="flex min-w-0 flex-1 flex-wrap gap-x-5 gap-y-1">
          {stories.length === 0 ? (
            <li className="text-stone-500">{f.regions.noItems}</li>
          ) : (
            stories.map((s) => (
              <li key={s.id} className="min-w-0 max-w-md truncate">
                <Link href={`/news/${s.slug ?? s.id}`} className="text-stone-800 hover:text-brand dark:text-stone-200">
                  {hindi ? s.titleHindi ?? s.title : s.title}
                </Link>
              </li>
            ))
          )}
        </ul>
        <span className="flex gap-3 text-xs font-semibold">
          {jobCount > 0 && (
            <Link href={`/jobs?district=${encodeURIComponent(district)}`} className="text-brand">
              {f.regions.jobs} ({jobCount})
            </Link>
          )}
          <Link href={href} className="text-brand">
            {f.regions.viewAll} →
          </Link>
        </span>
      </div>
    </section>
  );
}
