import type { Prisma } from "@prisma/client";
import { DISTRICT_INFO } from "@/lib/geo";

export const MIN_QUERY_LENGTH = 2;
const MAX_QUERY_LENGTH = 80;
const MAX_TOKENS = 5;

/** NFC so Devanagari typed with different IMEs compares equal; case-folded for Latin. */
export function normalizeText(text: string): string {
  return text.normalize("NFC").toLowerCase();
}

/** Whitespace-separated terms, each at least one letter or digit; every term must match. */
export function searchTokens(raw: string): string[] {
  const cleaned = normalizeText(raw.slice(0, MAX_QUERY_LENGTH)).replace(/[^\p{L}\p{M}\p{N}\s-]+/gu, " ");
  const tokens = cleaned.split(/\s+/).filter((t) => /[\p{L}\p{N}]/u.test(t));
  return [...new Set(tokens)].slice(0, MAX_TOKENS);
}

export function isSearchable(raw: string): boolean {
  return raw.trim().length >= MIN_QUERY_LENGTH && searchTokens(raw).length > 0;
}

/** Single-word news topics readers type in either script; most ingested stories are English-only. */
const TOPIC_SPELLINGS: string[][] = [
  ["flood", "floods", "बाढ़"],
  ["rain", "rainfall", "बारिश", "वर्षा"],
  ["weather", "मौसम"],
  ["river", "नदी"],
  ["makhana", "मखाना"],
  ["litchi", "लीची"],
  ["farmer", "farmers", "किसान"],
  ["job", "jobs", "नौकरी", "रोजगार", "रोज़गार"],
  ["school", "स्कूल", "विद्यालय"],
  ["exam", "परीक्षा"],
  ["hospital", "अस्पताल"],
  ["health", "स्वास्थ्य"],
  ["road", "सड़क"],
  ["bridge", "पुल"],
  ["train", "railway", "ट्रेन", "रेल"],
  ["police", "पुलिस"],
  ["election", "चुनाव"],
  ["festival", "त्योहार", "पर्व"],
  ["chhath", "छठ"],
  ["painting", "चित्रकला", "पेंटिंग"],
  ["sikki", "सिक्की"],
  ["certificate", "प्रमाणपत्र"],
  ["electricity", "बिजली"],
  ["water", "पानी", "जल"],
].map((group) => group.map(normalizeText));

const SPELLING_GROUPS: string[][] = [
  ...DISTRICT_INFO.map((d) => [...new Set([d.name, d.nameHi, d.hq, ...d.aliases].map(normalizeText))]),
  ...TOPIC_SPELLINGS,
];

/** A district or topic typed in either script also finds its other spellings ("दरभंगा" ↔ "Darbhanga", "बाढ़" ↔ "flood"). */
export function tokenAlternatives(token: string): string[] {
  const alternatives = SPELLING_GROUPS.filter((group) => group.includes(token)).flat();
  return [...new Set([token, ...alternatives])];
}

export function matchesAllTokens(tokens: string[], fields: (string | undefined | null)[]): boolean {
  const haystack = normalizeText(fields.filter(Boolean).join(" "));
  return tokens.every((t) => tokenAlternatives(t).some((alt) => haystack.includes(alt)));
}

/** Prisma filter: every token (or one of its alternative spellings) appears in at least one field. */
export function everyTokenIn<W>(tokens: string[], fieldsFor: (term: string) => W[]): { AND: { OR: W[] }[] } {
  return { AND: tokens.map((t) => ({ OR: tokenAlternatives(t).flatMap(fieldsFor) })) };
}

/** Every token must appear in at least one of the English or Hindi story fields. */
export function articleSearchWhere(tokens: string[]): Prisma.ArticleWhereInput {
  return everyTokenIn<Prisma.ArticleWhereInput>(tokens, (t) => {
    const contains = { contains: t, mode: "insensitive" as const };
    return [
      { title: contains },
      { titleHindi: contains },
      { excerpt: contains },
      { excerptHindi: contains },
      { body: contains },
      { district: contains },
    ];
  });
}
