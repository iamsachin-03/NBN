import { getCorrespondents } from "@/lib/services/regions";
import { resolveDistrictFilter } from "@/lib/geo";
import { CorrespondentsDirectory } from "./CorrespondentsDirectory";

export const metadata = { title: "Digital correspondents" };

export default async function CorrespondentsPage({
  searchParams,
}: {
  searchParams: Promise<{ division?: string; district?: string }>;
}) {
  const { division, district } = await searchParams;
  const cards = await getCorrespondents(resolveDistrictFilter(division, district));
  return <CorrespondentsDirectory cards={cards} />;
}
