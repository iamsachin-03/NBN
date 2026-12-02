import { getPublishedVideos } from "@/lib/services/content";
import { isPrototypeMode } from "@/lib/prototype";
import { VideosPageClient } from "./VideosPageClient";

export const metadata = {
  title: "Videos",
  description:
    "North Bihar news clips, shorts, culture, and field video from Muzaffarpur to Purnia.",
};

export default async function VideosPage() {
  const videos = await getPublishedVideos({ limit: 50 });
  const prototype = await isPrototypeMode();

  return <VideosPageClient videos={videos} prototype={prototype} />;
}
