"use client";

import { useMemo, useState } from "react";
import type { VideoClip } from "@/lib/types";
import { VideoCard } from "@/components/VideoCard";
import { useLocale } from "@/contexts/LocaleContext";

type Filter = "all" | "shorts" | "featured";

export function VideosPageClient({ videos }: { videos: VideoClip[] }) {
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

  if (videos.length === 0) {
    return (
      <div className="rounded-card border border-hairline bg-surface px-6 py-16 text-center">
        <p className="mx-auto max-w-md font-display text-lg leading-relaxed text-ink">
          {t.videos.empty}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <p className="text-ink-muted">{t.videos.banner}</p>

      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              filter === f.id
                ? "bg-brand text-white"
                : "border border-hairline-strong text-ink hover:bg-surface-2"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-ink-muted">{t.videos.empty}</p>
      )}

      {shorts.length > 0 && filter !== "featured" && (
        <section>
          <h2 className="font-display text-lg font-bold text-ink">{t.videos.shortsTitle}</h2>
          <p className="mt-1 text-sm text-ink-muted">{t.videos.shortsSubtitle}</p>
          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {shorts.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        </section>
      )}

      {longForm.length > 0 && (
        <section>
          <h2 className="font-display text-lg font-bold text-ink">{t.videos.fullTitle}</h2>
          <p className="mt-1 text-sm text-ink-muted">{t.videos.fullSubtitle}</p>
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {longForm.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
