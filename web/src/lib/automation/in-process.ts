import { isDatabaseReady } from "@/lib/db/prisma";
import { tickSchedules } from "@/lib/automation/scheduler";

const DEFAULT_INTERVAL_SEC = 300;
const FIRST_TICK_DELAY_MS = 30_000;

type SchedulerState = { timer: ReturnType<typeof setInterval>; running: boolean };
const globalForScheduler = globalThis as unknown as { nbnScheduler?: SchedulerState };

/**
 * Ticks agent schedules from inside the Next.js server, so a single-host deploy needs no external cron.
 * On by default in production; NBN_SCHEDULER=off disables it (e.g. when several instances run and an
 * external cron calls POST /api/agents/tick instead), NBN_SCHEDULER=on enables it in development.
 */
export function startInProcessScheduler() {
  const mode = process.env.NBN_SCHEDULER;
  const enabled = mode === "on" || (process.env.NODE_ENV === "production" && mode !== "off");
  if (!enabled || globalForScheduler.nbnScheduler) return;

  const intervalSec = Number(process.env.NBN_SCHEDULER_INTERVAL_SEC) || DEFAULT_INTERVAL_SEC;
  const state: SchedulerState = { timer: setInterval(() => void tick(), intervalSec * 1000), running: false };
  state.timer.unref?.();
  globalForScheduler.nbnScheduler = state;
  setTimeout(() => void tick(), FIRST_TICK_DELAY_MS).unref?.();
  console.info(`[scheduler] in-process ticks every ${intervalSec}s`);

  async function tick() {
    if (state.running) return;
    state.running = true;
    try {
      if (!(await isDatabaseReady())) return;
      const { ran } = await tickSchedules();
      for (const r of ran) console.info(`[scheduler] ${r.id} ${r.ok ? "ok" : "FAILED"} in ${r.durationMs}ms`);
    } catch (e) {
      console.error("[scheduler] tick failed", e);
    } finally {
      state.running = false;
    }
  }
}
