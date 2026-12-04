import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MUSEUM_GALLERIES, getGallery } from "@/data/museum-collection";
import { GalleryView } from "@/components/museum/GalleryView";

type Params = Promise<{ gallery: string }>;

export function generateStaticParams() {
  return MUSEUM_GALLERIES.map((g) => ({ gallery: g.id }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const gallery = getGallery((await params).gallery);
  if (!gallery) return {};
  return {
    title: `${gallery.name.en} — Museum of North Bihar`,
    description: gallery.intro.en,
  };
}

export default async function GalleryPage({ params }: { params: Params }) {
  const gallery = getGallery((await params).gallery);
  if (!gallery) notFound();
  return <GalleryView gallery={gallery} />;
}
