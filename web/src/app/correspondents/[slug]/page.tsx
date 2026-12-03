import { notFound } from "next/navigation";
import { getCorrespondentBySlug } from "@/lib/services/regions";
import { CorrespondentProfileView } from "./CorrespondentProfileView";

export default async function CorrespondentProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const data = await getCorrespondentBySlug((await params).slug);
  if (!data?.card) notFound();
  return <CorrespondentProfileView card={data.card} articles={data.articles} />;
}
