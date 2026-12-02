import { getPublishedArticles } from "@/lib/services/content";
import { mapArticleToNews } from "@/lib/mappers/article";
import { PatnaPageClient } from "./PatnaPageClient";

export const metadata = {
  title: "Patna News",
};

export default async function PatnaNewsPage() {
  const raw = await getPublishedArticles({ limit: 50, district: "Patna" });
  const articles = raw.map((a) => mapArticleToNews(a));

  return <PatnaPageClient initialArticles={articles} />;
}
