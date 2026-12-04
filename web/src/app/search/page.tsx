import type { Metadata } from "next";
import { getExperience } from "@/lib/experience-server";
import { KIDS_HIDDEN_CATEGORIES } from "@/lib/experience";
import { searchSite } from "@/lib/search/site-search";
import { SearchPageClient } from "./SearchPageClient";

type SearchParams = Promise<{ q?: string | string[] }>;

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const q = [(await searchParams).q].flat()[0]?.trim();
  return { title: q ? `“${q.slice(0, 60)}” — Search` : "Search", robots: { index: false, follow: true } };
}

export default async function SearchPage({ searchParams }: { searchParams: SearchParams }) {
  const q = [(await searchParams).q].flat()[0] ?? "";
  const { audience } = await getExperience();
  const results = await searchSite(q, { hiddenCategories: audience === "kids" ? KIDS_HIDDEN_CATEGORIES : [] });
  return <SearchPageClient results={results} />;
}
