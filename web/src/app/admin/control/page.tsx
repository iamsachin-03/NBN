"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

type ContentStats = {
  articlesPublished: number;
  articlesDraft: number;
  pendingReview: number;
  rawIngests: number;
  correspondentDrafts: number;
  jobs: number;
  listings: number;
  videosPublished: number;
  sourcesActive: number;
};

type AgentLog = {
  id: string;
  agentType: string;
  status: string;
  summary: string | null;
  error: string | null;
  startedAt: string;
  endedAt: string | null;
};

type SystemStatus = {
  database: { ready: boolean };
  content: ContentStats | null;
  site: {
    prototypeMode: boolean;
    nodeEnv: string;
    authUrl: string;
    siteUrl: string;
    otpDevMode?: boolean;
  };
  agents: { logs: AgentLog[] };
  user?: { email?: string | null; role?: string };
};

const AGENT_STEPS = [
  {
    action: "fetch",
    title: "1. Fetch",
    desc: "Scrape RSS/HTML from verified North Bihar sources",
  },
  {
    action: "correspondent",
    title: "2. Correspondent",
    desc: "Process field reporter drafts into the pipeline",
  },
  {
    action: "review",
    title: "3. Review",
    desc: "Score content; auto-approve tier-1 govt sources",
  },
  {
    action: "publish",
    title: "4. Publish",
    desc: "Push approved stories live on the website",
  },
] as const;

