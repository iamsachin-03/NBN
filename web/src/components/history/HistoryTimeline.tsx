"use client";

import Link from "next/link";
import { useState } from "react";
import { useExperience } from "@/contexts/ExperienceContext";
import { HISTORY_ERAS, HISTORY_UI as UI, getEra, type DateCertainty, type HistoryEraId, type TimelineEvent } from "@/data/history-atlas";
import { SourceChip, usePick } from "@/components/culture/shared";

function CertaintyBadge({ certainty }: { certainty: DateCertainty }) {
  const pick = usePick();
  switch (certainty) {
    case "exact":
    case "approx":
      return null;
    case "tradition":
      return <span className="history-badge history-badge--tradition">{pick(UI.tradition)}</span>;
    default: {
      const unhandled: never = certainty;
      throw new Error(`Unknown certainty ${String(unhandled)}`);
    }
  }
}

export function HistoryTimeline({ events, filterable = false, linkEras = true }: { events: TimelineEvent[]; filterable?: boolean; linkEras?: boolean }) {
  const pick = usePick();
  const { audience } = useExperience();
  const kids = audience === "kids";
  const [era, setEra] = useState<HistoryEraId | "all">("all");
  const shown = [...events].filter((e) => era === "all" || e.era === era).sort((a, b) => a.sortYear - b.sortYear);

  return (
    <div>
      {filterable && (
        <div className="culture-months mb-4 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label={pick(UI.timeline)}>
          {(["all", ...HISTORY_ERAS.map((e) => e.id)] as const).map((id) => {
            const info = id === "all" ? null : getEra(id);
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={era === id}
                onClick={() => setEra(id)}
                className={`shrink-0 rounded-full border-2 px-3 py-1 text-sm font-semibold ${
                  era === id ? "border-brand bg-brand text-white" : "border-stone-300 bg-white text-stone-700 dark:border-stone-600 dark:bg-stone-900 dark:text-stone-200"
                }`}
              >
                {info ? `${info.emoji} ${pick(info.name)}` : pick(UI.allEras)}
              </button>
            );
          })}
        </div>
      )}
      <ol className="history-timeline">
        {shown.map((e) => {
          const info = getEra(e.era);
          return (
            <li key={e.id} className="history-timeline__item">
              <p className="history-timeline__when">{pick(e.when)}</p>
              <div className="history-timeline__body">
                <p className={`text-stone-800 dark:text-stone-100 ${kids ? "text-lg font-semibold" : ""}`}>
                  {kids && e.kids ? pick(e.kids) : pick(e.text)}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <CertaintyBadge certainty={e.certainty} />
                  {e.context && <span className="history-badge">{pick(UI.context)}</span>}
                  {linkEras && info && (
                    <Link href={`/history/${info.id}`} className="text-xs font-semibold text-brand no-underline hover:underline">
                      {info.emoji} {pick(info.name)}
                    </Link>
                  )}
                  {!kids && <SourceChip source={e.source.label} url={e.source.url} />}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
