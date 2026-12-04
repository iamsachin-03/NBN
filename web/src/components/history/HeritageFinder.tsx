"use client";

import Link from "next/link";
import { useState } from "react";
import { useExperience } from "@/contexts/ExperienceContext";
import { useLocale } from "@/contexts/LocaleContext";
import { HERITAGE_SITES, HISTORY_UI as UI, sitesForDistrict } from "@/data/history-atlas";
import { DISTRICT_INFO, districtLabel } from "@/lib/geo";
import { usePick } from "@/components/culture/shared";
import { HeritageCard } from "./HeritageCard";

const CONTEXT_SITES = HERITAGE_SITES.filter((s) => s.district === null);

export function HeritageFinder() {
  const pick = usePick();
  const { locale } = useLocale();
  const { district: home } = useExperience();
  const [district, setDistrict] = useState<string | null>(home && sitesForDistrict(home).length > 0 ? home : null);
  const sites = sitesForDistrict(district);

  return (
    <div>
      <label className="flex flex-wrap items-center gap-3 text-sm font-semibold">
        {pick(UI.district)}
        <select
          value={district ?? ""}
          onChange={(e) => setDistrict(e.target.value || null)}
          className="input-brand min-w-[14rem] rounded-lg border px-3 py-2 text-base"
        >
          <option value="">
            {pick(UI.allDistricts)} ({sitesForDistrict(null).length})
          </option>
          {DISTRICT_INFO.map((d) => (
            <option key={d.slug} value={d.name}>
              {districtLabel(d.name, locale === "hi")} ({sitesForDistrict(d.name).length})
            </option>
          ))}
        </select>
      </label>

      {sites.length === 0 ? (
        <p className="mt-4 rounded-xl border border-dashed border-stone-300 p-4 text-sm text-stone-600 dark:border-stone-600 dark:text-stone-400">
          {pick(UI.noSites)}{" "}
          <Link href="/correspondent" className="font-semibold text-brand">
            {pick(UI.suggestSite)} →
          </Link>
        </p>
      ) : (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sites.map((s) => (
            <li key={s.id}>
              <HeritageCard site={s} showDistrict={district === null} />
            </li>
          ))}
        </ul>
      )}

      <details className="mt-6 rounded-xl border bg-white p-4 dark:border-stone-700 dark:bg-stone-900">
        <summary className="cursor-pointer font-semibold">{pick(UI.contextSites)}</summary>
        <ul className="mt-3 grid gap-4 sm:grid-cols-2">
          {CONTEXT_SITES.map((s) => (
            <li key={s.id}>
              <HeritageCard site={s} />
            </li>
          ))}
        </ul>
      </details>

      {sites.length > 0 && (
        <p className="mt-4 text-sm">
          <Link href="/correspondent" className="font-semibold text-brand">
            {pick(UI.suggestSite)} →
          </Link>
        </p>
      )}
    </div>
  );
}
