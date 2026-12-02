"use client";

import { useLocale } from "@/contexts/LocaleContext";
import type { Locale } from "@/i18n/types";

export function LanguageToggle() {
  const { locale, setLocale } = useLocale();

  return (
    <div
      className="flex items-center rounded border border-mithila-gold/40 text-xs dark:border-stone-600"
      role="group"
      aria-label="Language"
    >
      <button
        type="button"
        onClick={() => setLocale("hi")}
        className={`px-2.5 py-1 font-medium transition ${
          locale === "hi"
            ? "bg-brand text-white"
            : "text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200"
        }`}
        aria-pressed={locale === "hi"}
      >
        हिं
      </button>
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={`px-2.5 py-1 font-medium transition ${
          locale === "en"
            ? "bg-brand text-white"
            : "text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200"
        }`}
        aria-pressed={locale === "en"}
      >
        EN
      </button>
    </div>
  );
}

/** Pick localized field from content with en/hi variants */
export function pickLocalized<T extends string | undefined>(
  locale: Locale,
  en: T,
  hi?: T
): T {
  if (locale === "hi" && hi) return hi;
  return en;
}
