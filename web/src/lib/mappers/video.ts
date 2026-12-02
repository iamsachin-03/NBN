import type { Video } from "@prisma/client";
import { NEWS_DESK } from "@/lib/brand";
import type { VideoClip } from "@/lib/types";

export function mapVideoToClip(video: Video): VideoClip {
  return {
    id: video.id,
    slug: video.slug,
    title: video.title,
    titleHindi: video.titleHindi ?? undefined,
    description: video.description,
    descriptionHindi: video.descriptionHindi ?? undefined,
    district: video.district as VideoClip["district"],
    category: video.category,
    provider: video.provider as VideoClip["provider"],
    videoUrl: video.videoUrl,
    embedId: video.embedId,
    thumbnailUrl: video.thumbnailUrl ?? undefined,
    durationSec: video.durationSec ?? undefined,
    isShort: video.isShort,
    featured: video.featured,
    sourceName: video.sourceName ?? NEWS_DESK,
    publishedAt: video.publishedAt.toISOString(),
  };
}
