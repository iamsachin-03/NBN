"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/contexts/LocaleContext";
import { SegmentBadge } from "./SegmentBadge";

export function BreakingTicker() {
  const { locale, t } = useLocale();
  const [headlinesHi, setHeadlinesHi] = useState<string[]>([]);
  const [headlinesEn, setHeadlinesEn] = useState<string[]>([]);

  useEffect(() => {
    fetch("/api/breaking")
      .then((r) => r.json())
      .then((data) => {
        if (data.headlines?.length) setHeadlinesHi(data.headlines);
        if (data.headlinesEn?.length) setHeadlinesEn(data.headlinesEn);
      })
      .catch(() => {});
  }, []);

  const headlines = locale === "hi" ? headlinesHi : headlinesEn;
  if (headlines.length === 0) return null;

  const items = [...headlines, ...headlines];

  return (
    <div className="bg-brand text-white">
      <div className="site-container relative flex items-center gap-3 overflow-hidden py-1.5">
        <SegmentBadge variant="breaking" label={t.segmentBadges.breaking} compact />
        <div className="relative min-w-0 flex-1 overflow-hidden">
          <div className="ticker-animate flex whitespace-nowrap text-xs sm:text-sm">
            {items.map((headline, i) => (
              <span key={i} className="mx-6">
                {headline}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
