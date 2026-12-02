import { Suspense } from "react";
import { getPublishedArticles } from "@/lib/services/content";
import { mapArticleToNews } from "@/lib/mappers/article";
import { NewsPageClient } from "./NewsPageClient";

export const metadata = {
  title: "News",
};

export default async function NewsPage() {
  const raw = await getPublishedArticles({ limit: 50 });
  const articles = raw.map((a) => mapArticleToNews(a));

  return (
    <Suspense fallback={<p className="text-center text-sm text-gray-500">Loading…</p>}>
      <NewsPageClient initialArticles={articles} />
    </Suspense>
  );
}
