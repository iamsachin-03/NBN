import { Suspense } from "react";
import { getPublishedArticles } from "@/lib/services/content";
import { mapArticleToNews } from "@/lib/mappers/article";
import { NewsPageClient } from "./NewsPageClient";
import { resolveDistrictFilter } from "@/lib/geo";
import { getExperience } from "@/lib/experience-server";
import { KIDS_HIDDEN_CATEGORIES } from "@/lib/experience";

export const metadata = {
  title: "News",
};

export default async function NewsPage({
  searchParams,
}: {
  searchParams: Promise<{ division?: string; district?: string }>;
}) {
  const { division, district } = await searchParams;
  const { audience } = await getExperience();
  const raw = await getPublishedArticles({
    limit: 50,
    districts: resolveDistrictFilter(division, district),
    excludeCategories: audience === "kids" ? KIDS_HIDDEN_CATEGORIES : undefined,
  });
  const articles = raw.map((a) => mapArticleToNews(a));

  return (
    <Suspense fallback={<p className="text-center text-sm text-gray-500">Loading…</p>}>
      <NewsPageClient initialArticles={articles} />
    </Suspense>
  );
}
