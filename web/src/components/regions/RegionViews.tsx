"use client";

import Link from "next/link";
import { NewsCard } from "@/components/NewsCard";
import { CorrespondentCardView } from "@/components/regions/CorrespondentCardView";
import { useExperience } from "@/contexts/ExperienceContext";
import { useLocale } from "@/contexts/LocaleContext";
import {
  DIVISIONS,
  districtHref,
  districtsOfDivision,
  divisionHref,
  getDistrictBySlug,
  getDivision,
  type DivisionId,
} from "@/lib/geo";
import type { CorrespondentCard, JobListing, MarketplaceListing, NewsArticle } from "@/lib/types";

export type AreaContent = {
  articles: NewsArticle[];
  jobs: JobListing[];
  listings: MarketplaceListing[];
  correspondents: CorrespondentCard[];
};

function useHindi() {
  return useLocale().locale === "hi";
}

export function RegionsOverview({ counts }: { counts: Record<string, number> }) {
  const { f } = useLocale();
  const hindi = useHindi();
  const { district: mine } = useExperience();

  return (
    <div className="space-y-6">
      <header className="madhubani-panel p-5">
        <h1 className="font-display text-2xl font-bold text-mithila-indigo dark:text-stone-100 md:text-3xl">{f.regions.title}</h1>
        <p className="mt-2 max-w-3xl text-sm text-stone-700 dark:text-stone-300">{f.regions.subtitle}</p>
      </header>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {DIVISIONS.map((div) => {
          const districts = districtsOfDivision(div.id);
          const total = districts.reduce((n, d) => n + (counts[d.name] ?? 0), 0);
          return (
            <section key={div.id} className="madhubani-panel flex flex-col p-4" data-theme-hint={div.theme}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-mithila-earth">
                    {f.regions.division} · {hindi ? div.culturalRegionHi : div.culturalRegion}
                  </p>
                  <h2 className="font-display text-xl font-bold">
                    <Link href={divisionHref(div.id)} className="hover:text-brand">
                      {div.emoji} {hindi ? div.nameHi : div.name}
                    </Link>
                  </h2>
                  <p className="text-xs text-stone-500">
                    {f.regions.hq}: {div.hq} · {districts.length} {f.regions.districts} · {total} {f.regions.stories}
                  </p>
                </div>
              </div>
              <p className="mt-2 text-sm text-stone-700 dark:text-stone-300">{hindi ? div.blurbHi : div.blurb}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {districts.map((d) => (
                  <li key={d.slug}>
                    <Link
                      href={districtHref(d)}
                      className={`no-underline inline-flex items-center gap-1 rounded-full border-2 border-stone-900 px-2.5 py-1 text-xs font-semibold shadow-[2px_2px_0_#141414] transition hover:-translate-y-0.5 dark:border-stone-300 ${
                        mine === d.name ? "bg-brand text-white" : "bg-white text-stone-900 dark:bg-stone-800 dark:text-stone-100"
                      }`}
                    >
                      {hindi ? d.nameHi : d.name}
                      {d.partial && <span aria-hidden>*</span>}
                      <span className="rounded-full bg-black/10 px-1.5 text-[10px]">{counts[d.name] ?? 0}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={divisionHref(div.id)} className="mt-auto pt-3 text-sm font-semibold text-brand">
                {f.regions.explore} →
              </Link>
            </section>
          );
        })}
      </div>
      <p className="text-xs text-stone-500">* {f.regions.partial}</p>
    </div>
  );
}

function SectionTitle({ children, href, more }: { children: React.ReactNode; href?: string; more?: string }) {
  return (
    <div className="flex items-end justify-between gap-2">
      <h2 className="madhubani-section-title text-lg">{children}</h2>
      {href && more && (
        <Link href={href} className="text-sm font-semibold text-brand">
          {more} →
        </Link>
      )}
    </div>
  );
}

function JobRow({ job }: { job: JobListing }) {
  return (
    <li className="rounded-lg border bg-white p-3 text-sm dark:border-stone-700 dark:bg-stone-900">
      <p className="font-semibold">{job.title}</p>
      <p className="text-xs text-stone-500">
        {job.employer} · {job.district}
        {job.salary ? ` · ${job.salary}` : ""}
      </p>
    </li>
  );
}

function ListingRow({ item }: { item: MarketplaceListing }) {
  return (
    <li className="flex items-center gap-3 rounded-lg border bg-white p-3 text-sm dark:border-stone-700 dark:bg-stone-900">
      <span className="text-2xl" aria-hidden>{item.imageEmoji}</span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-semibold">{item.title}</span>
        <span className="text-xs text-stone-500">{item.district}</span>
      </span>
      <span className="font-bold text-brand">{item.price}</span>
    </li>
  );
}

export function AreaView({
  divisionId,
  districtSlug,
  content,
  counts,
}: {
  divisionId: DivisionId;
  districtSlug?: string;
  content: AreaContent;
  counts: Record<string, number>;
}) {
  const { f } = useLocale();
  const hindi = useHindi();
  const exp = useExperience();
  const division = getDivision(divisionId)!;
  const district = districtSlug ? getDistrictBySlug(districtSlug) : undefined;
  const siblings = districtsOfDivision(divisionId);
  const filterQuery = district ? `district=${encodeURIComponent(district.name)}` : `division=${divisionId}`;

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="text-xs text-stone-500">
        <Link href="/regions" className="hover:text-brand">{f.regions.nav}</Link>
        {" / "}
        <Link href={divisionHref(divisionId)} className="hover:text-brand">{hindi ? division.nameHi : division.name}</Link>
        {district && <> / <span className="font-semibold text-stone-700 dark:text-stone-200">{hindi ? district.nameHi : district.name}</span></>}
      </nav>

      <header className="madhubani-panel p-5">
        <p className="text-xs font-bold uppercase tracking-wide text-mithila-earth">
          {district ? `${f.regions.division}: ${hindi ? division.nameHi : division.name}` : `${f.regions.division} · ${hindi ? division.culturalRegionHi : division.culturalRegion}`}
        </p>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display text-2xl font-bold text-mithila-indigo dark:text-stone-100 md:text-3xl">
            {division.emoji} {district ? (hindi ? district.nameHi : district.name) : hindi ? division.nameHi : division.name}
          </h1>
          {district && (
            <button
              type="button"
              onClick={() => exp.update({ district: district.name })}
              disabled={exp.district === district.name}
              className="btn-brand px-3 py-1.5 text-sm disabled:opacity-80"
            >
              📍 {exp.district === district.name ? f.regions.isMine : f.regions.setMine}
            </button>
          )}
        </div>
        <p className="mt-2 text-sm text-stone-700 dark:text-stone-300">
          {district ? (
            <>
              <b>{f.regions.hq}:</b> {district.hq} · <b>{f.regions.knownFor}:</b> {hindi ? district.knownHi : district.known}
              {district.partial && <span className="block text-xs text-amber-700">{f.regions.partial}</span>}
              <Link
                href={`/alerts?district=${encodeURIComponent(district.name)}`}
                className="mt-2 flex w-fit items-center gap-1 text-sm font-semibold text-brand hover:underline"
              >
                🔔 {f.alerts.cta}
              </Link>
            </>
          ) : (
            hindi ? division.blurbHi : division.blurb
          )}
        </p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {siblings.map((d) => (
            <li key={d.slug}>
              <Link
                href={districtHref(d)}
                aria-current={d.slug === districtSlug ? "page" : undefined}
                className={`no-underline inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${
                  d.slug === districtSlug ? "border-brand bg-brand text-white" : "border-stone-300 bg-white hover:border-brand dark:border-stone-600 dark:bg-stone-800"
                }`}
              >
                {hindi ? d.nameHi : d.name}
                <span className="opacity-70">{counts[d.name] ?? 0}</span>
              </Link>
            </li>
          ))}
        </ul>
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="space-y-3 lg:col-span-2">
          <SectionTitle href={`/news?${filterQuery}`} more={f.regions.viewAll}>{f.regions.latestNews}</SectionTitle>
          {content.articles.length === 0 ? (
            <p className="madhubani-panel p-4 text-sm text-stone-600">{f.regions.noNews}</p>
          ) : (
            content.articles.slice(0, 8).map((a) => <NewsCard key={a.id} article={a} />)
          )}
        </section>

        <aside className="space-y-6">
          <section className="space-y-2">
            <SectionTitle href={`/correspondents?${filterQuery}`} more={f.regions.viewAll}>{f.regions.correspondents}</SectionTitle>
            {content.correspondents.length === 0 ? (
              <p className="text-sm text-stone-500">{f.correspondents.none}</p>
            ) : (
              <div className="space-y-2">
                {content.correspondents.slice(0, 4).map((c) => (
                  <CorrespondentCardView key={c.slug} card={c} compact />
                ))}
              </div>
            )}
          </section>
          <section className="space-y-2">
            <SectionTitle href={`/jobs?${filterQuery}`} more={f.regions.viewAll}>{f.regions.jobs}</SectionTitle>
            {content.jobs.length === 0 ? <p className="text-sm text-stone-500">{f.regions.noItems}</p> : <ul className="space-y-2">{content.jobs.slice(0, 5).map((j) => <JobRow key={j.id} job={j} />)}</ul>}
          </section>
          <section className="space-y-2">
            <SectionTitle href={`/marketplace?${filterQuery}`} more={f.regions.viewAll}>{f.regions.marketplace}</SectionTitle>
            {content.listings.length === 0 ? <p className="text-sm text-stone-500">{f.regions.noItems}</p> : <ul className="space-y-2">{content.listings.slice(0, 5).map((m) => <ListingRow key={m.id} item={m} />)}</ul>}
          </section>
        </aside>
      </div>
    </div>
  );
}
