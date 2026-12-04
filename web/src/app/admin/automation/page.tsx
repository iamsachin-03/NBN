import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, isStrictAdmin } from "@/auth";
import { getAutomationDashboard, type AutomationDashboard } from "@/lib/automation/dashboard";
import { getAlertStats } from "@/lib/alerts/stats";
import { DIVISIONS, districtsOfDivision } from "@/lib/geo";
import { AutomationControls } from "./AutomationControls";

export const metadata = { title: "Automation" };
export const dynamic = "force-dynamic";

function Kpi({ label, value, hint, tone }: { label: string; value: string; hint?: string; tone?: "brand" | "warn" }) {
  return (
    <div className="rounded-xl border bg-white p-4 dark:border-stone-700 dark:bg-stone-900">
      <p className="text-xs text-stone-500">{label}</p>
      <p className={`text-2xl font-bold ${tone === "brand" ? "text-brand" : tone === "warn" ? "text-amber-600" : ""}`}>{value}</p>
      {hint && <p className="text-[11px] text-stone-500">{hint}</p>}
    </div>
  );
}

function heat(n: number): string {
  if (n === 0) return "bg-stone-100 text-stone-500 dark:bg-stone-800";
  if (n < 3) return "bg-brand/20";
  if (n < 8) return "bg-brand/50";
  return "bg-brand text-white";
}

