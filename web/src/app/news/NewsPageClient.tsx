"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { NewsCard } from "@/components/NewsCard";
import { ContentFeedMeta } from "@/components/ContentFeedMeta";
import { SponsoredAd } from "@/components/SidebarWidgets";
import { useLocale } from "@/contexts/LocaleContext";
import { DISTRICTS, NEWS_CATEGORIES } from "@/lib/constants";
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
  const { t } = useLocale();
  const searchParams = useSearchParams();
  const [district, setDistrict] = useState<District | "all">(
    lockedDistrict ?? "all"
  );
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
      const d = lockedDistrict ?? (district !== "all" ? district : undefined);
      const c = lockedCategory ?? (category !== "all" ? category : undefined);
      if (d) params.set("district", d);
      if (c) params.set("category", c);
      if (search.trim()) params.set("search", search.trim());
      const res = await fetch(`/api/articles?${params}`);
      const json = await res.json();
      setArticles(json.data ?? []);
    } finally {
      setLoading(false);
    }
  }, [district, category, search, lockedDistrict, lockedCategory]);

  useEffect(() => {
    if (lockedDistrict) return;
    const d = searchParams.get("district");
    if (d && DISTRICTS.includes(d as District)) {
      setDistrict(d as District);
    }
    const c = searchParams.get("category");
    if (!lockedCategory && c && NEWS_CATEGORIES.includes(c as NewsCategory)) {
      setCategory(c as NewsCategory);
    }
  }, [searchParams, lockedDistrict, lockedCategory]);

  useEffect(() => {
    const noFilters =
      !lockedDistrict &&
      !lockedCategory &&
      district === "all" &&
      category === "all" &&
      !search.trim();
    if (noFilters) {
      setArticles(initialArticles);
      return;
    }
    void fetchArticles();
  }, [
    district,
    category,
    search,
    initialArticles,
    fetchArticles,
    lockedDistrict,
    lockedCategory,
  ]);

  return (
    <div className="space-y-6">
      {pageBanner && (
        <div className="madhubani-panel text-sm text-stone-700 dark:text-stone-300">
          {pageBanner}
        </div>
      )}
      <ContentFeedMeta variant="news" />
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
        {!lockedDistrict && (
          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value as District | "all")}
            className="input-brand"
          >
            <option value="all">{t.common.allDistricts}</option>
            {DISTRICTS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        )}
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
            <p className="py-8 text-center text-gray-500">
              {t.common.noStoriesMatch}
            </p>
          )}
        </div>
        <aside>
          <SponsoredAd />
        </aside>
      </div>
    </div>
  );
}
