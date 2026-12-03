import type { DeepPartial, Language, Locale, TranslationTree } from "./types";
import { en } from "./locales/en";
import { hi } from "./locales/hi";
import { mai } from "./locales/mai";
import { bho } from "./locales/bho";

function deepMerge<T>(base: T, patch: DeepPartial<T>): T {
  const out = { ...base } as Record<string, unknown>;
  for (const [key, value] of Object.entries(patch as Record<string, unknown>)) {
    const current = out[key];
    out[key] =
      value && typeof value === "object" && !Array.isArray(value) && current && typeof current === "object"
        ? deepMerge(current, value as DeepPartial<typeof current>)
        : value;
  }
  return out as T;
}

const messages: Record<Language, TranslationTree> = {
  en,
  hi,
  mai: deepMerge(hi, mai),
  bho: deepMerge(hi, bho),
};

export function getMessages(language: Language): TranslationTree {
  return messages[language] ?? messages.hi;
}

export function translateCategory(locale: Locale, category: string): string {
  const tree = getMessages(locale);
  return tree.categories[category] ?? category;
}
