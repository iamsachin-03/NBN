import { createHash } from "crypto";
import type { VerifiedSource, ScrapedIngest, VerificationLevel } from "@prisma/client";
import {
  isCorrespondentIngest,
  isHistoryHeritageRelevant,
  scoreNorthBiharRelevance,
  UNKNOWN_DISTRICT,
} from "@/lib/agents/north-bihar";
import { lookupPublisher } from "@/lib/newsroom/publishers";
import { detectSensitive, needsEditorEvenIfOfficial, TOPIC_LABEL, type SensitiveTopic } from "@/lib/newsroom/sensitivity";
import { hasSubstantiveBody } from "@/lib/newsroom/text";

export type ReviewFactor = { label: string; delta: number };

export interface ReviewResult {
  score: number;
  decision: "AUTO_APPROVED" | "NEEDS_HUMAN" | "HELD" | "REJECTED";
  /** Label the story publishes with if it is auto-approved */
  verification: VerificationLevel;
  factors: ReviewFactor[];
  notes: string[];
  /** Why a person must look, or why it is held */
  holdReason: string | null;
  priority: number;
  sensitive: SensitiveTopic[];
}

/** What the pipeline knows about an ingest beyond its own text. */
export type StoryContext = {
  publisher?: string | null;
  /** Distinct other outlets that reported the same event */
  corroborators?: number;
  hasFullText?: boolean;
  district?: string | null;
};

const SPAM_PATTERNS = [/click here/i, /free money/i, /casino/i, /viagra/i];

const AUTO_CORROBORATED = 0.7;
const AUTO_SINGLE = 0.75;
const AUTO_SINGLE_RELIABILITY = 0.75;
const AUTO_OFFICIAL = 0.75;
const QUEUE_FLOOR = 0.5;

export function hashContent(url: string, title: string, body: string): string {
  return createHash("sha256").update(`${url}|${title}|${body}`).digest("hex");
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\u0900-\u097F]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

function trustFactor(source: VerifiedSource): ReviewFactor {
  switch (source.trustLevel) {
    case "TIER_1_GOV":
      return { label: "Tier-1 government source", delta: 0.45 };
    case "TIER_2_INSTITUTE":
      return { label: "Tier-2 institute source", delta: 0.35 };
    case "TIER_3_COMMERCIAL":
      return { label: "Tier-3 commercial source", delta: 0.2 };
    case "UNVERIFIED":
      return { label: "Unverified source tier", delta: 0 };
    default: {
      const unhandled: never = source.trustLevel;
      return unhandled;
    }
  }
}

function domainFactor(source: VerifiedSource, rawUrl: string): ReviewFactor {
  try {
    const host = new URL(rawUrl).hostname.replace(/^www\./, "");
    const allowed =
      source.domainAllowlist.length === 0 || source.domainAllowlist.some((d) => host === d || host.endsWith(`.${d}`));
    return allowed
      ? { label: `Domain ${host} matches allowlist`, delta: 0.1 }
      : { label: `Domain ${host} NOT on allowlist`, delta: -0.3 };
  } catch {
    return { label: "Invalid URL", delta: -0.2 };
  }
}

/**
 * Confidence model: scores an ingest from its source, outlet, corroboration and content, then routes it.
 * Sensitive topics and correspondent reports always reach a person; headline-only items are never
 * published alone. See docs/automation-newsroom.md §4.2.
 */
