"use client";

import Link from "next/link";
import type { VideoClip } from "@/lib/types";
import { useLocale } from "@/contexts/LocaleContext";
import { formatRelativeTime, localizedCategory, localizedDistrict } from "@/lib/i18n-content";

function formatDuration(sec?: number) {
  if (!sec) return null;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  if (m === 0) return `${s}s`;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function VideoCard({ video }: { video: VideoClip }) {
  const { locale, t } = useLocale();
  const title =
    locale === "hi" && video.titleHindi ? video.titleHindi : video.title;
  const category = localizedCategory(video.category, locale);
  const thumb =
    video.thumbnailUrl ??
    (video.embedId
      ? `https://img.youtube.com/vi/${video.embedId}/hqdefault.jpg`
      : null);

  return (
    <article className="madhubani-panel group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md dark:border-stone-700 dark:bg-stone-900">
      <Link href={`/videos/${video.slug}`} className="block">
        <div
          className={`relative bg-stone-900 ${
            video.isShort ? "aspect-[9/16] max-h-[420px]" : "aspect-video"
          }`}
        >
          {thumb ? (
            <img
              src={thumb}
              alt=""
              className="h-full w-full object-cover opacity-90 transition group-hover:opacity-100"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-stone-500">
              ▶
            </div>
          )}
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition group-hover:opacity-100">
            <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-stone-900 dark:bg-stone-800/90 dark:text-stone-100">
              {t.videos.watch}
            </span>
          </div>
          {video.isShort && (
            <span className="absolute left-2 top-2 rounded bg-brand px-2 py-0.5 text-[10px] font-bold uppercase text-white">
              {t.videos.shortBadge}
            </span>
          )}
          {video.durationSec && (
            <span className="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-medium text-white">
              {formatDuration(video.durationSec)}
            </span>
          )}
        </div>
        <div className="p-4">
          <div className="flex flex-wrap gap-2 text-xs text-stone-500">
            <span>{category}</span>
            <span>·</span>
            <span>{localizedDistrict(video.district, locale)}</span>
          </div>
          <h3 className="mt-1 line-clamp-2 font-semibold text-gray-900 group-hover:text-brand dark:text-stone-100">
            {title}
          </h3>
          <p className="mt-2 text-xs text-stone-500">
            {formatRelativeTime(video.publishedAt, locale)}
            {video.sourceName && ` · ${video.sourceName}`}
          </p>
        </div>
      </Link>
    </article>
  );
}
