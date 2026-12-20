"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { DistrictSelect } from "@/components/experience/DistrictSelect";
import { DIVISIONS, getDistrictByName } from "@/lib/geo";
import type { DeskSummary, RejectReason, ReviewFactor } from "@/lib/newsroom/desk";

interface ReviewItem {
  id: string;
  rawTitle: string;
  rawBody: string;
  rawUrl: string;
  scrapedAt: string;
  district: string | null;
  category: string | null;
  publisher: string | null;
  hasFullText: boolean;
  brief: string;
  factors: ReviewFactor[];
  lockedBy: string | null;
  alsoReportedBy: { outlet: string; url: string }[];
  source: { name: string; type: string; trustLevel: string };
  review: {
    agentScore: number | null;
    agentNotes: string | null;
    decision: string;
    holdReason: string | null;
    priority: number;
    expiresAt: string | null;
    rule: { name: string } | null;
  } | null;
  correspondent: {
    language: string | null;
    imageUrl: string | null;
    author: {
      name: string | null;
      email: string | null;
      correspondentProfile: { slug: string; displayName: string; district: string; status: string } | null;
    };
  } | null;
}

type View = "queue" | "held";
type Filters = { division: string; district: string; kind: string };
type Payload = { data: ReviewItem[]; summary: DeskSummary; rejectReasons: Record<RejectReason, string> };

const LEVEL_LABEL: Record<keyof DeskSummary["publishedToday"], string> = {
  OFFICIAL_SOURCE: "Official",
  EDITOR_VERIFIED: "Editor-verified",
  CORROBORATED: "Corroborated",
  SINGLE_SOURCE: "Single source",
};

function ageLabel(iso: string): string {
  const hours = (Date.now() - new Date(iso).getTime()) / 3_600_000;
  return hours < 1 ? `${Math.round(hours * 60)} min` : hours < 48 ? `${hours.toFixed(1)} h` : `${Math.round(hours / 24)} d`;
}

function untilLabel(iso: string): string {
  const hours = (new Date(iso).getTime() - Date.now()) / 3_600_000;
  if (hours <= 0) return "expiring now";
  return hours < 1 ? `expires in ${Math.round(hours * 60)} min` : `expires in ${hours.toFixed(1)} h`;
}

function Stat({ label, value, tone = "neutral" }: { label: string; value: string; tone?: "neutral" | "warn" | "good" }) {
  const toneClass = tone === "warn" ? "border-amber-300 bg-amber-50 text-amber-900" : tone === "good" ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "bg-white dark:bg-stone-900";
  return (
    <div className={`rounded-xl border p-3 dark:border-stone-700 ${toneClass}`}>
      <p className="text-xs text-stone-500">{label}</p>
      <p className="mt-1 text-lg font-bold">{value}</p>
    </div>
  );
}

function publishesInFull(item: ReviewItem): boolean {
  return item.source.trustLevel === "TIER_1_GOV" || item.correspondent != null;
}

