"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { AutomationDashboard } from "@/lib/automation/dashboard";
import { describeRule } from "@/lib/automation/describe";
import { DIVISIONS, districtsOfDivision } from "@/lib/geo";
import { NEWS_CATEGORIES } from "@/lib/constants";

type Rule = AutomationDashboard["rules"][number];
type Schedule = AutomationDashboard["schedules"][number];

const ACTION_STYLE: Record<Rule["action"], string> = {
  AUTO_PUBLISH: "bg-green-100 text-green-800",
  QUEUE: "bg-amber-100 text-amber-800",
  REJECT: "bg-red-100 text-red-800",
};

const EMPTY_RULE = {
  name: "",
  priority: 100,
  division: "",
  district: "",
  category: "",
  sourceTrust: "",
  sourceKind: "",
  minScore: 0.6,
  action: "AUTO_PUBLISH" as Rule["action"],
};

async function send(url: string, method: string, body?: unknown) {
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(typeof json.error === "string" ? json.error : "Request failed");
  return json;
}

export function AutomationControls({ initialRules, initialSchedules }: { initialRules: Rule[]; initialSchedules: Schedule[] }) {
  const router = useRouter();
  const [rules, setRules] = useState(initialRules);
  const [schedules, setSchedules] = useState(initialSchedules);
  const [form, setForm] = useState(EMPTY_RULE);
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  async function act(label: string, fn: () => Promise<void>) {
    setBusy(label);
    setMessage("");
    try {
      await fn();
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Failed");
    } finally {
      setBusy(null);
    }
  }

  const runNow = (id: string) =>
    act(id, async () => {
      const r = await send("/api/admin/automation/run", "POST", { pipeline: id });
      setMessage(`${id}: ${r.ok ? "done" : "failed"} in ${(r.durationMs / 1000).toFixed(1)} s`);
      router.refresh();
    });

  const patchSchedule = (id: string, patch: Partial<Pick<Schedule, "enabled" | "intervalMinutes">>) =>
    act(`s-${id}`, async () => {
      const { schedule } = await send("/api/admin/automation/schedules", "PATCH", { id, ...patch });
      setSchedules((list) => list.map((s) => (s.id === id ? { ...s, ...schedule } : s)));
    });

  const toggleRule = (rule: Rule) =>
    act(`r-${rule.id}`, async () => {
      const { rule: updated } = await send("/api/admin/automation/rules", "PATCH", { id: rule.id, enabled: !rule.enabled });
      setRules((list) => list.map((r) => (r.id === rule.id ? { ...r, ...updated } : r)));
    });

  const deleteRule = (rule: Rule) =>
    act(`r-${rule.id}`, async () => {
      await send(`/api/admin/automation/rules?id=${rule.id}`, "DELETE");
      setRules((list) => list.filter((r) => r.id !== rule.id));
    });

  const createRule = (e: React.FormEvent) => {
    e.preventDefault();
    void act("create", async () => {
      const { rule } = await send("/api/admin/automation/rules", "POST", form);
      setRules((list) => [...list, rule].sort((a, b) => a.priority - b.priority));
      setForm(EMPTY_RULE);
    });
  };

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <section>
        <h2 className="font-bold">Schedules</h2>
        <p className="text-xs text-stone-500">The full pipeline already covers fetch → correspondent → review → publish; enable single agents only for faster cadences.</p>
        <ul className="mt-3 space-y-2">
          {schedules.map((s) => (
            <li key={s.id} className="flex flex-wrap items-center gap-3 rounded-xl border bg-white p-3 text-sm dark:border-stone-700 dark:bg-stone-900">
              <label className="flex items-center gap-2 font-semibold">
                <input type="checkbox" checked={s.enabled} disabled={busy !== null} onChange={() => patchSchedule(s.id, { enabled: !s.enabled })} />
                {s.label}
              </label>
              <label className="ml-auto flex items-center gap-1 text-xs text-stone-600">
                every
                <select
                  className="input-brand py-0.5 text-xs"
                  value={s.intervalMinutes}
                  disabled={busy !== null}
                  onChange={(e) => patchSchedule(s.id, { intervalMinutes: Number(e.target.value) })}
                >
                  {[...new Set([15, 30, 60, 120, 180, 240, 360, 720, 1440, s.intervalMinutes])].sort((a, b) => a - b).map((m) => (
                    <option key={m} value={m}>
                      {m < 60 ? `${m} min` : `${m / 60} h`}
                    </option>
                  ))}
                </select>
              </label>
              <button type="button" disabled={busy !== null} onClick={() => runNow(s.id)} className="rounded border border-brand px-2 py-1 text-xs font-semibold text-brand hover:bg-brand/10 disabled:opacity-50">
                {busy === s.id ? "Running…" : "Run now"}
              </button>
              <p className="w-full text-[11px] text-stone-500">
                Last: {s.lastRunAt ? `${s.lastRunAt.slice(0, 16).replace("T", " ")} UTC · ${s.lastStatus}` : "never"} · Next:{" "}
                {s.enabled && s.nextRunAt ? `${s.nextRunAt.slice(0, 16).replace("T", " ")} UTC` : "—"}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-bold">Auto-publish rules</h2>
        <p className="text-xs text-stone-500">Evaluated top-down after scoring; first match wins. Correspondent reports are capped at “queue”.</p>
        <ul className="mt-3 space-y-2">
          {rules.length === 0 && <li className="rounded-xl border border-dashed p-3 text-xs text-stone-500">No rules — the default thresholds apply (tier-1 govt ≥ 0.75 auto, ≥ 0.55 queue).</li>}
          {rules.map((r) => (
            <li key={r.id} className={`rounded-xl border bg-white p-3 text-sm dark:border-stone-700 dark:bg-stone-900 ${r.enabled ? "" : "opacity-60"}`}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-stone-100 px-1.5 text-xs font-mono dark:bg-stone-800">#{r.priority}</span>
                <span className="font-semibold">{r.name}</span>
                <span className={`rounded px-1.5 py-0.5 text-xs font-semibold ${ACTION_STYLE[r.action]}`}>{r.action.replace("_", " ")}</span>
                <span className="ml-auto text-[11px] text-stone-500">{r.hits} hits</span>
                <button type="button" disabled={busy !== null} onClick={() => toggleRule(r)} className="text-xs font-semibold text-brand">
                  {r.enabled ? "Disable" : "Enable"}
                </button>
                <button type="button" disabled={busy !== null} onClick={() => deleteRule(r)} className="text-xs text-red-600">
                  Delete
                </button>
              </div>
              <p className="mt-1 text-xs text-stone-600">{describeRule(r)}</p>
            </li>
          ))}
        </ul>

        <form onSubmit={createRule} className="mt-3 grid gap-2 rounded-xl border bg-stone-50 p-3 text-sm dark:border-stone-700 dark:bg-stone-800 sm:grid-cols-2">
          <input required placeholder="Rule name, e.g. Auto-publish Kosi flood bulletins" className="input-brand sm:col-span-2" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <select className="input-brand" value={form.division} onChange={(e) => setForm({ ...form, division: e.target.value, district: "" })}>
            <option value="">Any division</option>
            {DIVISIONS.map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
          <select className="input-brand" value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })}>
            <option value="">Any district</option>
            {(form.division ? DIVISIONS.filter((d) => d.id === form.division) : DIVISIONS).flatMap((d) =>
              districtsOfDivision(d.id).map((x) => (
                <option key={x.slug} value={x.name}>{x.name}</option>
              ))
            )}
          </select>
          <select className="input-brand" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            <option value="">Any category</option>
            {NEWS_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select className="input-brand" value={form.sourceTrust} onChange={(e) => setForm({ ...form, sourceTrust: e.target.value })}>
            <option value="">Any source tier</option>
            <option value="TIER_1_GOV">Tier-1 govt</option>
            <option value="TIER_2_INSTITUTE">Tier-2 institute</option>
            <option value="TIER_3_COMMERCIAL">Tier-3 commercial</option>
            <option value="UNVERIFIED">Unverified</option>
          </select>
          <select className="input-brand" value={form.sourceKind} onChange={(e) => setForm({ ...form, sourceKind: e.target.value })}>
            <option value="">Agents + correspondents</option>
            <option value="agent">Fetch agent only</option>
            <option value="correspondent">Correspondents only</option>
          </select>
          <label className="flex items-center gap-2 text-xs">
            Min score
            <input type="number" min={0} max={1} step={0.05} className="input-brand w-20" value={form.minScore} onChange={(e) => setForm({ ...form, minScore: Number(e.target.value) })} />
          </label>
          <select className="input-brand" value={form.action} onChange={(e) => setForm({ ...form, action: e.target.value as Rule["action"] })}>
            <option value="AUTO_PUBLISH">Auto-publish</option>
            <option value="QUEUE">Send to editor queue</option>
            <option value="REJECT">Reject</option>
          </select>
          <label className="flex items-center gap-2 text-xs">
            Priority
            <input type="number" min={0} max={1000} className="input-brand w-20" value={form.priority} onChange={(e) => setForm({ ...form, priority: Number(e.target.value) })} />
          </label>
          <button type="submit" disabled={busy !== null} className="btn-brand py-2 sm:col-span-2">
            {busy === "create" ? "Saving…" : "Add rule"}
          </button>
        </form>
      </section>

      {message && <p className="rounded-lg bg-stone-100 p-3 text-xs dark:bg-stone-800 xl:col-span-2">{message}</p>}
    </div>
  );
}
