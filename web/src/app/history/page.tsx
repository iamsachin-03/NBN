import { getPublishedArticles } from "@/lib/services/content";
import { mapArticleToNews } from "@/lib/mappers/article";
import { HistoryAtlas } from "@/components/history/HistoryAtlas";
import { HistoryNews } from "./HistoryNews";

export const metadata = {
  title: "History — Itihas Atlas of North Bihar",
  description:
    "Videha and Mithila, the Vajji republic at Vaishali, Mahavira and the Buddha, Ashoka's pillars, medieval Mithila, Champaran 1917, the 1934 earthquake, the Kosi and the freedom movement — with sources and district heritage sites.",
};

export default async function HistoryPage() {
  const raw = await getPublishedArticles({ category: "History", limit: 12 });
  const liveArticles = raw.map((a) => mapArticleToNews(a));

  return (
    <div className="space-y-14">
      <HistoryAtlas />
      <HistoryNews articles={liveArticles} />
    </div>
  );
}
