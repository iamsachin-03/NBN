"use client";

import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { useLocale } from "@/contexts/LocaleContext";
import {
  formatAbsoluteDateTime,
  formatRelativeTime,
} from "@/lib/i18n-content";
import type { PublicSourceRow } from "@/lib/types/public-source";

const TRUST_BADGE: Record<string, string> = {
  TIER_1_GOV:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300",
  TIER_2_INSTITUTE:
    "bg-sky-100 text-sky-800 dark:bg-sky-950/50 dark:text-sky-300",
  TIER_3_COMMERCIAL:
    "bg-amber-100 text-amber-900 dark:bg-amber-950/50 dark:text-amber-200",
  UNVERIFIED:
    "bg-stone-100 text-stone-600 dark:bg-stone-800 dark:text-stone-300",
};

function displayHost(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function SourcesPageClient({
  sources,
  stats,
}: {
  sources: PublicSourceRow[];
  stats: {
    activeSources: number;
    monitoredRecently: number;
    articlesFromSources: number;
  };
}) {
  const { locale, t } = useLocale();
  const page = t.pages.sourcesPage;
  const labels = t.sourceRegistry;

  const typeLabel = (type: string) =>
    labels.types[type as keyof typeof labels.types] ?? type;
  const trustLabel = (tier: string) =>
    labels.trustLevels[tier as keyof typeof labels.trustLevels] ?? tier;
  const sectionLabel = (section: string) =>
    labels.targets[section as keyof typeof labels.targets] ?? section;

  const newsSources = sources.filter((s) => s.targetSection === "NEWS");
  const historySources = sources.filter((s) => s.targetSection === "HISTORY");

  return (
    <div className="space-y-8">
      <PageHero title={page.title} subtitle={page.subtitle} hindi={page.hindi} />

      <p className="madhubani-panel text-sm leading-relaxed text-stone-700 dark:text-stone-300">
        {page.intro}
      </p>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="madhubani-panel text-center">
          <p className="text-2xl font-bold text-brand">{stats.activeSources}</p>
          <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
            {page.statsActive}
          </p>
        </div>
        <div className="madhubani-panel text-center">
          <p className="text-2xl font-bold text-brand">{stats.monitoredRecently}</p>
          <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
            {page.statsMonitored}
          </p>
        </div>
        <div className="madhubani-panel text-center">
          <p className="text-2xl font-bold text-brand">{stats.articlesFromSources}</p>
          <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
            {page.statsPublished}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-stone-500">
          {t.pages.lastUpdatedLabel}: {page.lastUpdated}
        </p>
        <Link href="/how-we-verify" className="text-sm font-semibold text-brand hover:underline">
          {page.verifyLink}
        </Link>
      </div>

      <SourceGroup
        title={page.newsGroupTitle}
        sources={newsSources}
        labels={labels}
        locale={locale}
        typeLabel={typeLabel}
        trustLabel={trustLabel}
        sectionLabel={sectionLabel}
        emptyText={page.empty}
      />

      {historySources.length > 0 && (
        <SourceGroup
          title={page.historyGroupTitle}
          sources={historySources}
          labels={labels}
          locale={locale}
          typeLabel={typeLabel}
          trustLabel={trustLabel}
          sectionLabel={sectionLabel}
          emptyText={page.empty}
        />
      )}

      <p className="text-center text-xs text-stone-500 dark:text-stone-400">
        {page.footerNote}
      </p>
    </div>
  );
}

function SourceGroup({
  title,
  sources,
  labels,
  locale,
  typeLabel,
  trustLabel,
  sectionLabel,
  emptyText,
}: {
  title: string;
  sources: PublicSourceRow[];
  labels: {
    columns: {
      name: string;
      type: string;
      trust: string;
      section: string;
      verified: string;
      lastFetch: string;
      published: string;
    };
    neverFetched: string;
    openSite: string;
  };
  locale: "en" | "hi";
  typeLabel: (t: string) => string;
  trustLabel: (t: string) => string;
  sectionLabel: (s: string) => string;
  emptyText: string;
}) {
  if (sources.length === 0) {
    return (
      <section className="madhubani-panel">
        <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">{title}</h2>
        <p className="mt-3 text-sm text-stone-500">{emptyText}</p>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">{title}</h2>
      <ul className="space-y-3">
        {sources.map((source) => (
          <li key={source.id} className="madhubani-panel">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-stone-900 dark:text-stone-100">
                  {source.name}
                </h3>
                <a
                  href={source.baseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 text-sm text-brand hover:underline"
                >
                  {displayHost(source.baseUrl)}
                </a>
              </div>
              <a
                href={source.baseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand-outline shrink-0 px-3 py-1.5 text-xs"
              >
                {labels.openSite}
              </a>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                {typeLabel(source.type)}
              </span>
              <span
                className={`rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                  TRUST_BADGE[source.trustLevel] ?? TRUST_BADGE.UNVERIFIED
                }`}
              >
                {trustLabel(source.trustLevel)}
              </span>
              <span className="rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide bg-orange-50 text-orange-800 dark:bg-orange-950/40 dark:text-orange-200">
                {sectionLabel(source.targetSection)}
              </span>
            </div>

            <dl className="mt-4 grid gap-2 text-xs sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="font-semibold text-stone-500">{labels.columns.verified}</dt>
                <dd className="mt-0.5 text-stone-700 dark:text-stone-300">
                  {source.verifiedAt
                    ? formatAbsoluteDateTime(source.verifiedAt, locale)
                    : labels.neverFetched}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-stone-500">{labels.columns.lastFetch}</dt>
                <dd className="mt-0.5 text-stone-700 dark:text-stone-300">
                  {source.lastFetchedAt
                    ? formatRelativeTime(source.lastFetchedAt, locale)
                    : labels.neverFetched}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-stone-500">{labels.columns.published}</dt>
                <dd className="mt-0.5 text-stone-700 dark:text-stone-300">
                  {source.articlesPublished}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-stone-500">{labels.columns.type}</dt>
                <dd className="mt-0.5 text-stone-700 dark:text-stone-300">
                  {typeLabel(source.type)}
                </dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </section>
  );
}
