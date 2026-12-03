import { getHomePageData } from "@/lib/services/content";
import { getMyDistrictStrip } from "@/lib/services/regions";
import { getExperience } from "@/lib/experience-server";
import { MyDistrictStrip } from "@/components/regions/MyDistrictStrip";
import { HomePageClient } from "./HomePageClient";

export default async function HomePage() {
  const experience = await getExperience();
  const [data, strip] = await Promise.all([
    getHomePageData(),
    getMyDistrictStrip(experience.district, experience.audience),
  ]);

  return (
    <>
      {strip && <MyDistrictStrip {...strip} />}
      <HomePageClient
        featured={data.featured}
        topStories={data.topStories}
        poll={data.poll}
        weather={data.weather}
        prototype={data.prototype}
      />
    </>
  );
}
