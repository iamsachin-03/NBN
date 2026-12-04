"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { DistrictSelect } from "@/components/experience/DistrictSelect";
import { DIVISIONS, getDistrictByName } from "@/lib/geo";

interface ReviewItem {
  id: string;
  rawTitle: string;
  rawBody: string;
  rawUrl: string;
  scrapedAt: string;
  district: string | null;
  category: string | null;
  source: { name: string; type: string; trustLevel: string };
  review: {
    agentScore: number | null;
    agentNotes: string | null;
    decision: string;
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

type Filters = { division: string; district: string; kind: string };

function ageLabel(iso: string): string {
  const hours = (Date.now() - new Date(iso).getTime()) / 3_600_000;
  return hours < 1 ? `${Math.round(hours * 60)} min` : hours < 48 ? `${hours.toFixed(1)} h` : `${Math.round(hours / 24)} d`;
}

export default function ReviewQueuePage() {
  const [items, setItems] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<Filters>({ division: "", district: "", kind: "" });
  const [retag, setRetag] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    const q = new URLSearchParams(Object.entries(filters).filter(([, v]) => v));
    const res = await fetch(`/api/review?${q}`);
    const data = await res.json();
    setItems(data.data ?? []);
    setLoading(false);
  }, [filters]);

  useEffect(() => {
    void load();
  }, [load]);

  async function decide(item: ReviewItem, decision: "MANUAL_APPROVED" | "REJECTED") {
    setBusy(item.id);
    await fetch("/api/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ingestId: item.id, decision, district: retag[item.id] || undefined }),
    });
    setBusy(null);
    void load();
  }

  async function runAgents() {
    setBusy("pipeline");
    await fetch("/api/agents/daily", { method: "POST" });
    setBusy(null);
    void load();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Review queue</h1>
          <p className="text-sm text-stone-600">Oldest first. Fix the district before approving if the agent got it wrong.</p>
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

      {loading ? (
        <p className="text-stone-500">Loading queue…</p>
      ) : items.length === 0 ? (
        <p className="rounded-xl border bg-stone-50 p-8 text-center text-stone-600 dark:border-stone-700 dark:bg-stone-800">
          Nothing waiting for these filters.
        </p>
      ) : (
        <ul className="space-y-4">
          {items.map((item) => {
            const profile = item.correspondent?.author.correspondentProfile;
            const known = item.district && getDistrictByName(item.district);
            return (
              <li key={item.id} className="rounded-xl border bg-white p-5 shadow-sm dark:border-stone-700 dark:bg-stone-900">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className={`rounded px-2 py-0.5 font-semibold ${known ? "bg-brand/15 text-brand" : "bg-amber-100 text-amber-800"}`}>
                    📍 {item.district ?? "Unclassified"}
                  </span>
                  {item.category && <span className="rounded bg-stone-100 px-2 py-0.5 dark:bg-stone-800">{item.category}</span>}
                  <span className="rounded bg-stone-100 px-2 py-0.5 font-medium dark:bg-stone-800">{item.source.name}</span>
                  <span className="text-stone-500">{item.source.trustLevel.replace(/_/g, " ")}</span>
                  {item.review?.agentScore != null && <span className="font-bold text-brand">Score {item.review.agentScore.toFixed(2)}</span>}
                  {item.review?.rule && <span className="rounded bg-purple-100 px-2 py-0.5 text-purple-800">Rule: {item.review.rule.name}</span>}
                  <span className="ml-auto text-stone-500">waiting {ageLabel(item.scrapedAt)}</span>
                </div>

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

                <h2 className="mt-2 font-bold">{item.rawTitle}</h2>
                <p className="mt-2 line-clamp-3 text-sm text-stone-600 dark:text-stone-300">{item.rawBody}</p>
                <a href={item.rawUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs text-blue-600 hover:underline">
                  Source URL →
                </a>
                {item.review?.agentNotes && (
                  <details className="mt-3 text-xs text-stone-600">
                    <summary className="cursor-pointer">Agent notes</summary>
                    <pre className="mt-1 whitespace-pre-wrap rounded bg-stone-50 p-3 dark:bg-stone-800">{item.review.agentNotes}</pre>
                  </details>
                )}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <DistrictSelect
                    className="input-brand text-sm"
                    value={retag[item.id] ?? null}
                    placeholder={known ? `Keep ${item.district}` : "Set district…"}
                    onChange={(d) => setRetag((r) => ({ ...r, [item.id]: d ?? "" }))}
                  />
                  <button
                    type="button"
                    disabled={busy !== null}
                    onClick={() => decide(item, "MANUAL_APPROVED")}
                    className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
                  >
                    Approve & publish
                  </button>
                  <button type="button" disabled={busy !== null} onClick={() => decide(item, "REJECTED")} className="rounded-lg border px-4 py-2 text-sm font-semibold disabled:opacity-60">
                    Reject
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
