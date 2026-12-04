import { prisma } from "@/lib/db/prisma";
import { runFullPipeline, runHistoryPipeline } from "@/lib/agents/pipeline";
import { scrapeAllActiveSources } from "@/lib/agents/scraper-agent";
import { runCorrespondentAgent } from "@/lib/agents/correspondent-agent";
import { processReviewQueue, publishApprovedIngests } from "@/lib/agents/publish-agent";
import { sendDueDigests } from "@/lib/alerts/digest";

export type PipelineId =
  | "full_pipeline"
  | "fetch_agent"
  | "correspondent_agent"
  | "review_agent"
  | "publish_agent"
  | "history_pipeline"
  | "alerts_digest";

export const PIPELINES: Record<PipelineId, { label: string; defaultInterval: number; run: () => Promise<unknown> }> = {
  full_pipeline: { label: "Full pipeline (fetch → correspondent → review → publish)", defaultInterval: 180, run: runFullPipeline },
  fetch_agent: { label: "Fetch agent", defaultInterval: 60, run: scrapeAllActiveSources },
  correspondent_agent: { label: "Correspondent agent", defaultInterval: 15, run: runCorrespondentAgent },
  review_agent: { label: "Review agent", defaultInterval: 15, run: processReviewQueue },
  publish_agent: { label: "Publish agent", defaultInterval: 15, run: async () => ({ published: await publishApprovedIngests() }) },
  history_pipeline: { label: "History & heritage pipeline", defaultInterval: 1440, run: runHistoryPipeline },
  alerts_digest: { label: "District alert digests (sends 7–11 AM IST)", defaultInterval: 60, run: () => sendDueDigests() },
};

export const PIPELINE_IDS = Object.keys(PIPELINES) as PipelineId[];

export function isPipelineId(id: string): id is PipelineId {
  return id in PIPELINES;
}

/** Runs a pipeline and records it in AgentRunLog with duration and trigger. */
export async function runLogged(id: PipelineId, trigger: "manual" | "cron" | "schedule") {
  const startedAt = new Date();
  try {
    const result = await PIPELINES[id].run();
    const durationMs = Date.now() - startedAt.getTime();
    await prisma.agentRunLog.create({
      data: { agentType: id, status: "SUCCESS", trigger, summary: JSON.stringify(result), startedAt, endedAt: new Date(), durationMs },
    });
    return { ok: true as const, result, durationMs };
  } catch (e) {
    const durationMs = Date.now() - startedAt.getTime();
    const error = e instanceof Error ? e.message : String(e);
    await prisma.agentRunLog.create({
      data: { agentType: id, status: "FAILED", trigger, error, startedAt, endedAt: new Date(), durationMs },
    });
    return { ok: false as const, error, durationMs };
  }
}

/**
 * On by default: the full pipeline (fetch → publish every 3 h), history, and a standalone publish
 * step every 15 min so approvals go live without waiting for — or depending on — a slow fetch.
 */
const DEFAULT_ENABLED = new Set<PipelineId>(["full_pipeline", "history_pipeline", "publish_agent", "alerts_digest"]);

export async function ensureSchedules() {
  const rows = await prisma.agentSchedule.findMany({ select: { id: true, enabled: true, lastRunAt: true } });
  const existing = new Set(rows.map((s) => s.id));
  const missing = PIPELINE_IDS.filter((id) => !existing.has(id));
  if (missing.length > 0) {
    await prisma.agentSchedule.createMany({
      data: missing.map((id) => ({
        id,
        label: PIPELINES[id].label,
        intervalMinutes: PIPELINES[id].defaultInterval,
        enabled: DEFAULT_ENABLED.has(id),
        nextRunAt: new Date(),
      })),
      skipDuplicates: true,
    });
  }
  // Databases created before publish was on by default: enable it once, unless an admin has run it.
  const publish = rows.find((r) => r.id === "publish_agent");
  if (publish && !publish.enabled && !publish.lastRunAt) {
    await prisma.agentSchedule.update({ where: { id: "publish_agent" }, data: { enabled: true, nextRunAt: new Date() } });
  }
}

/** Runs every enabled schedule whose nextRunAt has passed. Call from cron every 5–15 minutes. */
export async function tickSchedules(now = new Date()) {
  await ensureSchedules();
  const due = await prisma.agentSchedule.findMany({
    where: { enabled: true, OR: [{ nextRunAt: null }, { nextRunAt: { lte: now } }] },
    orderBy: { nextRunAt: "asc" },
  });

  const ran: { id: string; ok: boolean; durationMs: number }[] = [];
  for (const schedule of due) {
    if (!isPipelineId(schedule.id)) continue;
    // Claim the slot first so overlapping ticks don't double-run.
    const claimed = await prisma.agentSchedule.updateMany({
      where: { id: schedule.id, nextRunAt: schedule.nextRunAt },
      data: { nextRunAt: new Date(now.getTime() + schedule.intervalMinutes * 60_000) },
    });
    if (claimed.count === 0) continue;

    const outcome = await runLogged(schedule.id, "schedule");
    await prisma.agentSchedule.update({
      where: { id: schedule.id },
      data: { lastRunAt: now, lastStatus: outcome.ok ? "SUCCESS" : "FAILED", lastDurationMs: outcome.durationMs },
    });
    ran.push({ id: schedule.id, ok: outcome.ok, durationMs: outcome.durationMs });
  }
  return { checked: due.length, ran };
}