export function reviewIngest(
  source: VerifiedSource,
  ingest: Pick<ScrapedIngest, "rawUrl" | "rawTitle" | "rawBody">,
  context: StoryContext = {}
): ReviewResult {
  const factors: ReviewFactor[] = [];
  const add = (label: string, delta: number) => factors.push({ label, delta });
  const text = `${ingest.rawTitle} ${ingest.rawBody}`;
  const isGov = source.trustLevel === "TIER_1_GOV";
  const isHistorySource = source.targetSection === "HISTORY";
  const fromCorrespondent = isCorrespondentIngest(ingest.rawUrl, source.name);
  const fullText = context.hasFullText ?? hasSubstantiveBody(ingest.rawTitle, ingest.rawBody);
  const publisher = lookupPublisher(context.publisher);
  const corroborators = context.corroborators ?? 0;

  factors.push(trustFactor(source), domainFactor(source, ingest.rawUrl));
  if (source.type === "GOVERNMENT" || source.type === "CONTRACT_NOTICE") add("Official notice", 0.05);

  if (publisher.blocked) add(`${publisher.name} is not a news publisher`, -1);
  else if (publisher.known) {
    add(`Publisher ${publisher.name} (reliability ${publisher.reliability.toFixed(2)})`, (publisher.reliability - 0.4) * 0.5);
  }
  if (corroborators > 0) add(`Also reported by ${corroborators} other outlet${corroborators > 1 ? "s" : ""}`, Math.min(0.2, corroborators * 0.1));

  if (ingest.rawTitle.length >= 20) add("Title length OK", 0.05);
  if (fullText) add("Full text available", 0.1);
  else if (ingest.rawBody.length < 100) add("Body too short", -0.1);

  if (context.district && context.district !== UNKNOWN_DISTRICT) add(`District identified: ${context.district}`, 0.1);

  if (isHistorySource && isHistoryHeritageRelevant(text)) add("History heritage relevance", 0.3);
  const relevance = scoreNorthBiharRelevance(text);
  if (relevance.score >= 0.35) add(`North Bihar relevance ${relevance.score.toFixed(2)}: ${relevance.matches.slice(0, 4).join(", ")}`, 0.15);
  else if (relevance.score >= 0.15) add("Weak North Bihar signal", 0.05);
  else if (!isGov && !isHistorySource && !context.district) add("Low North Bihar relevance", -0.25);

  const spam = SPAM_PATTERNS.some((p) => p.test(ingest.rawTitle) || p.test(ingest.rawBody));
  if (spam) add("Spam pattern detected", -0.4);

  let score = Math.max(0, Math.min(1, factors.reduce((sum, f) => sum + f.delta, 0)));
  if (fromCorrespondent) score = Math.max(score, 0.5);

  const sensitive = detectSensitive(text);
  const verification: VerificationLevel = isGov ? "OFFICIAL_SOURCE" : corroborators > 0 ? "CORROBORATED" : "SINGLE_SOURCE";
  let priority = (isGov ? 30 : 0) + corroborators * 10 + (sensitive.length ? 20 : 0) + (context.district ? 5 : 0);

  let decision: ReviewResult["decision"];
  let holdReason: string | null = null;
  if (spam || publisher.blocked) {
    decision = "REJECTED";
  } else if (fromCorrespondent) {
    decision = score >= 0.45 ? "NEEDS_HUMAN" : "REJECTED";
    holdReason = "Correspondent report — always edited";
    priority += 15;
  } else if (isGov && needsEditorEvenIfOfficial(sensitive)) {
    decision = score >= 0.55 ? "NEEDS_HUMAN" : "REJECTED";
    holdReason = `Official release on ${sensitive.map((t) => TOPIC_LABEL[t]).join(", ")} — check no victim is identifiable`;
  } else if (isGov) {
    decision = score >= AUTO_OFFICIAL ? "AUTO_APPROVED" : score >= 0.55 ? "NEEDS_HUMAN" : "REJECTED";
    if (decision === "NEEDS_HUMAN") holdReason = `Official source but confidence ${score.toFixed(2)}`;
  } else if (isHistorySource && isHistoryHeritageRelevant(text) && relevance.score >= 0.08 && score >= 0.48 && sensitive.length === 0) {
    decision = "AUTO_APPROVED";
  } else if (!fullText) {
    decision = "HELD";
    holdReason = "Headline only — kept to corroborate full-text reports";
  } else if (sensitive.length > 0) {
    decision = score >= QUEUE_FLOOR ? "NEEDS_HUMAN" : "REJECTED";
    holdReason = `Sensitive: ${sensitive.map((t) => TOPIC_LABEL[t]).join(", ")}`;
  } else if (corroborators > 0 && score >= AUTO_CORROBORATED) {
    decision = "AUTO_APPROVED";
  } else if (publisher.reliability >= AUTO_SINGLE_RELIABILITY && score >= AUTO_SINGLE) {
    decision = "AUTO_APPROVED";
  } else if (score >= QUEUE_FLOOR) {
    decision = "NEEDS_HUMAN";
    holdReason =
      publisher.reliability < AUTO_SINGLE_RELIABILITY
        ? `Single report from ${publisher.name || "an unknown outlet"}`
        : `Confidence ${score.toFixed(2)} below auto-publish`;
  } else {
    decision = "REJECTED";
  }

  const notes = [
    ...factors.map((f) => `${f.label} (${f.delta >= 0 ? "+" : ""}${f.delta.toFixed(2)})`),
    ...(holdReason ? [holdReason] : []),
    `Final score: ${score.toFixed(2)} → ${decision}`,
  ];

  return { score, decision, verification, factors, notes, holdReason, priority, sensitive };
}
