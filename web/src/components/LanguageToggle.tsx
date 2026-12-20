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
      className="header-segmented text-xs"
      role="group"
      aria-label={f.a11y.language}
    >
      {LANGUAGES.filter((l) => full || l.id === "hi" || l.id === "en" || l.id === language).map((l) => (
        <button
          key={l.id}
          type="button"
          lang={l.id}
          onClick={() => setLanguage(l.id)}
          className={`header-segmented__option ${language === l.id ? "is-active" : ""}`}
          aria-pressed={language === l.id}
        >
          {full ? l.label : l.short}
        </button>
      ))}
    </div>
  );
}
