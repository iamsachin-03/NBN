"use client";

import { useMemo, useState } from "react";
import type { VideoClip } from "@/lib/types";
import { VideoCard } from "@/components/VideoCard";
import { useLocale } from "@/contexts/LocaleContext";

type Filter = "all" | "shorts" | "featured";

export function VideosPageClient({
  videos,
  prototype,
}: {
  videos: VideoClip[];
  prototype?: boolean;
}) {
  const { t } = useLocale();
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    if (filter === "shorts") return videos.filter((v) => v.isShort);
    if (filter === "featured") return videos.filter((v) => v.featured);
    return videos;
  }, [videos, filter]);

  const shorts = filtered.filter((v) => v.isShort);
  const longForm = filtered.filter((v) => !v.isShort);

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: t.videos.filterAll },
    { id: "shorts", label: t.videos.filterShorts },
    { id: "featured", label: t.videos.filterFeatured },
  ];

  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-mithila-gold/30 bg-gradient-to-r from-stone-900 to-stone-800 px-4 py-4 text-center text-sm text-red-50">
        {t.videos.banner}
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              filter === f.id
                ? "bg-brand text-white"
                : "border border-gray-300 text-gray-700 hover:bg-gray-50"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-stone-500">{t.videos.empty}</p>
      )}

      {shorts.length > 0 && filter !== "featured" && (
        <section>
          <h2 className="text-lg font-bold text-gray-900">{t.videos.shortsTitle}</h2>
          <p className="mt-1 text-sm text-stone-600">{t.videos.shortsSubtitle}</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {shorts.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        </section>
      )}

      {longForm.length > 0 && (
        <section>
          <h2 className="text-lg font-bold text-gray-900">{t.videos.fullTitle}</h2>
          <p className="mt-1 text-sm text-stone-600">{t.videos.fullSubtitle}</p>
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {longForm.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        </section>
      )}

      {prototype && (
        <p className="text-center text-xs text-stone-500">{t.videos.sampleNote}</p>
      )}

      <p className="text-center text-xs text-stone-500">{t.videos.publishHint}</p>
    </div>
  );
}
