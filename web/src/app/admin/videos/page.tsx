"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { VideoClip } from "@/lib/types";
import { NORTH_BIHAR_DISTRICTS } from "@/lib/agents/north-bihar";

const CATEGORIES = [
  "News",
  "Culture",
  "History",
  "Development",
  "Sports",
  "Education",
];

export default function VideosAdminPage() {
  const [videos, setVideos] = useState<VideoClip[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );
  const [form, setForm] = useState({
    title: "",
    titleHindi: "",
    videoUrl: "",
    description: "",
    district: "Muzaffarpur",
    category: "News",
    isShort: false,
    featured: false,
    sourceName: "",
  });

  async function load() {
    const res = await fetch("/api/videos?limit=100");
    if (res.ok) {
      const json = await res.json();
      setVideos(json.data ?? []);
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);
    try {
      const res = await fetch("/api/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          titleHindi: form.titleHindi || undefined,
          videoUrl: form.videoUrl,
          description: form.description || undefined,
          district: form.district,
          category: form.category,
          isShort: form.isShort,
          featured: form.featured,
          sourceName: form.sourceName || undefined,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setMessage({ type: "err", text: json.error ?? "Publish failed" });
      } else {
        setMessage({ type: "ok", text: "Video published on /videos." });
        setForm({
          title: "",
          titleHindi: "",
          videoUrl: "",
          description: "",
          district: "Muzaffarpur",
          category: "News",
          isShort: false,
          featured: false,
          sourceName: "",
        });
        load();
      }
    } catch {
      setMessage({ type: "err", text: "Network error" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-4">
        <Link href="/videos" className="text-sm font-semibold text-brand">
          Public videos page →
        </Link>
        <Link href="/admin/control" className="text-sm font-semibold text-brand">
          Operations control →
        </Link>
      </div>

      <div>
        <h1 className="text-2xl font-bold text-gray-900">Videos &amp; shorts</h1>
        <p className="mt-1 text-sm text-gray-600">
          Publish YouTube links or Shorts URLs. They appear on{" "}
          <Link href="/videos" className="text-brand hover:underline">/videos</Link>{" "}
          immediately after publish.
        </p>
      </div>

      {message && (
        <div
          className={`rounded-lg px-4 py-3 text-sm ${
            message.type === "ok"
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          {message.text}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-gray-200 bg-white p-6 space-y-4"
      >
        <h2 className="font-bold text-mithila-earth">Publish new clip</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="font-medium text-stone-700">Title (English)</span>
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2"
              placeholder="Flood relief in Sitamarhi"
            />
          </label>
          <label className="block text-sm">
            <span className="font-medium text-stone-700">Title (Hindi, optional)</span>
            <input
              value={form.titleHindi}
              onChange={(e) => setForm({ ...form, titleHindi: e.target.value })}
              className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2"
            />
          </label>
        </div>

        <label className="block text-sm">
          <span className="font-medium text-stone-700">YouTube URL</span>
          <input
            required
            type="url"
            value={form.videoUrl}
            onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
            className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2"
            placeholder="https://www.youtube.com/watch?v=… or /shorts/…"
          />
          <span className="mt-1 text-xs text-stone-500">
            Supports youtube.com/watch, youtu.be, and youtube.com/shorts links.
          </span>
        </label>

        <label className="block text-sm">
          <span className="font-medium text-stone-700">Description (optional)</span>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block text-sm">
            <span className="font-medium text-stone-700">District</span>
            <select
              value={form.district}
              onChange={(e) => setForm({ ...form, district: e.target.value })}
              className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2"
            >
              {NORTH_BIHAR_DISTRICTS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            <span className="font-medium text-stone-700">Category</span>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            <span className="font-medium text-stone-700">Source label (optional)</span>
            <input
              value={form.sourceName}
              onChange={(e) => setForm({ ...form, sourceName: e.target.value })}
              className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2"
              placeholder="North Bihar Now"
            />
          </label>
        </div>

        <div className="flex flex-wrap gap-6 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.isShort}
              onChange={(e) => setForm({ ...form, isShort: e.target.checked })}
            />
            <span>Mark as short video (vertical)</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
            />
            <span>Featured on /videos filter</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="btn-brand px-6 py-2 disabled:opacity-50"
        >
          {submitting ? "Publishing…" : "Publish video"}
        </button>
      </form>

      <section>
        <h2 className="text-sm font-bold uppercase tracking-wide text-stone-500">
          Published ({videos.length})
        </h2>
        {loading && <p className="mt-3 text-sm text-stone-500">Loading…</p>}
        {!loading && videos.length === 0 && (
          <p className="mt-3 text-sm text-stone-500">
            No videos yet. Run seed or publish above.
          </p>
        )}
        <ul className="mt-3 space-y-2">
          {videos.map((v) => (
            <li
              key={v.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-stone-200 bg-white px-4 py-3 text-sm"
            >
              <div>
                <p className="font-semibold text-mithila-earth">{v.title}</p>
                <p className="text-xs text-stone-500">
                  {v.district} · {v.category}
                  {v.isShort && " · Short"}
                  {v.featured && " · Featured"}
                </p>
              </div>
              <Link
                href={`/videos/${v.slug}`}
                className="text-brand font-medium hover:underline"
              >
                Watch →
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
