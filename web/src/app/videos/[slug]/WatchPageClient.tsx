"use client";

import Link from "next/link";
import type { VideoClip } from "@/lib/types";
import { VideoEmbed } from "@/components/VideoEmbed";
import { VideoCard } from "@/components/VideoCard";
import { useLocale } from "@/contexts/LocaleContext";
import {
  formatRelativeTime,
  localizedCategory,
  localizedDistrict,
} from "@/lib/i18n-content";

export function WatchPageClient({
  video,
  related,
}: {
  video: VideoClip;
  related: VideoClip[];
}) {
  const { locale, t } = useLocale();
  const title =
    locale === "hi" && video.titleHindi ? video.titleHindi : video.title;
  const description =
    locale === "hi" && video.descriptionHindi
      ? video.descriptionHindi
      : video.description;
  const category = localizedCategory(video.category, locale);

  return (
    <div className="space-y-8">
      <Link
        href="/videos"
        className="text-sm font-medium text-brand hover:underline"
      >
        ← {t.videos.backToVideos}
      </Link>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <VideoEmbed video={video} />
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
              {video.isShort && (
                <span className="rounded bg-brand px-2 py-0.5 font-bold uppercase text-white">
                  {t.videos.shortBadge}
                </span>
              )}
              <span>{category}</span>
              <span>·</span>
              <span>{localizedDistrict(video.district, locale)}</span>
              <span>·</span>
              <time dateTime={video.publishedAt}>
                {formatRelativeTime(video.publishedAt, locale)}
              </time>
            </div>
            <h1 className="mt-2 font-display text-2xl font-bold text-gray-900 md:text-3xl">
              {title}
            </h1>
            {description && (
              <p className="mt-3 text-sm leading-relaxed text-stone-600">
                {description}
              </p>
            )}
            {video.sourceName && (
              <p className="mt-2 text-xs text-stone-500">
                {t.common.source}: {video.sourceName}
              </p>
            )}
            <a
              href={video.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm font-semibold text-brand hover:underline"
            >
              {t.videos.openOnYoutube} →
            </a>
          </div>
        </div>

        {related.length > 0 && (
          <aside>
            <h2 className="text-sm font-bold text-gray-900">
              {t.videos.moreVideos}
            </h2>
            <ul className="mt-3 space-y-4">
              {related.map((v) => (
                <li key={v.id}>
                  <VideoCard video={v} />
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </div>
  );
}
