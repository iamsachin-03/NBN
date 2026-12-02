import type { VideoProvider } from "@prisma/client";

export type ParsedVideoUrl = {
  provider: VideoProvider;
  embedId: string | null;
  isShort: boolean;
  thumbnailUrl: string | null;
};

/** Parse YouTube / Shorts URLs for embed + thumbnail */
export function parseVideoUrl(rawUrl: string): ParsedVideoUrl {
  const url = rawUrl.trim();

  const shortsMatch = url.match(
    /(?:youtube\.com\/shorts\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/i
  );
  if (shortsMatch) {
    const id = shortsMatch[1];
    return {
      provider: "YOUTUBE_SHORT",
      embedId: id,
      isShort: true,
      thumbnailUrl: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
    };
  }

  const watchMatch = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/i
  );
  if (watchMatch) {
    const id = watchMatch[1];
    return {
      provider: "YOUTUBE",
      embedId: id,
      isShort: false,
      thumbnailUrl: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
    };
  }

  return {
    provider: "EXTERNAL",
    embedId: null,
    isShort: false,
    thumbnailUrl: null,
  };
}

export function youtubeEmbedSrc(embedId: string, isShort: boolean): string {
  const base = `https://www.youtube-nocookie.com/embed/${embedId}`;
  return isShort
    ? `${base}?playsinline=1&rel=0`
    : `${base}?rel=0&modestbranding=1`;
}

export function slugifyVideoTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\u0900-\u097F]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 72);
}
