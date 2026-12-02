import { getPublishedArticles } from "@/lib/services/content";
import { mapArticleToNews } from "@/lib/mappers/article";
import { BusinessPageClient } from "./BusinessPageClient";

export const metadata = {
  title: "Business News",
};

export default async function BusinessNewsPage() {
  const raw = await getPublishedArticles({ limit: 50, category: "Business" });
  const articles = raw.map((a) => mapArticleToNews(a));

  return <BusinessPageClient initialArticles={articles} />;
}
