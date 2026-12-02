import { getHomePageData } from "@/lib/services/content";
import { HomePageClient } from "./HomePageClient";

export default async function HomePage() {
  const data = await getHomePageData();

  return (
    <HomePageClient
      featured={data.featured}
      topStories={data.topStories}
      poll={data.poll}
      weather={data.weather}
      prototype={data.prototype}
    />
  );
}
