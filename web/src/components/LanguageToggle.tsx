"use client";

import { useLocale } from "@/contexts/LocaleContext";
import { LANGUAGES, type Locale } from "@/i18n/types";

/** Pick localized field from content with en/hi variants */
export function pickLocalized<T extends string | undefined>(
  locale: Locale,
  en: T,
  hi?: T
): T {
  if (locale === "hi" && hi) return hi;
  return en;
}

export function LanguageToggle({ full = false }: { full?: boolean }) {
  const { language, setLanguage, f } = useLocale();

  return (
    <div
      className="flex flex-wrap items-stretch overflow-hidden rounded border-2 border-stone-900 bg-white text-xs dark:border-stone-400 dark:bg-stone-800"
      role="group"
      aria-label={f.a11y.language}
    >
      {LANGUAGES.filter((l) => full || l.id === "hi" || l.id === "en" || l.id === language).map((l) => (
        <button
          key={l.id}
          type="button"
          lang={l.id}
          onClick={() => setLanguage(l.id)}
          className={`min-h-8 px-2.5 py-1 font-semibold transition ${
            language === l.id
              ? "bg-brand text-white"
              : "text-stone-700 hover:bg-brand/10 dark:text-stone-200"
          }`}
          aria-pressed={language === l.id}
        >
          {full ? l.label : l.short}
        </button>
      ))}
    </div>
  );
}
