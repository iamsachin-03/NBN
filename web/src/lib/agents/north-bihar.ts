/**
 * North Bihar relevance — used by Fetch, Review, and Correspondent agents.
 */

import { CORRESPONDENT_NETWORK, SITE_DOMAIN } from "@/lib/brand";

export const CORRESPONDENT_SOURCE_NAME = CORRESPONDENT_NETWORK;

import { NORTH_BIHAR_DISTRICTS as REGION_DISTRICTS, PATNA_DISTRICT } from "@/lib/regions";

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
];

export function scoreNorthBiharRelevance(text: string): {
  score: number;
  matches: string[];
} {
  const lower = text.toLowerCase();
  const matches: string[] = [];

  for (const d of NORTH_BIHAR_DISTRICTS) {
    if (lower.includes(d.toLowerCase())) {
      matches.push(d);
    }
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
  if (lower.includes("bihar")) score += 0.1;

  return { score: Math.min(1, score), matches: [...new Set(matches)] };
}

export function isNorthBiharRelevant(
  text: string,
  minScore = 0.15
): boolean {
  return scoreNorthBiharRelevance(text).score >= minScore;
}

export function inferDistrict(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes("patna")) return PATNA_DISTRICT;
  for (const d of NORTH_BIHAR_DISTRICTS) {
    if (lower.includes(d.toLowerCase())) return d;
  }
  return "Muzaffarpur";
}

export function inferCategory(text: string, sourceType?: string): string {
  const lower = text.toLowerCase();
  if (/flood|embankment|road|bridge|highway|infrastructure|wrd/i.test(lower)) {
    return "Infrastructure";
  }
  if (/health|hospital|medical|aiims|opd/i.test(lower)) return "Health";
  if (/education|school|college|university|bpsc|teacher|lnmu/i.test(lower)) {
    return "Education";
  }
  if (/agriculture|farmer|makhana|litchi|crop|msp|fpo/i.test(lower)) {
    return "Agriculture";
  }
  if (
    /business|startup|industry|trade|market|commerce|economy|msme|invest|export/i.test(
      lower
    )
  ) {
    return "Business";
  }
  if (/crime|arrest|police/i.test(lower)) return "Crime";
  if (
    /history|heritage|ancient|vidyapati|archaeolog|dynasty|colonial|monument|fort|raj\b|excavat/i.test(
      lower
    )
  ) {
    return "History";
  }
  if (/art|madhubani|culture|festival|maithili/i.test(lower)) return "Culture";
  if (/election|poll|mla|mp|cabinet|govt|government/i.test(lower)) {
    return "Politics";
  }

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
