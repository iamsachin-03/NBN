/**
 * North Bihar relevance — used by Fetch, Review, and Correspondent agents.
 */

import { CORRESPONDENT_NETWORK, SITE_DOMAIN } from "@/lib/brand";
import { DISTRICT_INFO } from "@/lib/geo";
import { NORTH_BIHAR_DISTRICTS as REGION_DISTRICTS, PATNA_DISTRICT } from "@/lib/regions";

export const CORRESPONDENT_SOURCE_NAME = CORRESPONDENT_NETWORK;

export const NORTH_BIHAR_DISTRICTS = REGION_DISTRICTS;

export const NORTH_BIHAR_KEYWORDS = [
  "north bihar",
  "uttar bihar",
  "mithila",
  "seemanchal",
  "tirhut",
  "kosi",
  "makhana",
  "madhubani",
  "maithili",
  "muzaffarpur",
  "darbhanga",
  "sitamarhi",
  "supaul",
  "purnia",
  "saharsa",
  "katihar",
  "araria",
  "kishanganj",
  "madhepura",
  "madhubani",
  "samastipur",
  "sheohar",
  "begusarai",
  "khagaria",
  "patna",
  "business",
  "litchi",
  "thekua",
  "chhath",
  "उत्तर बिहार",
  "मिथिला",
  "सीमांचल",
  "मुज़फ्फरपुर",
  "मुजफ्फरपुर",
  "दरभंगा",
  "मधुबनी",
  "सीतामढ़ी",
  "सुपौल",
  "पूर्णिया",
  "मखाना",
  "champaran",
  "chhapra",
  "hajipur",
  "motihari",
  "bettiah",
  "naugachia",
  "sonepur",
  "चंपारण",
  "छपरा",
  "सिवान",
  "गोपालगंज",
  "वैशाली",
  "बेगूसराय",
];

const MIN_ALIAS_LENGTH = 5;

/** Name, Hindi name, HQ town and longer aliases per North Bihar district — e.g. "बेतिया" → West Champaran. */
const DISTRICT_NEEDLES: [string, string[]][] = NORTH_BIHAR_DISTRICTS.map((name) => {
  const info = DISTRICT_INFO.find((d) => d.name === name);
  const needles = [name, ...(info ? [info.nameHi, info.hq, ...info.aliases.filter((a) => a.length >= MIN_ALIAS_LENGTH)] : [])];
  return [name, [...new Set(needles.map((n) => n.toLowerCase()))]];
});

export function scoreNorthBiharRelevance(text: string): {
  score: number;
  matches: string[];
} {
  const lower = text.toLowerCase();
  const matches: string[] = [];

  for (const [district, needles] of DISTRICT_NEEDLES) {
    if (needles.some((n) => lower.includes(n))) matches.push(district);
  }

  for (const kw of NORTH_BIHAR_KEYWORDS) {
    if (lower.includes(kw.toLowerCase())) {
      matches.push(kw);
    }
  }

  let score = 0;
  if (matches.some((m) => NORTH_BIHAR_DISTRICTS.includes(m as typeof NORTH_BIHAR_DISTRICTS[number]))) {
    score += 0.35;
  }
  const keywordHits = matches.filter(
    (m) => !NORTH_BIHAR_DISTRICTS.includes(m as typeof NORTH_BIHAR_DISTRICTS[number])
  ).length;
  score += Math.min(0.35, keywordHits * 0.08);
  if (lower.includes("bihar") || lower.includes("बिहार")) score += 0.1;

  return { score: Math.min(1, score), matches: [...new Set(matches)] };
}

export function isNorthBiharRelevant(
  text: string,
  minScore = 0.15
): boolean {
  return scoreNorthBiharRelevance(text).score >= minScore;
}

export const UNKNOWN_DISTRICT = "North Bihar";

/**
 * Picks the district with the most name/alias/HQ hits. Stories that only
 * mention Patna map to Patna; nothing recognisable maps to UNKNOWN_DISTRICT
 * so editors can tag it instead of it landing silently on one district.
 */
