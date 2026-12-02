"use client";

import { useEffect, useState } from "react";
import { NORTH_BIHAR_DISTRICTS } from "@/lib/agents/north-bihar";

interface Draft {
  id: string;
  title: string;
  status: string;
  district: string | null;
  category: string | null;
  agentNotes: string | null;
  createdAt: string;
}

const CATEGORIES = [
  "Politics",
  "Education",
  "Agriculture",
  "Infrastructure",
  "Health",
  "Crime",
  "Culture",
  "History",
  "Development",
];

export default function CorrespondentPage() {
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [form, setForm] = useState({
    title: "",
    titleHindi: "",
    body: "",
    district: "",
    category: "",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadDrafts() {
    const res = await fetch("/api/correspondent/drafts");
    if (res.ok) {
      const json = await res.json();
      setDrafts(json.data ?? []);
    }
  }

  useEffect(() => {
    loadDrafts();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/correspondent/drafts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          titleHindi: form.titleHindi || undefined,
          body: form.body,
          district: form.district || undefined,
          category: form.category || undefined,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setMessage(json.error ?? "Submit failed");
        return;
      }
      setMessage("Report submitted — Correspondent Agent queued it for review.");
      setForm({ title: "", titleHindi: "", body: "", district: "", category: "" });
      loadDrafts();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Field correspondent</h1>
        <p className="mt-1 text-sm text-gray-600">
          Submit North Bihar stories from the ground. The Correspondent Agent enriches
          and routes them to the Review Agent and editor sign-off.
        </p>
      </div>

      <form
        onSubmit={submit}
        className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
      >
        <label className="block text-sm">
          <span className="font-medium">Headline (English)</span>
          <input
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
          />
        </label>
        <label className="block text-sm">
          <span className="font-medium">Headline (Hindi, optional)</span>
          <input
            value={form.titleHindi}
            onChange={(e) => setForm({ ...form, titleHindi: e.target.value })}
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="font-medium">District</span>
            <select
              value={form.district}
              onChange={(e) => setForm({ ...form, district: e.target.value })}
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
            >
              <option value="">Auto-detect</option>
              {NORTH_BIHAR_DISTRICTS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            <span className="font-medium">Category</span>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
            >
              <option value="">Auto-detect</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>
        </div>
        <label className="block text-sm">
          <span className="font-medium">Story (min 80 characters)</span>
          <textarea
            required
            rows={8}
            value={form.body}
            onChange={(e) => setForm({ ...form, body: e.target.value })}
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
            placeholder="What happened, where, who said what, why it matters for North Bihar…"
          />
        </label>
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-brand px-6 py-2.5 text-sm font-bold text-white disabled:opacity-60"
        >
          {loading ? "Submitting…" : "Submit for review"}
        </button>
        {message && <p className="text-sm text-gray-700">{message}</p>}
      </form>

      {drafts.length > 0 && (
        <section>
          <h2 className="font-bold text-gray-900">Your submissions</h2>
          <ul className="mt-3 space-y-2">
            {drafts.map((d) => (
              <li
                key={d.id}
                className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm"
              >
                <p className="font-semibold">{d.title}</p>
                <p className="text-xs text-gray-500">
                  {d.status} · {new Date(d.createdAt).toLocaleString("en-IN")}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
