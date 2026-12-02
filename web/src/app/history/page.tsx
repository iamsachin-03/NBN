import { getHistoryData, getPublishedArticles } from "@/lib/services/content";
import { mapArticleToNews } from "@/lib/mappers/article";
import { HistoryPageClient } from "./HistoryPageClient";

export const metadata = {
  title: "History",
  description:
    "North Bihar's rich past — Mithila kingdoms, colonial Tirhut, freedom movement, archaeology, and heritage stories.",
};

export default async function HistoryPage() {
  const staticData = await getHistoryData();
  const raw = await getPublishedArticles({ category: "History", limit: 30 });
  const liveArticles = raw.map((a) => mapArticleToNews(a));

  return (
    <HistoryPageClient
      pillars={staticData.pillars}
      facts={staticData.facts}
      stories={staticData.stories}
      liveArticles={liveArticles}
      prototype={staticData.prototype}
    />
  );
}