export default function ReviewDeskPage() {
  const [payload, setPayload] = useState<Payload | null>(null);
  const [view, setView] = useState<View>("queue");
  const [filters, setFilters] = useState<Filters>({ division: "", district: "", kind: "" });
  const [retag, setRetag] = useState<Record<string, string>>({});
  const [reasons, setReasons] = useState<Record<string, RejectReason | "">>({});
  const [focus, setFocus] = useState(0);
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const claimed = useRef<string | null>(null);

  const items = payload?.data ?? [];
  const summary = payload?.summary;

  const load = useCallback(async () => {
    const q = new URLSearchParams(Object.entries({ ...filters, view }).filter(([, v]) => v));
    const res = await fetch(`/api/review?${q}`);
    if (res.ok) setPayload(await res.json());
  }, [filters, view]);

  useEffect(() => {
    void load();
  }, [load]);

  const focused = items[Math.min(focus, items.length - 1)];

  useEffect(() => {
    if (view !== "queue" || !focused || focused.lockedBy || claimed.current === focused.id) return;
    const previous = claimed.current;
    claimed.current = focused.id;
    if (previous) void fetch("/api/review", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ingestId: previous, action: "release" }) });
    void fetch("/api/review", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ingestId: focused.id, action: "claim" }) });
  }, [focused, view]);

  const decide = useCallback(
    async (item: ReviewItem, decision: "MANUAL_APPROVED" | "REJECTED") => {
      const rejectReason = reasons[item.id];
      if (decision === "REJECTED" && !rejectReason) {
        setMessage("Pick a reject reason first (1–6).");
        return;
      }
      setBusy(item.id);
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingestId: item.id, decision, rejectReason, district: retag[item.id] || undefined }),
      });
      const body = await res.json().catch(() => ({}));
      setMessage(res.ok ? (decision === "MANUAL_APPROVED" ? `Published: ${item.rawTitle}` : `Rejected: ${item.rawTitle}`) : body.error ?? "Could not save");
      setBusy(null);
      if (claimed.current === item.id) claimed.current = null;
      void load();
    },
    [load, reasons, retag],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      if (target.closest("input, select, textarea") || e.metaKey || e.ctrlKey || e.altKey || busy) return;
      const reasonKeys = payload ? (Object.keys(payload.rejectReasons) as RejectReason[]) : [];
      if (e.key === "j" || e.key === "k") {
        const next = Math.max(0, Math.min(items.length - 1, focus + (e.key === "j" ? 1 : -1)));
        setFocus(next);
        cardRefs.current[next]?.scrollIntoView({ block: "center", behavior: "smooth" });
      } else if (focused && !focused.lockedBy && e.key === "a" && view === "queue") {
        void decide(focused, "MANUAL_APPROVED");
      } else if (focused && !focused.lockedBy && e.key === "r") {
        void decide(focused, "REJECTED");
      } else if (focused && /^[1-6]$/.test(e.key) && reasonKeys[Number(e.key) - 1]) {
        setReasons((r) => ({ ...r, [focused.id]: reasonKeys[Number(e.key) - 1] }));
      } else if (focused && e.key === "o") {
        window.open(focused.rawUrl, "_blank", "noopener");
      } else {
        return;
      }
      e.preventDefault();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [busy, decide, focus, focused, items.length, payload, view]);

  async function runAgents() {
    setBusy("pipeline");
    await fetch("/api/agents/daily", { method: "POST" });
    setBusy(null);
    void load();
  }

  const overCapacity = summary ? summary.queued > summary.capacity : false;
  const reasonEntries = payload ? (Object.entries(payload.rejectReasons) as [RejectReason, string][]) : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Review desk</h1>
          <p className="text-sm text-stone-600">
            Most urgent first. Only stories the agents could not settle land here; unreviewed items expire after 24 h instead of publishing.
          </p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={runAgents} disabled={busy !== null} className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">
            {busy === "pipeline" ? "Running…" : "Run full pipeline"}
          </button>
          <Link href="/admin/automation" className="rounded-lg border px-4 py-2 text-sm font-semibold">
            Automation →
          </Link>
        </div>
      </div>

      {summary && (
        <section aria-label="Desk status" className="grid grid-cols-2 gap-2 md:grid-cols-4 lg:grid-cols-6">
          <Stat label={`Queue / capacity (${summary.reviewers} editors)`} value={`${summary.queued} / ${summary.capacity}`} tone={overCapacity ? "warn" : "good"} />
          <Stat label="Oldest waiting" value={summary.oldestAt ? ageLabel(summary.oldestAt) : "—"} />
          <Stat label="Expiring within 3 h" value={String(summary.expiringSoon)} tone={summary.expiringSoon > 0 ? "warn" : "neutral"} />
          <Stat label="Held for a 2nd source" value={String(summary.held)} />
          <Stat
            label="Published in 24 h"
            value={(Object.keys(LEVEL_LABEL) as (keyof typeof LEVEL_LABEL)[])
              .filter((k) => summary.publishedToday[k] > 0)
              .map((k) => `${summary.publishedToday[k]} ${LEVEL_LABEL[k].toLowerCase()}`)
              .join(" · ") || "0"}
          />
          <Stat label="Decided by editors (24 h)" value={`${summary.decidedToday.approved} ✓ · ${summary.decidedToday.rejected} ✗ · ${summary.decidedToday.expired} expired`} />
        </section>
      )}
      {overCapacity && (
        <p className="rounded-lg bg-amber-50 px-4 py-2 text-sm text-amber-900">
          The queue is larger than this team can clear today. Tighten an automation rule or add a reviewer; anything left will expire unpublished.
        </p>
      )}

      <div className="flex flex-wrap items-center gap-2">
        {(["queue", "held"] as const).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => { setView(v); setFocus(0); }}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold ${view === v ? "bg-brand text-white" : "border"}`}
          >
            {v === "queue" ? `Needs a decision${summary ? ` (${summary.queued})` : ""}` : `Held${summary ? ` (${summary.held})` : ""}`}
          </button>
        ))}
        <p className="ml-auto text-xs text-stone-500">
          Keys: <kbd>j</kbd>/<kbd>k</kbd> move · <kbd>a</kbd> approve · <kbd>1</kbd>–<kbd>6</kbd> reason, <kbd>r</kbd> reject · <kbd>o</kbd> open source
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 rounded-xl border bg-stone-50 p-3 text-sm sm:flex sm:flex-wrap sm:items-center dark:border-stone-700 dark:bg-stone-800">
        <select className="input-brand" value={filters.division} onChange={(e) => setFilters({ ...filters, division: e.target.value, district: "" })}>
          <option value="">All divisions</option>
          {DIVISIONS.map((d) => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>
        {filters.district === "unclassified" ? (
          <button type="button" className="input-brand" onClick={() => setFilters({ ...filters, district: "" })}>
            Needs district ✕
          </button>
        ) : (
          <DistrictSelect
            className="input-brand"
            value={filters.district || null}
            divisionFilter={filters.division || null}
            placeholder="All districts"
            onChange={(d) => setFilters({ ...filters, district: d ?? "", division: d ? getDistrictByName(d)?.division ?? "" : filters.division })}
          />
        )}
        <select className="input-brand" value={filters.kind} onChange={(e) => setFilters({ ...filters, kind: e.target.value })}>
          <option value="">Agents + correspondents</option>
          <option value="agent">Fetch agent</option>
          <option value="correspondent">Correspondents</option>
        </select>
        <button type="button" className="text-xs font-semibold text-brand" onClick={() => setFilters({ division: "", district: "unclassified", kind: "" })}>
          Show items needing a district
        </button>
      </div>

      {message && (
        <p role="status" className="rounded-lg bg-stone-100 px-4 py-2 text-sm dark:bg-stone-800">{message}</p>
      )}

      {!payload ? (
        <p className="text-stone-500">Loading desk…</p>
      ) : items.length === 0 ? (
        <p className="rounded-xl border bg-stone-50 p-8 text-center text-stone-600 dark:border-stone-700 dark:bg-stone-800">
          {view === "queue" ? "Nothing waiting. The agents handled everything else." : "No headline-only stories are waiting for a second source."}
        </p>
      ) : (
        <ul className="space-y-4">
          {items.map((item, index) => {
            const profile = item.correspondent?.author.correspondentProfile;
            const known = item.district && getDistrictByName(item.district);
            const isFocused = index === focus;
            const locked = item.lockedBy != null;
            return (
              <li
                key={item.id}
                ref={(el) => { cardRefs.current[index] = el; }}
                onClick={() => setFocus(index)}
                className={`rounded-xl border bg-white p-5 shadow-sm dark:border-stone-700 dark:bg-stone-900 ${isFocused ? "ring-2 ring-brand" : ""} ${locked ? "opacity-60" : ""}`}
              >
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className={`rounded px-2 py-0.5 font-semibold ${known ? "bg-brand/15 text-brand" : "bg-amber-100 text-amber-800"}`}>
                    📍 {item.district ?? "Unclassified"}
                  </span>
                  {item.category && <span className="rounded bg-stone-100 px-2 py-0.5 dark:bg-stone-800">{item.category}</span>}
                  <span className="rounded bg-stone-100 px-2 py-0.5 font-medium dark:bg-stone-800">{item.publisher ?? item.source.name}</span>
                  <span className="text-stone-500">{item.source.trustLevel.replace(/_/g, " ")}</span>
                  {item.review?.agentScore != null && <span className="font-bold text-brand">Score {item.review.agentScore.toFixed(2)}</span>}
                  {item.review && item.review.priority > 0 && <span className="rounded bg-sky-100 px-2 py-0.5 text-sky-800">Priority {item.review.priority}</span>}
                  {item.review?.rule && <span className="rounded bg-purple-100 px-2 py-0.5 text-purple-800">Rule: {item.review.rule.name}</span>}
                  <span className="ml-auto text-stone-500">
                    waiting {ageLabel(item.scrapedAt)}
                    {item.review?.expiresAt && ` · ${untilLabel(item.review.expiresAt)}`}
                  </span>
                </div>

                {item.review?.holdReason && (
                  <p className="mt-2 rounded bg-amber-50 px-3 py-1.5 text-sm font-medium text-amber-900">Why you: {item.review.holdReason}</p>
                )}
                {locked && <p className="mt-2 text-sm font-semibold text-stone-600">🔒 {item.lockedBy} is reviewing this</p>}

                {item.correspondent && (
                  <p className="mt-2 rounded bg-amber-50 px-3 py-2 text-xs text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                    🎙️ Correspondent:{" "}
                    {profile ? (
                      <Link href={`/correspondents/${profile.slug}`} className="font-semibold text-brand">
                        {profile.displayName}
                      </Link>
                    ) : (
                      <b>{item.correspondent.author.name ?? item.correspondent.author.email}</b>
                    )}
                    {profile && ` · ${profile.district} · ${profile.status === "VERIFIED" ? "verified" : "not yet verified"}`}
                    {item.correspondent.language && ` · filed in ${item.correspondent.language}`}
                    {item.correspondent.imageUrl && (
                      <>
                        {" · "}
                        <a href={item.correspondent.imageUrl} target="_blank" rel="noopener noreferrer" className="text-brand">photo</a>
                      </>
                    )}
                  </p>
                )}

                <h2 className="mt-2 text-lg font-bold">{item.rawTitle}</h2>

                <div className="mt-3 grid gap-3 md:grid-cols-2">
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-3 text-sm dark:border-emerald-900 dark:bg-stone-800">
                    <p className="mb-1 text-xs font-semibold uppercase text-emerald-800">
                      {publishesInFull(item) ? "Publishes in full" : "Publishes as our brief + link"}
                    </p>
                    <p className="text-stone-700 dark:text-stone-200">
                      {publishesInFull(item) ? item.rawBody.slice(0, 600) : item.brief || "Headline only — no text to publish yet."}
                    </p>
                  </div>
                  <div className="rounded-lg border p-3 text-sm dark:border-stone-700">
                    <p className="mb-1 text-xs font-semibold uppercase text-stone-500">Source text</p>
                    <p className={`text-stone-600 dark:text-stone-300 ${isFocused ? "" : "line-clamp-4"}`}>{item.rawBody || "—"}</p>
                    <a href={item.rawUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs text-blue-600 hover:underline">
                      Open source →
                    </a>
                  </div>
                </div>

                {(item.factors.length > 0 || item.alsoReportedBy.length > 0) && (
                  <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-xs">
                    {item.factors.length > 0 && (
                      <ul className="flex flex-wrap gap-1.5" aria-label="Why this score">
                        {item.factors.map((f) => (
                          <li key={f.label} className={`rounded px-2 py-0.5 ${f.delta >= 0 ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"}`}>
                            {f.label} {f.delta >= 0 ? "+" : "−"}{Math.abs(f.delta).toFixed(2)}
                          </li>
                        ))}
                      </ul>
                    )}
                    {item.alsoReportedBy.length > 0 && (
                      <p>
                        Also reported by:{" "}
                        {item.alsoReportedBy.map((m, i) => (
                          <span key={m.url}>
                            {i > 0 && ", "}
                            <a href={m.url} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">{m.outlet}</a>
                          </span>
                        ))}
                      </p>
                    )}
                  </div>
                )}

                {view === "held" ? (
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-stone-600">
                    <span>Publishes automatically if an outlet with full text reports it.</span>
                    <select
                      className="input-brand text-sm"
                      value={reasons[item.id] ?? ""}
                      onChange={(e) => setReasons((r) => ({ ...r, [item.id]: e.target.value as RejectReason | "" }))}
                    >
                      <option value="">Dismiss because…</option>
                      {reasonEntries.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
                    </select>
                    <button type="button" disabled={busy !== null || !reasons[item.id]} onClick={() => decide(item, "REJECTED")} className="rounded-lg border px-4 py-2 font-semibold disabled:opacity-60">
                      Dismiss
                    </button>
                  </div>
                ) : (
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <DistrictSelect
                      className="input-brand text-sm"
                      value={retag[item.id] ?? null}
                      placeholder={known ? `Keep ${item.district}` : "Set district…"}
                      onChange={(d) => setRetag((r) => ({ ...r, [item.id]: d ?? "" }))}
                    />
                    <button
                      type="button"
                      disabled={busy !== null || locked}
                      onClick={() => decide(item, "MANUAL_APPROVED")}
                      className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
                    >
                      Approve & publish
                    </button>
                    <select
                      className="input-brand text-sm"
                      value={reasons[item.id] ?? ""}
                      disabled={locked}
                      onChange={(e) => setReasons((r) => ({ ...r, [item.id]: e.target.value as RejectReason | "" }))}
                    >
                      <option value="">Reject because…</option>
                      {reasonEntries.map(([key, label], i) => <option key={key} value={key}>{i + 1}. {label}</option>)}
                    </select>
                    <button type="button" disabled={busy !== null || locked || !reasons[item.id]} onClick={() => decide(item, "REJECTED")} className="rounded-lg border px-4 py-2 text-sm font-semibold disabled:opacity-60">
                      Reject
                    </button>
                  </div>
                )}

                {item.review?.agentNotes && (
                  <details className="mt-3 text-xs text-stone-600">
                    <summary className="cursor-pointer">Agent notes</summary>
                    <pre className="mt-1 whitespace-pre-wrap rounded bg-stone-50 p-3 dark:bg-stone-800">{item.review.agentNotes}</pre>
                  </details>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
