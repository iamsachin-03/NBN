import { getPublishedVideos } from "@/lib/services/content";
import { VideosPageClient } from "./VideosPageClient";

export const metadata = {
  title: "Videos",
  description:
    "North Bihar news clips, shorts, culture, and field video from Muzaffarpur to Purnia.",
};

export default async function VideosPage() {
  const videos = await getPublishedVideos({ limit: 50 });
  return <VideosPageClient videos={videos} />;
}
