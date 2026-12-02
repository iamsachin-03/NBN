"use client";

import { useEffect, useState } from "react";

interface AgentLog {
  id: string;
  agentType: string;
  status: string;
  summary: string | null;
  error: string | null;
  startedAt: string;
}

export default function AgentsAdminPage() {
  const [stats, setStats] = useState({
    pendingReview: 0,
    raw: 0,
    draftsSubmitted: 0,
  });
  const [logs, setLogs] = useState<AgentLog[]>([]);
  const [running, setRunning] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  async function load() {
    const res = await fetch("/api/agents/status");
    if (res.ok) {
      const json = await res.json();
      setStats(json.stats);
      setLogs(json.logs ?? []);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function runAgent(path: string, label: string) {
    setRunning(label);
    setMessage("");
    try {
      const res = await fetch(path, { method: "POST" });
      const json = await res.json();
      if (!res.ok) {
        setMessage(json.error ?? "Failed");
      } else {
        setMessage(`${label} complete: ${JSON.stringify(json)}`);
      }
      load();
    } finally {
      setRunning(null);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">News agents</h1>
        <p className="mt-1 text-sm text-gray-600">
          Minimum ops: cron runs full pipeline; one editor approves the review queue.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border bg-white p-4">
          <p className="text-xs text-gray-500">RAW ingests</p>
          <p className="text-2xl font-bold">{stats.raw}</p>
        </div>
        <div className="rounded-xl border bg-white p-4">
          <p className="text-xs text-gray-500">Awaiting editor</p>
          <p className="text-2xl font-bold text-brand">{stats.pendingReview}</p>
        </div>
        <div className="rounded-xl border bg-white p-4">
          <p className="text-xs text-gray-500">Correspondent drafts</p>
          <p className="text-2xl font-bold">{stats.draftsSubmitted}</p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <button
          type="button"
          disabled={running !== null}
          onClick={() => runAgent("/api/agents/fetch", "Fetch Agent")}
          className="rounded-xl border p-4 text-left hover:border-brand disabled:opacity-60"
        >
          <p className="font-bold">1. Fetch Agent</p>
          <p className="mt-1 text-xs text-gray-600">
            Scrape verified RSS/HTML sources; North Bihar filter
          </p>
        </button>
        <button
          type="button"
          disabled={running !== null}
          onClick={() => runAgent("/api/agents/correspondent", "Correspondent Agent")}
          className="rounded-xl border p-4 text-left hover:border-brand disabled:opacity-60"
        >
          <p className="font-bold">2. Correspondent Agent</p>
          <p className="mt-1 text-xs text-gray-600">
            Process field reports → review pipeline
          </p>
        </button>
        <button
          type="button"
          disabled={running !== null}
          onClick={() => runAgent("/api/agents/review", "Review Agent")}
          className="rounded-xl border p-4 text-left hover:border-brand disabled:opacity-60"
        >
          <p className="font-bold">3. Review Agent</p>
          <p className="mt-1 text-xs text-gray-600">
            Score, auto-approve tier-1 govt, queue rest
          </p>
        </button>
        <button
          type="button"
          disabled={running !== null}
          onClick={() => runAgent("/api/agents/publish", "Publish Agent")}
          className="rounded-xl border p-4 text-left hover:border-brand disabled:opacity-60"
        >
          <p className="font-bold">4. Publish Agent</p>
          <p className="mt-1 text-xs text-gray-600">Publish approved stories live
          </p>
        </button>
        <button
          type="button"
          disabled={running !== null}
          onClick={() => runAgent("/api/agents/daily", "Full pipeline")}
          className="rounded-xl border-2 border-brand p-4 text-left hover:bg-brand-light disabled:opacity-60"
        >
          <p className="font-bold text-brand">Run full pipeline</p>
          <p className="mt-1 text-xs text-gray-600">
            Fetch → Correspondent → Review → Publish
          </p>
        </button>
      </div>

      {message && (
        <pre className="rounded-lg bg-gray-50 p-3 text-xs text-gray-700 whitespace-pre-wrap">
          {message}
        </pre>
      )}

      <section>
        <h2 className="font-bold text-gray-900">Recent runs</h2>
        <ul className="mt-3 space-y-2">
          {logs.map((log) => (
            <li
              key={log.id}
              className="rounded-lg border bg-white px-4 py-3 text-xs"
            >
              <span className="font-bold">{log.agentType}</span>
              <span className="mx-2 text-gray-400">·</span>
              <span
                className={
                  log.status === "SUCCESS" ? "text-emerald-600" : "text-red-600"
                }
              >
                {log.status}
              </span>
              <span className="mx-2 text-gray-400">·</span>
              {new Date(log.startedAt).toLocaleString("en-IN")}
              {log.error && (
                <p className="mt-1 text-red-600">{log.error}</p>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
