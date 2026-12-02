"use client";

import { useState } from "react";
import { VideoEmbed } from "@/components/VideoEmbed";
import { parseVideoUrl } from "@/lib/video-url";
import type { MuseumExhibit, District } from "@/lib/types";
import { MuseumImage } from "./MuseumImage";

type Props = {
  exhibit: MuseumExhibit;
  locale: string;
  watchLabel: string;
  hideVideoLabel: string;
  imageCreditLabel: string;
};

export function MuseumExhibitVisual({
  exhibit,
  locale,
  watchLabel,
  hideVideoLabel,
  imageCreditLabel,
}: Props) {
  const [showVideo, setShowVideo] = useState(false);

  const alt =
    locale === "hi" && exhibit.imageAltHindi
      ? exhibit.imageAltHindi
      : exhibit.imageAlt ?? exhibit.title;

  const videoTitle =
    locale === "hi" && exhibit.videoTitleHindi
      ? exhibit.videoTitleHindi
      : exhibit.videoTitle;

  const parsed = exhibit.videoUrl ? parseVideoUrl(exhibit.videoUrl) : null;
  const canEmbed = parsed?.embedId;

  return (
    <div className="museum-exhibit-visual">
      {exhibit.imageUrl && !showVideo && (
        <MuseumImage
          src={exhibit.imageUrl}
          alt={alt}
          credit={
            exhibit.imageCredit
              ? `${imageCreditLabel}: ${exhibit.imageCredit}`
              : undefined
          }
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      )}

      {showVideo && canEmbed && parsed && (
        <VideoEmbed
          video={{
            id: exhibit.id,
            slug: exhibit.id,
            title: videoTitle ?? exhibit.title,
            titleHindi: exhibit.videoTitleHindi ?? exhibit.titleHindi,
            description: exhibit.summary,
            district: exhibit.district.split("/")[0].trim() as District,
            category: "Culture",
            provider: parsed.isShort ? "YOUTUBE_SHORT" : "YOUTUBE",
            videoUrl: exhibit.videoUrl!,
            embedId: parsed.embedId,
            thumbnailUrl: parsed.thumbnailUrl,
            durationSec: undefined,
            isShort: parsed.isShort,
            featured: exhibit.featured ?? false,
            sourceName: exhibit.source ?? "Heritage clip",
            publishedAt: new Date().toISOString(),
          }}
          className="w-full"
        />
      )}

      {canEmbed && (
        <div className="px-4 pb-2">
          <button
          type="button"
          onClick={() => setShowVideo((v) => !v)}
          className="museum-watch-btn mt-2 flex w-full items-center justify-center gap-2 rounded-lg border-2 border-brand/30 bg-brand/5 px-3 py-2 text-sm font-semibold text-brand transition hover:bg-brand/10 dark:border-amber-600/40 dark:bg-amber-950/30 dark:text-amber-200"
          aria-pressed={showVideo}
        >
          <span aria-hidden>{showVideo ? "🖼️" : "▶️"}</span>
          {showVideo ? hideVideoLabel : watchLabel}
          {!showVideo && videoTitle ? `: ${videoTitle}` : ""}
        </button>
        </div>
      )}
    </div>
  );
}
