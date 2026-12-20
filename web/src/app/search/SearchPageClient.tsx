"use client";

import Link from "next/link";
import { EmptyState } from "@/components/EmptyState";
import { useLocale } from "@/contexts/LocaleContext";
import { formatRelativeTime } from "@/lib/i18n-content";
import { isSearchable } from "@/lib/search/query";
import { SEARCH_GROUPS, type Bilingual, type SearchGroup, type SearchHit, type SearchResults } from "@/lib/search/types";

const GROUP_ICONS: Record<SearchGroup, string> = {
  districts: "📍",
  news: "📰",
  services: "🏛️",
  culture: "🎨",
  jobs: "💼",
  videos: "🎬",
};

const POPULAR = ["मखाना", "Darbhanga", "बाढ़", "certificate", "Madhubani", "सिक्की", "Kosi", "Purnia"];

function pick(text: Bilingual | undefined, locale: "hi" | "en"): string {
  if (!text) return "";
  return (locale === "hi" ? text.hi || text.en : text.en || text.hi) ?? "";
}

function HitRow({ hit, locale, externalLabel }: { hit: SearchHit; locale: "hi" | "en"; externalLabel: string }) {
  const title = pick(hit.title, locale);
  const other = locale === "hi" ? hit.title.en : hit.title.hi;
  const snippet = pick(hit.snippet, locale);
  // Feed items often repeat the headline as their excerpt.
  const showSnippet = snippet && !snippet.startsWith(title.slice(0, 40));
  const body = (
    <>
      <span className="block font-semibold text-stone-900 group-hover:text-brand dark:text-stone-100">
        {title}
        {hit.external && <span className="ml-2 text-xs font-medium text-stone-500">↗ {externalLabel}</span>}
      </span>
      {other && other !== title && <span className="block text-xs text-stone-500">{other}</span>}
      {showSnippet && <span className="mt-1 line-clamp-2 block text-sm text-stone-600 dark:text-stone-400">{snippet}</span>}
      {(hit.meta || hit.date) && (
        <span className="mt-1 block text-xs text-stone-500">
          {[pick(hit.meta, locale), hit.date && formatRelativeTime(hit.date, locale)].filter(Boolean).join(" · ")}
        </span>
      )}
    </>
  );
  const className = "group block rounded-lg px-3 py-2.5 transition hover:bg-brand/5";
  return (
    <li>
      {hit.external ? (
        <a href={hit.href} target="_blank" rel="noopener noreferrer" className={className}>
          {body}
        </a>
      ) : (
        <Link href={hit.href} className={className}>
          {body}
        </Link>
      )}
    </li>
  );
}

export function SearchPageClient({ results }: { results: SearchResults }) {
  const { f, locale } = useLocale();
  const s = f.search;
  const { query, groups, total, moreNews } = results;
  const searched = isSearchable(query);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-3">
        <h1 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-100 md:text-3xl">{s.title}</h1>
        <form action="/search" method="get" role="search" className="flex gap-2">
          <label htmlFor="site-search" className="sr-only">
            {s.placeholder}
          </label>
          <input
            id="site-search"
            type="search"
            name="q"
            defaultValue={query}
            placeholder={s.placeholder}
            autoFocus={!query}
            maxLength={80}
            enterKeyHint="search"
            className="input-brand min-w-0 flex-1 text-base"
          />
          <button type="submit" className="btn-brand shrink-0 px-5">
            {s.submit}
          </button>
        </form>
        {query && !searched && <p className="text-sm text-amber-700">{s.tooShort}</p>}
        {!query && <p className="text-sm text-stone-600 dark:text-stone-400">{s.hint}</p>}
      </header>

      {!searched && (
        <section aria-label={s.popular} className="space-y-2">
          <h2 className="text-sm font-semibold text-stone-700 dark:text-stone-300">{s.popular}</h2>
          <div className="flex flex-wrap gap-2">
            {POPULAR.map((term) => (
              <Link key={term} href={`/search?q=${encodeURIComponent(term)}`} className="header-pill">
                {term}
              </Link>
            ))}
          </div>
        </section>
      )}

      {searched && total === 0 && <EmptyState icon="🔍" title={s.noneTitle} body={s.noneBody} />}

      {searched && total > 0 && (
        <>
          <p className="text-sm text-stone-600 dark:text-stone-400" aria-live="polite">
            {total}
            {moreNews ? "+" : ""} {s.results} “{query}”
          </p>
          {SEARCH_GROUPS.filter((g) => groups[g].length > 0).map((g) => (
            <section key={g} className="madhubani-panel space-y-1 p-3" aria-labelledby={`search-${g}`}>
              <h2 id={`search-${g}`} className="flex items-center gap-2 px-3 pt-1 text-sm font-bold uppercase tracking-wide text-mithila-earth dark:text-amber-200">
                <span aria-hidden>{GROUP_ICONS[g]}</span>
                {s.groups[g]}
                <span className="font-medium text-stone-500">({groups[g].length})</span>
              </h2>
              {g === "news" && moreNews && <p className="px-3 text-xs text-stone-500">{s.latestNews}</p>}
              <ul className="divide-y divide-stone-200/70 dark:divide-stone-700/60">
                {groups[g].map((hit) => (
                  <HitRow key={hit.id} hit={hit} locale={locale} externalLabel={s.external} />
                ))}
              </ul>
            </section>
          ))}
        </>
      )}
    </div>
  );
}
