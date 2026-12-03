import { notFound } from "next/navigation";
import { AreaView } from "@/components/regions/RegionViews";
import { getAreaContent, getDistrictStoryCounts } from "@/lib/services/regions";
import { getExperience } from "@/lib/experience-server";
import { districtsOfDivision, getDivision } from "@/lib/geo";

export async function generateMetadata({ params }: { params: Promise<{ division: string }> }) {
  const division = getDivision((await params).division);
  return division ? { title: `${division.name} division · ${division.nameHi}` } : {};
}

export default async function DivisionPage({ params }: { params: Promise<{ division: string }> }) {
  const division = getDivision((await params).division);
  if (!division) notFound();
  const { audience } = await getExperience();
  const districts = districtsOfDivision(division.id).map((d) => d.name);
  const [content, counts] = await Promise.all([getAreaContent(districts, audience), getDistrictStoryCounts(audience)]);
  return <AreaView divisionId={division.id} content={content} counts={counts} />;
}
