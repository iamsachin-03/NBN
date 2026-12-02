import type { Locale, TranslationTree } from "./types";
import { en } from "./locales/en";
import { hi } from "./locales/hi";

const messages: Record<Locale, TranslationTree> = { en, hi };

export function getMessages(locale: Locale): TranslationTree {
  return messages[locale] ?? messages.hi;
}

export function translateCategory(locale: Locale, category: string): string {
  const tree = getMessages(locale);
  return tree.categories[category] ?? category;
}
