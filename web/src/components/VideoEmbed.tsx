"use client";

import type { VideoClip } from "@/lib/types";
import { youtubeEmbedSrc } from "@/lib/video-url";

export function VideoEmbed({
  video,
  className = "",
}: {
  video: VideoClip;
  className?: string;
}) {
  if (video.embedId) {
    return (
      <div
        className={`relative overflow-hidden rounded-xl bg-black shadow-lg ${className} ${
          video.isShort ? "mx-auto max-w-sm" : ""
        }`}
      >
        <div className={video.isShort ? "aspect-[9/16]" : "aspect-video"}>
          <iframe
            title={video.title}
            src={youtubeEmbedSrc(video.embedId, video.isShort)}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`rounded-xl border border-dashed border-stone-300 bg-stone-50 p-6 text-center ${className}`}>
      <p className="text-sm text-stone-600">External video link</p>
      <a
        href={video.videoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-block text-sm font-semibold text-brand hover:underline"
      >
        Open video →
      </a>
    </div>
  );
}
