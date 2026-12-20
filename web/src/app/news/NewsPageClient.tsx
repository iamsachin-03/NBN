"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { NewsCard } from "@/components/NewsCard";
import { ContentFeedMeta } from "@/components/ContentFeedMeta";
import { SponsoredAd } from "@/components/SidebarWidgets";
import { EmptyState } from "@/components/EmptyState";
import { useLocale } from "@/contexts/LocaleContext";
import { useExperience } from "@/contexts/ExperienceContext";
import { RegionFilterBar } from "@/components/regions/RegionFilterBar";
import { NEWS_CATEGORIES } from "@/lib/constants";
import type { District, NewsArticle, NewsCategory } from "@/lib/types";

export function NewsPageClient({
  initialArticles,
  lockedCategory,
  lockedDistrict,
  pageBanner,
}: {
  initialArticles: NewsArticle[];
  lockedCategory?: NewsCategory;
  lockedDistrict?: District;
  pageBanner?: string;
}) {
  const { t, f } = useLocale();
  const { audience } = useExperience();
  const searchParams = useSearchParams();
  const district = lockedDistrict ?? searchParams.get("district");
  const division = lockedDistrict ? null : searchParams.get("division");
  const [category, setCategory] = useState<NewsCategory | "all">(
    lockedCategory ?? "all"
  );
  const [search, setSearch] = useState("");
  const [articles, setArticles] = useState(initialArticles);
  const [loading, setLoading] = useState(false);

  const fetchArticles = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: "50" });
      const c = lockedCategory ?? (category !== "all" ? category : undefined);
      if (district) params.set("district", district);
      else if (division) params.set("division", division);
      if (c) params.set("category", c);
      if (audience === "kids") params.set("audience", "kids");
      if (search.trim()) params.set("search", search.trim());
      const res = await fetch(`/api/articles?${params}`);
      const json = await res.json();
      setArticles(json.data ?? []);
    } finally {
      setLoading(false);
    }
  }, [district, division, category, search, lockedCategory, audience]);

  useEffect(() => {
    const c = searchParams.get("category");
    if (!lockedCategory && c && NEWS_CATEGORIES.includes(c as NewsCategory)) {
      setCategory(c as NewsCategory);
    }
  }, [searchParams, lockedCategory]);

  useEffect(() => {
    // Server already applied division/district/audience to initialArticles.
    const noFilters = !lockedCategory && category === "all" && !search.trim();
    if (noFilters) {
      setArticles(initialArticles);
      return;
    }
    void fetchArticles();
  }, [
    category,
    search,
    initialArticles,
    fetchArticles,
    lockedCategory,
  ]);

  return (
    <div className="space-y-6">
      {pageBanner && (
        <div className="madhubani-panel text-sm text-stone-700 dark:text-stone-300">
          {pageBanner}
        </div>
      )}
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        {!lockedCategory && !lockedDistrict && (
          <h1 className="madhubani-section-title text-3xl md:text-4xl">{t.nav.news}</h1>
        )}
        <ContentFeedMeta />
      </div>
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-[200px] flex-1">
          <input
            type="search"
            placeholder={t.common.searchNews}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-brand w-full"
          />
        </div>
        {!lockedDistrict && <RegionFilterBar />}
        {!lockedCategory && (
          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as NewsCategory | "all")
            }
            className="input-brand"
          >
            <option value="all">{t.common.allCategories}</option>
            {NEWS_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {loading && (
            <p className="text-center text-sm text-gray-500">Loading…</p>
          )}
          {articles.map((article) => (
            <div key={article.id}>
              <NewsCard article={article} />
            </div>
          ))}
          {!loading && articles.length === 0 && (
            <EmptyState icon="🔎" title={f.empty.noMatchTitle} body={f.empty.noMatchBody} />
          )}
        </div>
        <aside>
          <SponsoredAd />
        </aside>
      </div>
    </div>
  );
}
