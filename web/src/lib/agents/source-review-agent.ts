import { createHash } from "crypto";
import type { VerifiedSource, ScrapedIngest } from "@prisma/client";
import {
  isCorrespondentIngest,
  isHistoryHeritageRelevant,
  scoreNorthBiharRelevance,
} from "@/lib/agents/north-bihar";

export interface ReviewResult {
  score: number;
  decision: "AUTO_APPROVED" | "NEEDS_HUMAN" | "REJECTED";
  notes: string[];
}

const SPAM_PATTERNS = [
  /click here/i,
  /free money/i,
  /casino/i,
  /viagra/i,
];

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

/**
 * Source review agent — scores ingested content against trusted source registry.
 * Tier-1 govt sources with high domain match can auto-publish.
 */
export function reviewIngest(
  source: VerifiedSource,
  ingest: Pick<ScrapedIngest, "rawUrl" | "rawTitle" | "rawBody">
): ReviewResult {
  const notes: string[] = [];
  let score = 0;

  // Trust tier base score
  switch (source.trustLevel) {
    case "TIER_1_GOV":
      score += 0.45;
      notes.push("Tier-1 government source (+0.45)");
      break;
    case "TIER_2_INSTITUTE":
      score += 0.35;
      notes.push("Tier-2 institute source (+0.35)");
      break;
    case "TIER_3_COMMERCIAL":
      score += 0.2;
      notes.push("Tier-3 commercial source (+0.2)");
      break;
    default:
      notes.push("Unverified source tier (+0)");
  }

  // Domain allowlist
  try {
    const host = new URL(ingest.rawUrl).hostname.replace(/^www\./, "");
    const allowed =
      source.domainAllowlist.length === 0 ||
      source.domainAllowlist.some(
        (d) => host === d || host.endsWith(`.${d}`)
      );
    if (allowed) {
      score += 0.25;
      notes.push(`Domain ${host} matches allowlist (+0.25)`);
    } else {
      score -= 0.3;
      notes.push(`Domain ${host} NOT on allowlist (-0.3)`);
    }
  } catch {
    score -= 0.2;
    notes.push("Invalid URL (-0.2)");
  }

  // Content quality
  if (ingest.rawTitle.length >= 20) {
    score += 0.1;
    notes.push("Title length OK (+0.1)");
  } else {
    notes.push("Title too short");
  }

  if (ingest.rawBody.length >= 100) {
    score += 0.15;
    notes.push("Body length OK (+0.15)");
  } else {
    score -= 0.1;
    notes.push("Body too short (-0.1)");
  }

  for (const pattern of SPAM_PATTERNS) {
    if (pattern.test(ingest.rawTitle) || pattern.test(ingest.rawBody)) {
      score -= 0.4;
      notes.push(`Spam pattern detected (-0.4)`);
      break;
    }
  }

  // Source type bonus for official notices
  if (
    source.type === "GOVERNMENT" ||
    source.type === "CONTRACT_NOTICE"
  ) {
    score += 0.05;
  }

  const text = `${ingest.rawTitle} ${ingest.rawBody}`;
  const isHistorySource = source.targetSection === "HISTORY";

  // North Bihar / heritage relevance
  if (isHistorySource && isHistoryHeritageRelevant(text)) {
    score += 0.3;
    notes.push("History heritage relevance (+0.3)");
  }

  const relevance = scoreNorthBiharRelevance(text);
  if (relevance.score >= 0.35) {
    score += 0.2;
    notes.push(
      `North Bihar relevance ${relevance.score.toFixed(2)} (+0.2): ${relevance.matches.slice(0, 4).join(", ")}`
    );
  } else if (relevance.score >= 0.15) {
    score += 0.08;
    notes.push(`Weak North Bihar signal (+0.08)`);
  } else if (source.trustLevel !== "TIER_1_GOV" && !isHistorySource) {
    score -= 0.25;
    notes.push(`Low North Bihar relevance (-0.25)`);
  }

  // Correspondent field reports — always human sign-off
  if (isCorrespondentIngest(ingest.rawUrl, source.name)) {
    notes.push("Correspondent field report — requires editor sign-off");
    score = Math.max(score, 0.5);
  }

  score = Math.max(0, Math.min(1, score));

  let decision: ReviewResult["decision"];
  if (isCorrespondentIngest(ingest.rawUrl, source.name)) {
    decision = score >= 0.45 ? "NEEDS_HUMAN" : "REJECTED";
  } else if (score >= 0.75 && source.trustLevel === "TIER_1_GOV") {
    decision = "AUTO_APPROVED";
  } else if (
    isHistorySource &&
    isHistoryHeritageRelevant(text) &&
    score >= 0.48
  ) {
    decision = "AUTO_APPROVED";
    notes.push("History heritage source auto-approved");
  } else if (score >= 0.55) {
    decision = "NEEDS_HUMAN";
  } else {
    decision = "REJECTED";
  }

  notes.push(`Final score: ${score.toFixed(2)} → ${decision}`);

  return { score, decision, notes };
}
