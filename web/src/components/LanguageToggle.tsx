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
      className="flex flex-wrap items-center rounded border border-mithila-gold/40 text-xs dark:border-stone-600"
      role="group"
      aria-label={f.a11y.language}
    >
      {LANGUAGES.filter((l) => full || l.id === "hi" || l.id === "en" || l.id === language).map((l) => (
        <button
          key={l.id}
          type="button"
          lang={l.id}
          onClick={() => setLanguage(l.id)}
          className={`px-2.5 py-1 font-medium transition ${
            language === l.id
              ? "bg-brand text-white"
              : "text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200"
          }`}
          aria-pressed={language === l.id}
        >
          {full ? l.label : l.short}
        </button>
      ))}
    </div>
  );
}
