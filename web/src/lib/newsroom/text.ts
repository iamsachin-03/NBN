/** Text helpers for clustering and extractive drafting. Hindi-aware, no external services. */
import { lookupPublisher } from "@/lib/newsroom/publishers";

const HINDI_STOPWORDS = new Set([
  "में", "की", "का", "के", "को", "से", "ने", "पर", "और", "है", "हैं", "था", "थी", "थे", "एवं", "तथा", "भी", "लिए",
  "यह", "वह", "ये", "वे", "एक", "किया", "किये", "किए", "गया", "गई", "गए", "हुआ", "हुई", "हुए", "होगा", "होगी", "हो",
  "कर", "करने", "करें", "रहा", "रही", "रहे", "जा", "जाएगा", "बाद", "साथ", "तक", "अब", "नहीं", "कहा", "दिया", "लेकर",
  "बीच", "द्वारा", "वाले", "वाली", "इस", "उस", "जिले", "जिला",
]);

const ENGLISH_STOPWORDS = new Set([
  "the", "a", "an", "of", "in", "on", "at", "to", "for", "and", "or", "is", "are", "was", "were", "be", "by", "with",
  "from", "as", "after", "over", "into", "its", "it", "this", "that", "will", "has", "have", "news", "latest", "today",
]);

const TRACKING_PARAMS = /^(utm_|fbclid|gclid|oc$|ref$|ref_src$|amp$)/i;

/** Folds Devanagari spelling variants (nukta, chandrabindu, ष/श) so "षिलान्यास" and "शिलान्यास" match. */
export function foldDevanagari(text: string): string {
  return text
    .normalize("NFC")
    .replace(/\u093C/g, "")
    .replace(/\u0901/g, "\u0902")
    .replace(/ष/g, "श");
}

export function titleTokens(title: string): string[] {
  const words = foldDevanagari(title.toLowerCase())
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ")
    .split(" ")
    .filter((w) => w.length > 1 && !HINDI_STOPWORDS.has(w) && !ENGLISH_STOPWORDS.has(w));
  return [...new Set(words)].sort();
}

/** Stored on each ingest so later items can be compared without re-tokenising. A known outlet's name never counts. */
export function titleKeyOf(title: string): string {
  const suffix = title.match(/\s+[-–|]\s+([^-–|]{2,40})$/);
  const core = suffix && lookupPublisher(suffix[1]).known ? title.slice(0, suffix.index) : title;
  return titleTokens(core).join(" ");
}

export function jaccard(a: string[], b: string[]): number {
  if (a.length === 0 || b.length === 0) return 0;
  const setB = new Set(b);
  const shared = a.filter((t) => setB.has(t)).length;
  return shared / (a.length + b.length - shared);
}

/**
 * Same event when titles mostly overlap, or — for outlets that word headlines differently — when they
 * share at least four meaningful words and 40% of their vocabulary. `strict` keeps only near-identical
 * titles, for merging stories that are already public.
 */
export function isSameStory(keyA: string, keyB: string, strict = false): boolean {
  const a = keyA.split(" ").filter(Boolean);
  const b = keyB.split(" ").filter(Boolean);
  const j = jaccard(a, b);
  if (strict) return j >= 0.7;
  if (j >= 0.5) return true;
  const setB = new Set(b);
  const shared = a.filter((t) => setB.has(t)).length;
  return shared >= 4 && j >= 0.4;
}

/** Google News titles end in " - Publisher". */
export function stripPublisherSuffix(title: string, publisher: string | null): string {
  const trimmed = title.trim();
  if (!publisher) return trimmed;
  const suffix = ` - ${publisher}`;
  return trimmed.endsWith(suffix) ? trimmed.slice(0, -suffix.length).trim() : trimmed;
}

export function canonicalUrl(url: string): string {
  try {
    const u = new URL(url);
    u.hash = "";
    for (const key of [...u.searchParams.keys()]) {
      if (TRACKING_PARAMS.test(key)) u.searchParams.delete(key);
    }
    u.hostname = u.hostname.replace(/^www\./, "").toLowerCase();
    return u.toString().replace(/\/$/, "");
  } catch {
    return url.trim();
  }
}

const MIN_SENTENCE = 25;

/**
 * Splits on Hindi danda and Latin sentence ends. A short opening piece is a dateline ("दरभंगा.") and is
 * dropped; later short pieces are abbreviations ("डॉ.") and are joined to the following sentence.
 */
/** Some feeds open the body with an English SEO keyword list, e.g. "NEET JEE preparation : खगड़िया: ...". */
const KEYWORD_PREFIX = /^[A-Za-z0-9][A-Za-z0-9 ,&'’-]{2,100}\s:\s*(?=[\u0900-\u097F])/u;

export function splitSentences(text: string): string[] {
  const pieces = text
    .replace(/\s+/g, " ")
    .trim()
    .replace(KEYWORD_PREFIX, "")
    .split(/(?<=[।?!.])\s+/u)
    .map((s) => s.trim())
    .filter(Boolean);
  const sentences: string[] = [];
  let carry = "";
  pieces.forEach((piece, i) => {
    const joined = carry ? `${carry} ${piece}` : piece;
    if (joined.length < MIN_SENTENCE) {
      carry = i === 0 ? "" : joined;
      return;
    }
    sentences.push(joined);
    carry = "";
  });
  return sentences;
}

export function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

/** Text is "full" when it says more than its own headline. */
export function hasSubstantiveBody(title: string, body: string): boolean {
  if (body.length < 200) return false;
  const titleSet = new Set(titleTokens(title));
  const bodyTokens = titleTokens(body);
  return bodyTokens.filter((t) => !titleSet.has(t)).length >= 15;
}
