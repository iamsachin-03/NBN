"use client";

import { useState } from "react";
import Image from "next/image";
import { useLocale } from "@/contexts/LocaleContext";
import { VideoEmbed } from "@/components/VideoEmbed";
import type { VideoClip } from "@/lib/types";

export function MuseumVideoJourney({ videos }: { videos: VideoClip[] }) {
  const { locale, t } = useLocale();
  const mg = t.museumPage;
  const [activeId, setActiveId] = useState(videos[0]?.id ?? "");

  const active = videos.find((v) => v.id === activeId) ?? videos[0];
  if (!active) return null;

  const title = locale === "hi" && active.titleHindi ? active.titleHindi : active.title;

  return (
    <section aria-labelledby="museum-journey-heading" className="museum-journey">
      <h2
        id="museum-journey-heading"
        className="font-display text-xl font-bold text-gray-900 dark:text-stone-100"
      >
        {mg.journeyTitle}
      </h2>
      <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
        {mg.journeyDesc}
      </p>
      <p className="mt-2 text-xs text-stone-500 dark:text-stone-500">
        {mg.inclusiveNote}
      </p>

      <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_280px]">
        <div>
          <VideoEmbed video={active} />
          <p className="mt-3 font-semibold text-gray-900 dark:text-stone-100">
            {title}
          </p>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
            {active.description}
          </p>
          <p className="mt-2 text-xs text-stone-500">{mg.captionsHint}</p>
        </div>

        <ul className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          {videos.map((v) => {
            const vTitle = locale === "hi" && v.titleHindi ? v.titleHindi : v.title;
            const selected = v.id === active.id;
            return (
              <li key={v.id} className="shrink-0 lg:shrink">
                <button
                  type="button"
                  onClick={() => setActiveId(v.id)}
                  className={`museum-journey-thumb flex w-[140px] flex-col overflow-hidden rounded-xl border-2 text-left transition lg:w-full ${
                    selected
                      ? "border-brand ring-2 ring-brand/20"
                      : "border-stone-200 hover:border-brand/40 dark:border-stone-700"
                  }`}
                  aria-current={selected ? "true" : undefined}
                >
                  {v.thumbnailUrl && (
                    <div className="relative aspect-video w-full bg-stone-900">
                      <Image
                        src={v.thumbnailUrl}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="140px"
                      />
                      <span className="absolute bottom-1 right-1 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        {v.isShort ? mg.shortBadge : mg.fullBadge}
                      </span>
                    </div>
                  )}
                  <span className="line-clamp-2 p-2 text-xs font-semibold text-stone-800 dark:text-stone-200">
                    {vTitle}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
