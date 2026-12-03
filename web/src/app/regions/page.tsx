import { RegionsOverview } from "@/components/regions/RegionViews";
import { getDistrictStoryCounts } from "@/lib/services/regions";
import { getExperience } from "@/lib/experience-server";

export const metadata = {
  title: "Regions — divisions & districts",
  description: "North Bihar by division and district: Tirhut, Saran, Darbhanga, Kosi, Purnia and the north bank of Munger & Bhagalpur.",
};

export default async function RegionsPage() {
  const { audience } = await getExperience();
  const counts = await getDistrictStoryCounts(audience);
  return <RegionsOverview counts={counts} />;
}
