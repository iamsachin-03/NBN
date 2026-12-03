import { prisma } from "@/lib/db/prisma";
import { ensureSchedules } from "@/lib/automation/scheduler";

const DAY = 24 * 60 * 60 * 1000;

export async function getAutomationDashboard() {
  await ensureSchedules();
  const since = new Date(Date.now() - 7 * DAY);

  const [statusGroups, decisionGroups, oldestPending, runs, coverage, rawByDistrict, rules, schedules, draftsWaiting, correspondentsPending] =
    await Promise.all([
      prisma.scrapedIngest.groupBy({ by: ["status"], _count: { _all: true } }),
      prisma.contentReview.groupBy({ by: ["decision"], where: { createdAt: { gte: since } }, _count: { _all: true } }),
      prisma.scrapedIngest.findFirst({ where: { status: "PENDING_REVIEW" }, orderBy: { scrapedAt: "asc" }, select: { scrapedAt: true } }),
      prisma.agentRunLog.findMany({ orderBy: { startedAt: "desc" }, take: 40 }),
      prisma.article.groupBy({ by: ["district"], where: { publishedAt: { gte: since } }, _count: { _all: true } }),
      prisma.scrapedIngest.groupBy({ by: ["district"], where: { scrapedAt: { gte: since } }, _count: { _all: true } }),
      prisma.automationRule.findMany({ orderBy: [{ priority: "asc" }, { createdAt: "asc" }] }),
      prisma.agentSchedule.findMany({ orderBy: { id: "asc" } }),
      prisma.correspondentDraft.count({ where: { status: { in: ["SUBMITTED", "PROCESSING", "IN_REVIEW"] } } }),
      prisma.correspondentProfile.count({ where: { status: "PENDING" } }),
    ]);

  const byStatus = Object.fromEntries(statusGroups.map((g) => [g.status, g._count._all])) as Record<string, number>;
  const byDecision = Object.fromEntries(decisionGroups.map((g) => [g.decision, g._count._all])) as Record<string, number>;
  const decided = (byDecision.AUTO_APPROVED ?? 0) + (byDecision.MANUAL_APPROVED ?? 0) + (byDecision.REJECTED ?? 0) + (byDecision.NEEDS_HUMAN ?? 0);

  return {
    byStatus,
    byDecision,
    autoRate: decided ? (byDecision.AUTO_APPROVED ?? 0) / decided : null,
    queueAgeHours: oldestPending ? (Date.now() - oldestPending.scrapedAt.getTime()) / 3_600_000 : null,
    runs: runs.map((r) => ({
      id: r.id,
      agentType: r.agentType,
      status: r.status,
      trigger: r.trigger,
      summary: r.summary,
      error: r.error,
      durationMs: r.durationMs ?? (r.endedAt ? r.endedAt.getTime() - r.startedAt.getTime() : null),
      startedAt: r.startedAt.toISOString(),
    })),
    coverage: Object.fromEntries(coverage.map((c) => [c.district, c._count._all])) as Record<string, number>,
    ingestCoverage: Object.fromEntries(rawByDistrict.map((c) => [c.district ?? "Unclassified", c._count._all])) as Record<string, number>,
    rules: rules.map((r) => ({ ...r, lastHitAt: r.lastHitAt?.toISOString() ?? null, createdAt: r.createdAt.toISOString(), updatedAt: r.updatedAt.toISOString() })),
    schedules: schedules.map((s) => ({
      ...s,
      lastRunAt: s.lastRunAt?.toISOString() ?? null,
      nextRunAt: s.nextRunAt?.toISOString() ?? null,
      updatedAt: s.updatedAt.toISOString(),
    })),
    draftsWaiting,
    correspondentsPending,
  };
}

export type AutomationDashboard = Awaited<ReturnType<typeof getAutomationDashboard>>;
