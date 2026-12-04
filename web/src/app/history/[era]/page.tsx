import { notFound } from "next/navigation";
import { HISTORY_ERAS, getEra } from "@/data/history-atlas";
import { EraStory } from "@/components/history/EraStory";

export function generateStaticParams() {
  return HISTORY_ERAS.map((e) => ({ era: e.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ era: string }> }) {
  const era = getEra((await params).era);
  return era ? { title: `${era.name.en} — History`, description: era.tagline.en } : {};
}

export default async function HistoryEraPage({ params }: { params: Promise<{ era: string }> }) {
  const era = getEra((await params).era);
  if (!era) notFound();
  return <EraStory era={era} />;
}
