import { notFound } from "next/navigation";
import { CULTURE_ZONES, getZone } from "@/data/culture-atlas";
import { ZoneStory } from "@/components/culture/ZoneStory";

export function generateStaticParams() {
  return CULTURE_ZONES.map((z) => ({ zone: z.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ zone: string }> }) {
  const zone = getZone((await params).zone);
  return zone ? { title: `${zone.name.en} — Culture`, description: zone.tagline.en } : {};
}

export default async function CultureZonePage({ params }: { params: Promise<{ zone: string }> }) {
  const zone = getZone((await params).zone);
  if (!zone) notFound();
  return <ZoneStory zone={zone} />;
}
