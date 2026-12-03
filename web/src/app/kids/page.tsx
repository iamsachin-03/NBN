import { getCultureData, getPublishedArticles } from "@/lib/services/content";
import { mapArticleToNews } from "@/lib/mappers/article";
import { KidsPageClient } from "./KidsPageClient";

export const metadata = {
  title: "Kids — little explorers of North Bihar",
  description: "Folk tales, district fun facts, a quiz and Madhubani colouring for children.",
};

const KID_FRIENDLY = ["Culture", "Education", "Agriculture", "History"];

export default async function KidsPage() {
  const [culture, news] = await Promise.all([getCultureData(), getPublishedArticles({ limit: 60 })]);
  const tales = culture.stories.filter((s) => s.kind === "tale" || s.kind === "story").slice(0, 6);
  const kidNews = news.filter((a) => KID_FRIENDLY.includes(a.category)).slice(0, 4).map((a) => mapArticleToNews(a));
  return <KidsPageClient tales={tales} news={kidNews} />;
}
