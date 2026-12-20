"use client";

import { useEffect, useRef, useState } from "react";
import type { VerificationLevel } from "@prisma/client";
import { useLocale } from "@/contexts/LocaleContext";

export function SourceTooltip({
  sourceName,
  sourceUrl,
  verification,
  dark,
}: {
  sourceName: string;
  sourceUrl?: string;
  verification?: VerificationLevel;
  dark?: boolean;
}) {
  const { t, f } = useLocale();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  const btnClass = dark
    ? "text-gray-400 hover:text-white hover:bg-white/10"
    : "text-gray-400 hover:text-gray-700 hover:bg-gray-100 dark:text-stone-400 dark:hover:text-stone-100 dark:hover:bg-stone-700";

  return (
    <div ref={ref} className="relative inline-flex">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex h-6 w-6 items-center justify-center rounded-full transition ${btnClass}`}
        aria-label={t.common.viewSource}
        aria-expanded={open}
      >
        <svg
          className="h-3.5 w-3.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
          />
        </svg>
      </button>

      {open && (
        <div
          className={`absolute left-0 top-full z-50 mt-1.5 min-w-[200px] max-w-[280px] rounded-lg border px-3 py-2.5 text-xs shadow-lg ${
            dark
              ? "border-gray-600 bg-gray-900 text-gray-100"
              : "border-gray-200 bg-white text-gray-800 dark:border-stone-600 dark:bg-stone-900 dark:text-stone-100"
          }`}
          role="tooltip"
        >
          {verification && (
            <p className={`mb-1.5 ${verification === "OFFICIAL_SOURCE" || verification === "EDITOR_VERIFIED" ? "text-emerald-700 dark:text-emerald-400" : "text-amber-700 dark:text-amber-400"}`}>
              <span className="font-semibold">{f.newsroom.levels[verification]}</span> — {f.newsroom.levelHelp[verification]}
            </p>
          )}
          <p className="font-medium">{sourceName}</p>
          {sourceUrl ? (
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-1.5 inline-flex items-center gap-1 font-semibold hover:underline ${
                dark ? "text-sky-300" : "text-brand"
              }`}
              onClick={() => setOpen(false)}
            >
              {t.common.viewSource}
              <span aria-hidden>↗</span>
            </a>
          ) : (
            <p className={`mt-1 ${dark ? "text-gray-400" : "text-gray-500 dark:text-stone-400"}`}>
              {t.common.noSourceLink}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
