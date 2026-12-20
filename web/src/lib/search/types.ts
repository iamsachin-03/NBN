export const SEARCH_GROUPS = ["districts", "news", "services", "culture", "jobs", "videos"] as const;
export type SearchGroup = (typeof SEARCH_GROUPS)[number];

export type Bilingual = { en: string; hi?: string };

export type SearchHit = {
  id: string;
  title: Bilingual;
  snippet?: Bilingual;
  href: string;
  external?: boolean;
  /** District, category or date shown under the title. */
  meta?: Bilingual;
  date?: string;
};

export type SearchResults = {
  query: string;
  groups: Record<SearchGroup, SearchHit[]>;
  total: number;
  /** True when the news group hit its cap, so the page can say "showing latest". */
  moreNews: boolean;
};
