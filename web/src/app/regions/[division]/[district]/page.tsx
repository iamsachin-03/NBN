import { notFound } from "next/navigation";
import { AreaView } from "@/components/regions/RegionViews";
import { getAreaContent, getDistrictStoryCounts } from "@/lib/services/regions";
import { getExperience } from "@/lib/experience-server";
import { getDistrictBySlug } from "@/lib/geo";

type Params = Promise<{ division: string; district: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const district = getDistrictBySlug((await params).district);
  return district ? { title: `${district.name} news, jobs & correspondents · ${district.nameHi}` } : {};
}

export default async function DistrictPage({ params }: { params: Params }) {
  const { division, district: slug } = await params;
  const district = getDistrictBySlug(slug);
  if (!district || district.division !== division) notFound();
  const { audience } = await getExperience();
  const [content, counts] = await Promise.all([getAreaContent([district.name], audience), getDistrictStoryCounts(audience)]);
  return <AreaView divisionId={district.division} districtSlug={district.slug} content={content} counts={counts} />;
}
