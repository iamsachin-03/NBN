import { notFound } from "next/navigation";
import { getPublishedVideos, getVideoBySlug } from "@/lib/services/content";
import { WatchPageClient } from "./WatchPageClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const video = await getVideoBySlug(slug);
  if (!video) return { title: "Video" };
  return { title: video.title, description: video.description };
}

export default async function WatchVideoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const video = await getVideoBySlug(slug);
  if (!video) notFound();

  const all = await getPublishedVideos({ limit: 20 });
  const related = all.filter((v) => v.id !== video.id).slice(0, 4);

  return <WatchPageClient video={video} related={related} />;
}
