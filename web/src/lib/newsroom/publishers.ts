/**
 * Publisher registry. Google News names the outlet behind every headline; this decides how much that outlet's
 * reporting counts. Reliability is a prior for established mastheads, not a judgement of any single story.
 */

export type PublisherInfo = { name: string; reliability: number; blocked: boolean; known: boolean };

type Entry = { name: string; match: string[]; reliability: number };

const KNOWN: Entry[] = [
  { name: "Prabhat Khabar", match: ["prabhat khabar", "prabhatkhabar"], reliability: 0.8 },
  { name: "Dainik Jagran", match: ["jagran"], reliability: 0.8 },
  { name: "Hindustan Times", match: ["hindustan times", "hindustantimes"], reliability: 0.8 },
  { name: "Hindustan", match: ["live hindustan", "livehindustan", "hindustan"], reliability: 0.8 },
  { name: "Dainik Bhaskar", match: ["bhaskar"], reliability: 0.75 },
  { name: "Amar Ujala", match: ["amar ujala", "amarujala"], reliability: 0.75 },
  { name: "ETV Bharat", match: ["etv bharat", "etvbharat"], reliability: 0.75 },
  { name: "The Hindu", match: ["the hindu", "thehindu"], reliability: 0.85 },
  { name: "The Indian Express", match: ["indian express", "indianexpress", "new indian express"], reliability: 0.85 },
  { name: "Times of India", match: ["times of india", "timesofindia", "indiatimes"], reliability: 0.75 },
  { name: "NDTV", match: ["ndtv"], reliability: 0.8 },
  { name: "Navbharat Times", match: ["navbharat"], reliability: 0.7 },
  { name: "ABP News", match: ["abp"], reliability: 0.7 },
  { name: "Aaj Tak", match: ["aaj tak", "aajtak"], reliability: 0.7 },
  { name: "News18", match: ["news18"], reliability: 0.7 },
  { name: "Zee News", match: ["zee news", "zeenews"], reliability: 0.65 },
  { name: "Down To Earth", match: ["down to earth", "downtoearth"], reliability: 0.85 },
  { name: "Mongabay", match: ["mongabay"], reliability: 0.85 },
  { name: "Frontline", match: ["frontline"], reliability: 0.85 },
  { name: "Press Trust of India", match: ["press trust of india", "pti"], reliability: 0.85 },
  { name: "PIB", match: ["press information bureau", "pib.gov.in"], reliability: 0.9 },
  { name: "DD News", match: ["dd news", "ddnews"], reliability: 0.8 },
];

/** Social posts, marketplaces and SEO pages are not reporting. */
const BLOCKED = [
  "instagram", "facebook", "youtube", "twitter", "threads", "sharechat", "linkedin", "quora", "reddit",
  "tractor", "cardekho", "carwale", "bikedekho", "99acres", "magicbricks", "justdial", "indiamart", "flipkart", "amazon",
];

const UNKNOWN_RELIABILITY = 0.4;

function mentions(haystack: string, needle: string): boolean {
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-z])${escaped}([^a-z]|$)`).test(haystack);
}

export function lookupPublisher(name: string | null | undefined): PublisherInfo {
  const lower = (name ?? "").toLowerCase().trim();
  if (!lower) return { name: "", reliability: UNKNOWN_RELIABILITY, blocked: false, known: false };
  if (BLOCKED.some((b) => mentions(lower, b))) return { name: name!.trim(), reliability: 0, blocked: true, known: false };
  const known = KNOWN.find((k) => k.match.some((m) => mentions(lower, m)));
  return known
    ? { name: known.name, reliability: known.reliability, blocked: false, known: true }
    : { name: name!.trim(), reliability: UNKNOWN_RELIABILITY, blocked: false, known: false };
}

/** Distinct outlets, so two Jagran editions don't count as corroboration. */
export function distinctPublishers(names: (string | null | undefined)[]): string[] {
  return [...new Set(names.map((n) => lookupPublisher(n).name).filter(Boolean))];
}
