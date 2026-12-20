import type { VerificationLevel } from "@prisma/client";
import { prisma } from "@/lib/db/prisma";

/** Stories one reviewer can clear in a shift (~15 s each); the desk warns when the queue outgrows the team. */
export const REVIEWER_CAPACITY = 40;
/** A claim stops other reviewers from deciding the same story; it lapses so an abandoned tab can't block the queue. */
export const CLAIM_MINUTES = 10;
export const EXPIRING_SOON_HOURS = 3;

export const REJECT_REASONS = {
  NOT_NORTH_BIHAR: "Not North Bihar",
  UNVERIFIED_CLAIM: "Claim not verifiable",
  SENSITIVE: "Too sensitive to run (victim, minor, communal)",
  DUPLICATE: "Duplicate of a published story",
  NOT_NEWS: "Opinion, promotion or not news",
  LOW_QUALITY: "Too thin or garbled",
} as const;

export type RejectReason = keyof typeof REJECT_REASONS;

export function isRejectReason(value: unknown): value is RejectReason {
  return typeof value === "string" && Object.hasOwn(REJECT_REASONS, value);
}

export type ReviewFactor = { label: string; delta: number };

export function parseFactors(value: unknown): ReviewFactor[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (f): f is ReviewFactor => typeof f === "object" && f !== null && typeof f.label === "string" && typeof f.delta === "number",
  );
}

export function claimCutoff(now = new Date()): Date {
  return new Date(now.getTime() - CLAIM_MINUTES * 60_000);
}

/** Someone other than `userId` holds a live claim. */
export function isClaimedByOther(
  claim: { claimedById: string | null; claimedAt: Date | null },
  userId: string,
  now = new Date(),
): boolean {
  return claim.claimedById != null && claim.claimedById !== userId && claim.claimedAt != null && claim.claimedAt > claimCutoff(now);
}

/** Atomically take (or refresh) the claim on a story; false when another reviewer holds it. */
export async function claimReview(ingestId: string, userId: string, now = new Date()): Promise<boolean> {
  const { count } = await prisma.contentReview.updateMany({
    where: {
      ingestId,
      decision: "NEEDS_HUMAN",
      OR: [{ claimedById: null }, { claimedById: userId }, { claimedAt: null }, { claimedAt: { lte: claimCutoff(now) } }],
    },
    data: { claimedById: userId, claimedAt: now },
  });
  return count > 0;
}

export async function releaseReview(ingestId: string, userId: string): Promise<void> {
  await prisma.contentReview.updateMany({
    where: { ingestId, claimedById: userId },
    data: { claimedById: null, claimedAt: null },
  });
}

export type DecisionOutcome = "ok" | "missing" | "decided" | "locked";

type Decision = {
  ingestId: string;
  userId: string;
  decision: "MANUAL_APPROVED" | "REJECTED";
  rejectReason?: RejectReason;
  district?: string;
};

class DecisionConflict extends Error {
  constructor(readonly outcome: DecisionOutcome) {
    super(outcome);
  }
}

/**
 * Both writes are conditional, so of two editors deciding at once exactly one wins: the row lock makes the
 * second transaction re-check the status and claim after the first commits.
 */
export async function recordDecision({ ingestId, userId, decision, rejectReason, district }: Decision): Promise<DecisionOutcome> {
  const now = new Date();
  const fromStatuses: ("PENDING_REVIEW" | "HELD")[] = decision === "REJECTED" ? ["PENDING_REVIEW", "HELD"] : ["PENDING_REVIEW"];
  try {
    await prisma.$transaction(async (tx) => {
      const moved = await tx.scrapedIngest.updateMany({
        where: { id: ingestId, status: { in: fromStatuses } },
        data: { status: decision === "MANUAL_APPROVED" ? "APPROVED" : "REJECTED", ...(district ? { district } : {}) },
      });
      if (moved.count === 0) {
        const exists = await tx.scrapedIngest.count({ where: { id: ingestId } });
        throw new DecisionConflict(exists ? "decided" : "missing");
      }
      const reviewed = await tx.contentReview.updateMany({
        where: {
          ingestId,
          OR: [{ claimedById: null }, { claimedById: userId }, { claimedAt: null }, { claimedAt: { lte: claimCutoff(now) } }],
        },
        data: {
          decision,
          reviewerId: userId,
          reviewedAt: now,
          rejectReason: rejectReason ? REJECT_REASONS[rejectReason] : null,
          claimedById: null,
          claimedAt: null,
        },
      });
      if (reviewed.count === 0) {
        const exists = await tx.contentReview.count({ where: { ingestId } });
        throw new DecisionConflict(exists ? "locked" : "missing");
      }
      if (district) await tx.correspondentDraft.updateMany({ where: { ingestId }, data: { district } });
    });
    return "ok";
  } catch (error) {
    if (error instanceof DecisionConflict) return error.outcome;
    throw error;
  }
}

export type DeskSummary = {
  queued: number;
  held: number;
  oldestAt: string | null;
  expiringSoon: number;
  reviewers: number;
  capacity: number;
  publishedToday: Record<VerificationLevel, number>;
  decidedToday: { approved: number; rejected: number; expired: number };
};

export async function deskSummary(now = new Date()): Promise<DeskSummary> {
  const dayStart = new Date(now.getTime() - 24 * 3_600_000);
  const [queued, held, oldest, expiringSoon, reviewers, published, approved, rejected, expired] = await Promise.all([
    prisma.scrapedIngest.count({ where: { status: "PENDING_REVIEW" } }),
    prisma.scrapedIngest.count({ where: { status: "HELD" } }),
    prisma.scrapedIngest.findFirst({ where: { status: "PENDING_REVIEW" }, orderBy: { scrapedAt: "asc" }, select: { scrapedAt: true } }),
    prisma.contentReview.count({
      where: {
        decision: "NEEDS_HUMAN",
        ingest: { status: "PENDING_REVIEW" },
        expiresAt: { lte: new Date(now.getTime() + EXPIRING_SOON_HOURS * 3_600_000) },
      },
    }),
    prisma.user.count({ where: { role: { in: ["EDITOR", "ADMIN"] } } }),
    prisma.article.groupBy({ by: ["verification"], where: { published: true, publishedAt: { gte: dayStart } }, _count: true }),
    prisma.contentReview.count({ where: { decision: "MANUAL_APPROVED", reviewedAt: { gte: dayStart } } }),
    prisma.contentReview.count({ where: { decision: "REJECTED", reviewerId: { not: null }, reviewedAt: { gte: dayStart } } }),
    prisma.scrapedIngest.count({ where: { status: "EXPIRED", review: { reviewedAt: { gte: dayStart } } } }),
  ]);

  const publishedToday: Record<VerificationLevel, number> = {
    OFFICIAL_SOURCE: 0,
    EDITOR_VERIFIED: 0,
    CORROBORATED: 0,
    SINGLE_SOURCE: 0,
  };
  for (const row of published) publishedToday[row.verification] = row._count;

  return {
    queued,
    held,
    oldestAt: oldest?.scrapedAt.toISOString() ?? null,
    expiringSoon,
    reviewers,
    capacity: Math.max(reviewers, 1) * REVIEWER_CAPACITY,
    publishedToday,
    decidedToday: { approved, rejected, expired },
  };
}