export default function ControlCenterPage() {
  const [status, setStatus] = useState<SystemStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/status");
    if (res.ok) {
      setStatus(await res.json());
    } else if (res.status === 403) {
      setMessage({ type: "err", text: "Admin login required." });
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
    const interval = setInterval(load, 30000);
    return () => clearInterval(interval);
  }, [load]);

  async function runAction(action: string) {
    setRunning(action);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/actions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      const json = await res.json();
      if (!res.ok) {
        setMessage({ type: "err", text: json.error ?? "Action failed" });
      } else {
        setMessage({
          type: "ok",
          text:
            action === "refresh_cache"
              ? `Cache refreshed (${json.result?.keysFlushed ?? 0} keys).`
              : `${action} completed successfully.`,
        });
        if (json.status) setStatus((prev) => ({ ...prev!, ...json.status }));
        else load();
      }
    } catch {
      setMessage({ type: "err", text: "Network error" });
    } finally {
      setRunning(null);
      load();
    }
  }

  async function togglePrototype(enabled: boolean) {
    await runAction(enabled ? "prototype_on" : "prototype_off");
  }

  if (loading) {
    return <p className="text-stone-500">Loading control panel…</p>;
  }

  const content = status?.content;
  const dbOk = status?.database?.ready ?? false;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-mithila-earth">
          Operations control
        </h1>
        <p className="mt-1 text-sm text-stone-600">
          Run agents, refresh content, and manage site mode — all from the UI.
          Backend jobs execute on the server when you click.
        </p>
      </div>

      {message && (
        <div
          className={`rounded-lg px-4 py-3 text-sm ${
            message.type === "ok"
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800"
              : "bg-red-50 text-red-800 border border-red-200 dark:bg-red-950/50 dark:text-red-300 dark:border-red-800"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Health */}
      <section>
        <h2 className="text-sm font-bold uppercase tracking-wide text-stone-500">
          System health
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <HealthCard
            label="Database"
            value={dbOk ? "Connected" : "Unavailable"}
            ok={dbOk}
          />
          <HealthCard
            label="Environment"
            value={status?.site?.nodeEnv ?? "—"}
            ok={true}
          />
          <HealthCard
            label="Site mode"
            value={status?.site?.prototypeMode ? "Sample content" : "Live data"}
            ok={!status?.site?.prototypeMode}
          />
          <HealthCard
            label="OTP dev mode"
            value={status?.site?.otpDevMode ? "Console OTP" : "Production SMS"}
            ok={!status?.site?.otpDevMode}
          />
        </div>
      </section>

      {/* Content stats */}
      {content && (
        <section>
          <h2 className="text-sm font-bold uppercase tracking-wide text-stone-500">
            Content snapshot
          </h2>
          <div className="mt-3 grid gap-3 grid-cols-2 sm:grid-cols-4 lg:grid-cols-8">
            <StatCard label="Published" value={content.articlesPublished} highlight />
            <StatCard label="Drafts" value={content.articlesDraft} />
            <StatCard label="Review queue" value={content.pendingReview} highlight />
            <StatCard label="Raw ingests" value={content.rawIngests} />
            <StatCard label="Field drafts" value={content.correspondentDrafts} />
            <StatCard label="Jobs" value={content.jobs} />
            <StatCard label="Listings" value={content.listings} />
            <StatCard label="Videos" value={content.videosPublished} />
            <StatCard label="Active sources" value={content.sourcesActive} />
          </div>
        </section>
      )}

      {/* Primary actions */}
      <section>
        <h2 className="text-sm font-bold uppercase tracking-wide text-stone-500">
          Refresh &amp; publish
        </h2>
        <div className="mt-3 flex flex-wrap gap-3">
          <button
            type="button"
            disabled={running !== null || !dbOk}
            onClick={() => runAction("pipeline")}
            className="btn-brand px-6 py-3 text-base disabled:opacity-50"
          >
            {running === "pipeline" ? "Running…" : "Run full pipeline"}
          </button>
          <button
            type="button"
            disabled={running !== null}
            onClick={() => runAction("refresh_cache")}
            className="btn-brand-outline px-5 py-3 disabled:opacity-50"
          >
            {running === "refresh_cache" ? "Refreshing…" : "Refresh site cache"}
          </button>
          <Link
            href="/admin/review"
            className="rounded-lg border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-700 hover:bg-stone-50"
          >
            Open review queue →
          </Link>
          <Link
            href="/admin/videos"
            className="rounded-lg border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-700 hover:bg-stone-50"
          >
            Publish videos →
          </Link>
        </div>
        <p className="mt-2 text-xs text-stone-500">
          Full pipeline: Fetch → Correspondent → Review → Publish. Use review
          queue to approve items that need a human editor.
        </p>
      </section>

      {/* Agent steps */}
      <section>
        <h2 className="text-sm font-bold uppercase tracking-wide text-stone-500">
          Agent steps (individual)
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {AGENT_STEPS.map((step) => (
            <button
              key={step.action}
              type="button"
              disabled={running !== null || !dbOk}
              onClick={() => runAction(step.action)}
              className="rounded-xl border border-stone-200 bg-white p-4 text-left hover:border-brand disabled:opacity-50 transition dark:border-stone-700 dark:bg-stone-900 dark:hover:border-brand"
            >
              <p className="font-bold text-mithila-earth">
                {running === step.action ? `${step.title}…` : step.title}
              </p>
              <p className="mt-1 text-xs text-stone-600">{step.desc}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Site mode */}
      <section>
        <h2 className="text-sm font-bold uppercase tracking-wide text-stone-500">
          Site mode
        </h2>
        <div className="mt-3 rounded-xl border border-stone-200 bg-mithila-cream/50 p-4 dark:border-stone-700 dark:bg-stone-900/60">
          <p className="text-sm text-stone-700">
            <strong>Sample content</strong> shows demo data without database
            reads. <strong>Live data</strong> uses Postgres and agents.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              disabled={running !== null || status?.site?.prototypeMode}
              onClick={() => togglePrototype(true)}
              className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-semibold disabled:opacity-40"
            >
              Enable sample content
            </button>
            <button
              type="button"
              disabled={running !== null || !status?.site?.prototypeMode}
              onClick={() => togglePrototype(false)}
              className="btn-brand-outline px-4 py-2 disabled:opacity-40"
            >
              Use live data
            </button>
          </div>
        </div>
      </section>

      {/* Logs */}
      <section>
        <h2 className="text-sm font-bold uppercase tracking-wide text-stone-500">
          Recent agent runs
        </h2>
        <ul className="mt-3 space-y-2">
          {(status?.agents?.logs ?? []).length === 0 && (
            <li className="text-sm text-stone-500">No runs yet.</li>
          )}
          {status?.agents?.logs?.map((log) => (
            <li
              key={log.id}
              className="rounded-lg border border-stone-200 bg-white px-4 py-3 text-xs dark:border-stone-700 dark:bg-stone-900"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-mithila-earth">
                  {log.agentType}
                </span>
                <span
                  className={
                    log.status === "SUCCESS"
                      ? "text-emerald-600"
                      : log.status === "RUNNING"
                        ? "text-amber-600"
                        : "text-red-600"
                  }
                >
                  {log.status}
                </span>
                <span className="text-stone-400">
                  {new Date(log.startedAt).toLocaleString("en-IN")}
                </span>
              </div>
              {log.error && (
                <p className="mt-1 text-red-600">{log.error}</p>
              )}
              {log.summary && log.status === "SUCCESS" && (
                <p className="mt-1 text-stone-500 line-clamp-2">
                  {log.summary}
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function HealthCard({
  label,
  value,
  ok,
}: {
  label: string;
  value: string;
  ok: boolean;
}) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-4 dark:border-stone-700 dark:bg-stone-900">
      <p className="text-xs text-stone-500">{label}</p>
      <p
        className={`mt-1 text-sm font-bold ${
          ok ? "text-emerald-700" : "text-red-600"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

function StatCard({
  label,
  value,
  highlight,
}: {
  label: string;
  value: number;
  highlight?: boolean;
}) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-3 dark:border-stone-700 dark:bg-stone-900">
      <p className="text-[10px] uppercase tracking-wide text-stone-500">
        {label}
      </p>
      <p
        className={`text-xl font-bold ${
          highlight ? "text-brand" : "text-mithila-earth"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
