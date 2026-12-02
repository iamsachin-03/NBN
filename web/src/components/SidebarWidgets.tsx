"use client";

import { useState } from "react";
import type { JobListing, PollOption, WeatherSnapshot } from "@/lib/types";
import { useLocale } from "@/contexts/LocaleContext";
import { SegmentBadge } from "./SegmentBadge";

export function SponsoredAd() {
  const { t } = useLocale();

  return (
    <aside className="madhubani-panel shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <SegmentBadge variant="sponsored" label={t.segmentBadges.sponsored} compact />
        <p className="text-[10px] font-medium uppercase tracking-wider text-gray-400">
          {t.sidebar.sponsored}
        </p>
      </div>
      <div className="mt-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-800 p-4 text-white">
        <p className="text-xs font-medium opacity-90">{t.sidebar.graminBank}</p>
        <p className="mt-1 text-sm font-bold">{t.sidebar.kisanCard}</p>
        <button
          type="button"
          className="mt-3 rounded bg-white px-4 py-1.5 text-xs font-bold text-blue-800"
        >
          {t.sidebar.applyNow}
        </button>
      </div>
    </aside>
  );
}

export function WeatherWidget({ snapshots }: { snapshots: WeatherSnapshot[] }) {
  const { locale, t } = useLocale();
  const featured = snapshots.find((w) => w.featured) ?? snapshots[0];
  const others = snapshots.filter((w) => w !== featured);

  const cond = (w: WeatherSnapshot) =>
    locale === "hi" && w.conditionHi ? w.conditionHi : w.condition;

  return (
    <div className="madhubani-panel shadow-sm">
      <h3 className="text-sm font-bold text-gray-900 dark:text-stone-100">{t.sidebar.weather}</h3>
      <div className="mt-3 rounded-lg bg-sky-50 p-3 dark:bg-sky-950/50">
        <div className="flex items-center justify-between">
          <span className="font-medium text-gray-800">{featured.district}</span>
          <span className="text-2xl font-bold text-sky-700">{featured.tempC}°C</span>
        </div>
        <p className="text-xs text-gray-600">{cond(featured)}</p>
      </div>
      <ul className="mt-2 space-y-1.5">
        {others.map((w) => (
          <li key={w.district} className="flex justify-between text-sm text-gray-600">
            <span>{w.district}</span>
            <span className="font-medium">{w.tempC}°C</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LivePoll({
  pollId,
  question,
  questionEn,
  options,
  optionsEn,
}: {
  pollId?: string;
  question: string;
  questionEn?: string;
  options: PollOption[];
  optionsEn?: PollOption[];
}) {
  const { locale, t } = useLocale();
  const [opts, setOpts] = useState(options);
  const [voted, setVoted] = useState(false);
  const q =
    locale === "hi" ? question : (questionEn ?? question);
  const displayOpts =
    locale === "hi"
      ? opts
      : (optionsEn ?? opts).map((o, i) => ({
          ...o,
          label: optionsEn?.[i]?.label ?? o.label,
        }));
  const total = opts.reduce((s, o) => s + o.votes, 0);

  async function vote(optionId: string) {
    if (!pollId || voted) return;
    try {
      const res = await fetch("/api/polls/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pollId, optionId }),
      });
      if (res.ok) {
        const json = await res.json();
        if (json.data) setOpts(json.data);
        setVoted(true);
      }
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="madhubani-panel shadow-sm">
      <h3 className="text-sm font-bold text-gray-900 dark:text-stone-100">{t.sidebar.poll}</h3>
      <p className="mt-1 text-sm text-gray-600">{q}</p>
      <ul className="mt-3 space-y-2">
        {displayOpts.map((opt) => {
          const pct = total ? Math.round((opt.votes / total) * 100) : 0;
          return (
            <li key={opt.id}>
              <button
                type="button"
                disabled={voted}
                onClick={() => vote(opt.id)}
                className="w-full text-left disabled:cursor-default"
              >
                <div className="flex justify-between text-xs">
                  <span className="text-gray-700">{opt.label}</span>
                  <span className="font-bold text-brand">{pct}%</span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-gray-100 dark:bg-stone-700">
                  <div
                    className="h-1.5 rounded-full bg-brand"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-[10px] text-gray-400">
        {total.toLocaleString("en-IN")} {t.sidebar.votes}
      </p>
    </div>
  );
}

const TAG_STYLES = {
  green:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300",
  blue: "bg-sky-100 text-sky-800 dark:bg-sky-950/50 dark:text-sky-300",
  purple:
    "bg-purple-100 text-purple-800 dark:bg-purple-950/50 dark:text-purple-300",
};

export function LatestJobsWidget({ jobs }: { jobs: JobListing[] }) {
  const { t } = useLocale();

  return (
    <div className="madhubani-panel shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-gray-900 dark:text-stone-100">
          {t.sidebar.latestJobs}
        </h3>
        <span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
          {t.segmentBadges.verifiedListing}
        </span>
      </div>
      <ul className="mt-3 space-y-3">
        {jobs.map((job) => (
          <li key={job.id} className="border-b border-gray-100 pb-3 last:border-0 last:pb-0 dark:border-stone-700">
            {job.tagLabel && (
              <span
                className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                  TAG_STYLES[job.tagColor ?? "green"]
                }`}
              >
                {job.tagLabel}
              </span>
            )}
            <p className="mt-1 text-sm font-semibold text-gray-800">{job.title}</p>
            <p className="text-xs text-gray-500">
              {job.employer} · {job.district}
            </p>
            {job.salary && (
              <p className="text-xs font-medium text-brand">{job.salary}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
