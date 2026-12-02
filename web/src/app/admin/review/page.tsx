"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface ReviewItem {
  id: string;
  rawTitle: string;
  rawBody: string;
  rawUrl: string;
  scrapedAt: string;
  source: { name: string; type: string; trustLevel: string };
  review: {
    agentScore: number | null;
    agentNotes: string | null;
    decision: string;
  } | null;
}

export default function ReviewQueuePage() {
  const [items, setItems] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    const res = await fetch("/api/review");
    const data = await res.json();
    setItems(data.data ?? []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function decide(ingestId: string, decision: string) {
    await fetch("/api/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ingestId, decision }),
    });
    load();
  }

  async function runAgents() {
    await fetch("/api/agents/daily", { method: "POST" });
    load();
  }

  if (loading) return <p className="text-gray-500">Loading queue…</p>;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Review queue</h1>
          <p className="text-sm text-gray-600">
            Agent-scored ingests awaiting human approval
          </p>
        </div>
        <button
          type="button"
          onClick={runAgents}
          className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white"
        >
          Run full pipeline
        </button>
        <Link
          href="/admin/agents"
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold"
        >
          Agent dashboard →
        </Link>
      </div>

      {items.length === 0 ? (
        <p className="rounded-xl border border-gray-200 bg-gray-50 p-8 text-center text-gray-600">
          No items pending review. Run the agent pipeline or add verified sources.
        </p>
      ) : (
        <ul className="space-y-4">
          {items.map((item) => (
            <li
              key={item.id}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="rounded bg-gray-100 px-2 py-0.5 font-medium">
                  {item.source.name}
                </span>
                <span className="text-gray-500">{item.source.type}</span>
                {item.review?.agentScore != null && (
                  <span className="font-bold text-brand">
                    Score: {item.review.agentScore.toFixed(2)}
                  </span>
                )}
              </div>
              <h2 className="mt-2 font-bold text-gray-900">{item.rawTitle}</h2>
              <p className="mt-2 text-sm text-gray-600 line-clamp-3">
                {item.rawBody}
              </p>
              <a
                href={item.rawUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 text-xs text-blue-600 hover:underline"
              >
                Source URL →
              </a>
              {item.review?.agentNotes && (
                <pre className="mt-3 rounded bg-gray-50 p-3 text-xs text-gray-600 whitespace-pre-wrap">
                  {item.review.agentNotes}
                </pre>
              )}
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => decide(item.id, "MANUAL_APPROVED")}
                  className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => decide(item.id, "REJECTED")}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold"
                >
                  Reject
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