export default async function AutomationPage() {
  const session = await auth();
  if (!isStrictAdmin(session?.user?.role)) redirect("/admin");
  const [d, alerts] = await Promise.all([getAutomationDashboard(), getAlertStats()]);

  const unclassified = d.ingestCoverage["North Bihar"] ?? 0;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Automation</h1>
          <p className="mt-1 text-sm text-stone-600">
            Agents classify every ingest by district, rules decide publish/queue/reject, schedules run the pipelines.
            In production the server ticks schedules itself every 5 minutes (<code className="rounded bg-stone-100 px-1 dark:bg-stone-800">NBN_SCHEDULER</code>); on multi-instance hosts set it to <code className="rounded bg-stone-100 px-1 dark:bg-stone-800">off</code> and point one cron at <code className="rounded bg-stone-100 px-1 dark:bg-stone-800">POST /api/agents/tick</code>.
          </p>
        </div>
        <Link href="/admin/review" className="btn-brand px-4 py-2 text-sm">
          Review queue ({d.byStatus.PENDING_REVIEW ?? 0})
        </Link>
      </div>

      <PipelineHealthBanner health={d.pipelineHealth} />

      <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Kpi label="RAW (awaiting review agent)" value={String(d.byStatus.RAW ?? 0)} />
        <Kpi label="Editor queue" value={String(d.byStatus.PENDING_REVIEW ?? 0)} tone="brand" hint={d.queueAgeHours != null ? `oldest ${d.queueAgeHours.toFixed(1)} h` : "empty"} />
        <Kpi label="Published (all time)" value={String(d.byStatus.PUBLISHED ?? 0)} />
        <Kpi label="Auto-publish rate (7d)" value={d.autoRate == null ? "—" : `${Math.round(d.autoRate * 100)}%`} hint={`${d.byDecision.AUTO_APPROVED ?? 0} auto · ${d.byDecision.MANUAL_APPROVED ?? 0} editor`} />
        <Kpi label="Correspondent drafts open" value={String(d.draftsWaiting)} />
        <Kpi label="Needs district tag (7d)" value={String(unclassified)} tone={unclassified ? "warn" : undefined} />
      </div>

      <section>
        <h2 className="font-bold">District coverage — stories published, last 7 days</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {DIVISIONS.map((div) => (
            <div key={div.id} className="rounded-xl border bg-white p-3 dark:border-stone-700 dark:bg-stone-900">
              <p className="text-sm font-semibold">
                {div.emoji} {div.name} <span className="text-stone-400">· {div.hq}</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {districtsOfDivision(div.id).map((dist) => {
                  const n = d.coverage[dist.name] ?? 0;
                  return (
                    <span key={dist.slug} className={`rounded px-2 py-1 text-xs font-medium ${heat(n)}`} title={`${d.ingestCoverage[dist.name] ?? 0} ingests`}>
                      {dist.name} <b>{n}</b>
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <AutomationControls initialRules={d.rules} initialSchedules={d.schedules} />

      <section>
        <h2 className="font-bold">Agent runs</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border bg-white dark:border-stone-700 dark:bg-stone-900">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 text-stone-500 dark:bg-stone-800">
              <tr>
                <th className="px-3 py-2">When (UTC)</th>
                <th className="px-3 py-2">Pipeline</th>
                <th className="px-3 py-2">Trigger</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2">Duration</th>
                <th className="px-3 py-2">Summary</th>
              </tr>
            </thead>
            <tbody>
              {d.runs.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-3 py-6 text-center text-stone-500">No runs yet — use “Run now” above.</td>
                </tr>
              )}
              {d.runs.map((r) => (
                <tr key={r.id} className="border-t dark:border-stone-700">
                  <td className="whitespace-nowrap px-3 py-2">{r.startedAt.slice(0, 16).replace("T", " ")}</td>
                  <td className="px-3 py-2 font-semibold">{r.agentType}</td>
                  <td className="px-3 py-2">{r.trigger ?? "—"}</td>
                  <td className="px-3 py-2">
                    <span className={`rounded px-1.5 py-0.5 font-semibold ${r.status === "SUCCESS" ? "bg-green-100 text-green-800" : r.status === "RUNNING" ? "bg-amber-100 text-amber-800" : "bg-red-100 text-red-800"}`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="px-3 py-2">{r.durationMs != null ? `${(r.durationMs / 1000).toFixed(1)} s` : "—"}</td>
                  <td className="max-w-[28rem] truncate px-3 py-2 font-mono text-[11px] text-stone-600" title={r.error ?? r.summary ?? ""}>
                    {r.error ?? r.summary ?? ""}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <div>
          <h2 className="font-bold">District alerts</h2>
          <p className="text-sm text-stone-600">
            Double opt-in digests, sent by the <code className="rounded bg-stone-100 px-1 dark:bg-stone-800">alerts_digest</code> schedule between 7 and 11 AM IST.
            Channels live: {alerts.channels.length ? alerts.channels.join(", ") : "none — set RESEND_API_KEY or the WhatsApp templates"}.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <Kpi label="Active subscribers" value={String(alerts.status.ACTIVE ?? 0)} tone="brand" hint={`${alerts.activeByChannel.WHATSAPP ?? 0} WhatsApp · ${alerts.activeByChannel.EMAIL ?? 0} email`} />
          <Kpi label="Awaiting confirmation" value={String(alerts.status.PENDING ?? 0)} />
          <Kpi label="Unsubscribed" value={String(alerts.status.UNSUBSCRIBED ?? 0)} />
          <Kpi label="Digests sent (7d)" value={String(alerts.digestsSent7d)} />
          <Kpi label="Digest failures (7d)" value={String(alerts.digestsFailed7d)} tone={alerts.digestsFailed7d ? "warn" : undefined} />
          <Kpi label="Confirmations sent (7d)" value={String(alerts.confirmsSent7d)} />
        </div>
        {alerts.recentFailures.length > 0 && (
          <ul className="space-y-1 text-xs text-red-800">
            {alerts.recentFailures.map((f) => (
              <li key={f.id} className="font-mono">
                {f.sentAt.toISOString().slice(0, 16).replace("T", " ")} · {f.kind} · {f.provider} · {f.error}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function PipelineHealthBanner({ health }: { health: AutomationDashboard["pipelineHealth"] }) {
  const { approvedWaiting, backlogStale, lastPublishedAt, failingSources } = health;
  if (!backlogStale && failingSources.length === 0) {
    return (
      <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
        ✓ Pipeline healthy — {approvedWaiting} approved waiting · last story published{" "}
        {lastPublishedAt ? new Date(lastPublishedAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) : "never"} (IST)
      </p>
    );
  }
  return (
    <div className="space-y-2 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200" role="alert">
      {backlogStale && (
        <p>
          <b>{approvedWaiting} approved stories are not live yet.</b> The oldest has waited over 30 minutes — check that the
          publish schedule below is enabled and that the server scheduler (or the tick cron) is running.
        </p>
      )}
      {failingSources.length > 0 && (
        <div>
          <p className="font-semibold">
            {failingSources.length} source{failingSources.length > 1 ? "s" : ""} failing —{" "}
            <Link href="/admin/sources" className="underline">
              manage sources
            </Link>
          </p>
          <ul className="mt-1 list-disc pl-5 text-xs">
            {failingSources.map((s) => (
              <li key={s.id}>
                {s.name}: {s.lastFetchError} ({s.failureStreak}×)
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