export function inferDistrict(text: string): string {
  const lower = text.toLowerCase();
  let best: { name: string; hits: number } | null = null;
  for (const d of DISTRICT_INFO) {
    const needles = [d.name, d.nameHi, d.hq, ...d.aliases].map((n) => n.toLowerCase());
    const hits = needles.reduce((n, needle) => (lower.includes(needle) ? n + 1 : n), 0);
    if (hits > 0 && (!best || hits > best.hits)) best = { name: d.name, hits };
  }
  if (best) return best.name;
  if (lower.includes("patna") || lower.includes("पटना")) return PATNA_DISTRICT;
  return UNKNOWN_DISTRICT;
}

/**
 * Keyword rules in priority order. Leading `\b` stops matches inside other words ("department" is not art,
 * "camp" is not an MP); short terms are bounded on both sides. Bare "government" is deliberately absent —
 * every official release says it, and the source type decides those instead.
 */
const CATEGORY_RULES: [RegExp, string][] = [
  [/\b(?:flood|embankment|roads?\b|bridge|highway|infrastructure|wrd\b)/i, "Infrastructure"],
  [/\b(?:health|hospital|medical|aiims|opd\b)/i, "Health"],
  [/\b(?:education|school|college|universit|bpsc|teacher|lnmu)/i, "Education"],
  [/\b(?:agricultur|farmer|makhana|litchi|crops?\b|msp\b|fpos?\b)/i, "Agriculture"],
  [/\b(?:business|startup|industr|trade\b|traders?\b|markets?\b|commerce|economy|msme|invest|export)/i, "Business"],
  [/\b(?:crime|arrest|police)/i, "Crime"],
  [/\b(?:history|heritage|ancient|vidyapati|archaeolog|dynast|colonial|monument|forts?\b|raj\b|excavat)/i, "History"],
  [/\b(?:arts?\b|artist|artisan|madhubani|culture|cultural|festival|maithili)/i, "Culture"],
  [/\b(?:election|polls?\b|polling|mlas?\b|mps?\b|cabinet)/i, "Politics"],
];

export function inferCategory(text: string, sourceType?: string): string {
  const rule = CATEGORY_RULES.find(([pattern]) => pattern.test(text));
  if (rule) return rule[1];

  switch (sourceType) {
    case "GOVERNMENT":
      return "Development";
    case "INSTITUTE":
      return "Education";
    case "COURSE_PROVIDER":
      return "Education";
    case "CONTRACT_NOTICE":
      return "Politics";
    case "LICENSED_COMPANY":
      return "Agriculture";
    default:
      return "Development";
  }
}

/** History-targeted sources always publish under History category */
export function resolveArticleCategory(
  text: string,
  sourceType?: string,
  targetSection?: string
): string {
  if (targetSection === "HISTORY") return "History";
  return inferCategory(text, sourceType);
}

/** Broader relevance gate for heritage/history RSS pulls */
export function isHistoryHeritageRelevant(text: string): boolean {
  const lower = text.toLowerCase();
  if (
    /history|heritage|ancient|vidyapati|archaeolog|dynasty|colonial|monument|fort|mithila|maithili|janak|raj\b|tirhut|excavat|museum|manuscript|temple|koshi|champaran|swadeshi|zamindar|indigo|nalanda|simraon|darbhanga|madhubani|sitamarhi/i.test(
      lower
    )
  ) {
    return true;
  }
  return isNorthBiharRelevant(text, 0.08);
}

export function isCorrespondentIngest(rawUrl: string, sourceName?: string): boolean {
  return (
    (rawUrl.includes(`${SITE_DOMAIN}/correspondent`) ||
      (rawUrl.includes("localhost") && rawUrl.includes("/correspondent"))) ||
    sourceName === CORRESPONDENT_SOURCE_NAME
  );
}
