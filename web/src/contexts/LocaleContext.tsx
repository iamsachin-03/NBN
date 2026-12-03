"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  DEFAULT_LOCALE,
  LANGUAGES,
  LOCALE_COOKIE,
  contentLocaleOf,
  type Language,
  type Locale,
  type TranslationTree,
} from "@/i18n/types";
import { getMessages } from "@/i18n";
import { getFeatureStrings, type FeatureStrings } from "@/i18n/features";

type LocaleContextValue = {
  /** Content locale (hi/en) — which story fields to show */
  locale: Locale;
  /** UI language including Maithili and Bhojpuri */
  language: Language;
  setLocale: (locale: Locale) => void;
  setLanguage: (language: Language) => void;
  t: TranslationTree;
  f: FeatureStrings;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

const HTML_LANG: Record<Language, string> = { hi: "hi", en: "en", mai: "mai", bho: "bho" };

function readCookieLanguage(): Language {
  if (typeof document === "undefined") return DEFAULT_LOCALE;
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${LOCALE_COOKIE}=`));
  const value = match?.split("=")[1];
  return LANGUAGES.some((l) => l.id === value) ? (value as Language) : DEFAULT_LOCALE;
}

function writeCookieLanguage(language: Language) {
  document.cookie = `${LOCALE_COOKIE}=${language};path=/;max-age=31536000;SameSite=Lax`;
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(DEFAULT_LOCALE);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLanguageState(readCookieLanguage());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = HTML_LANG[language];
  }, [language, ready]);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    writeCookieLanguage(next);
  }, []);

  const value = useMemo(
    () => ({
      locale: contentLocaleOf(language),
      language,
      setLocale: setLanguage,
      setLanguage,
      t: getMessages(language),
      f: getFeatureStrings(language),
    }),
    [language, setLanguage]
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used within LocaleProvider");
  }
  return ctx;
}
