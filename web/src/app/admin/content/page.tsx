"use client";

import { useEffect, useState } from "react";

type Article = {
  id: string;
  title: string;
  excerpt: string;
  sourceUrl: string | null;
  published: boolean;
  breaking: boolean;
  publishedAt: string | null;
  expiresAt: string | null;
  pinnedUntil: string | null;
  source: { name: string } | null;
};

export default function ContentAdminPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [message, setMessage] = useState("");

  async function load() {
    const res = await fetch("/api/admin/articles");
    const json = await res.json();
    setArticles(json.data ?? []);
  }
  useEffect(() => { load(); }, []);

  async function update(id: string, payload: Record<string, unknown>) {
    const res = await fetch("/api/admin/articles", {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...payload }),
    });
    setMessage(res.ok ? "Saved. Public feeds have been refreshed." : "Could not save this story.");
    if (res.ok) load();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-mithila-earth">Live story desk</h1>
        <p className="mt-1 text-sm text-stone-600">Edit attribution, hold major stories longer, or archive stale reports. Stories expire after seven days by default.</p>
      </div>
      {message && <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">{message}</p>}
      <ul className="space-y-4">
        {articles.map((article) => (
          <li key={article.id} className="rounded-xl border border-stone-200 bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-mithila-earth">{article.source?.name ?? "Editorial desk"} · {article.published ? "Live" : "Archived"}</p>
              <p className="text-xs text-stone-500">Expires: {article.expiresAt ? new Date(article.expiresAt).toLocaleDateString("en-IN") : "No expiry"}</p>
            </div>
            <input defaultValue={article.title} onBlur={(e) => update(article.id, { title: e.target.value })} className="mt-2 w-full rounded border border-stone-200 px-2 py-1 font-bold" aria-label="Story title" />
            <textarea defaultValue={article.excerpt} onBlur={(e) => update(article.id, { excerpt: e.target.value })} className="mt-2 w-full rounded border border-stone-200 px-2 py-1 text-sm" rows={2} aria-label="Story summary" />
            <input defaultValue={article.sourceUrl ?? ""} onBlur={(e) => update(article.id, { sourceUrl: e.target.value })} className="mt-2 w-full rounded border border-stone-200 px-2 py-1 text-xs" placeholder="Original source URL" aria-label="Original source URL" />
            <div className="mt-3 flex flex-wrap gap-2">
              <button onClick={() => update(article.id, { action: "pin", pinnedUntil: new Date(Date.now() + 14 * 86400000).toISOString() })} className="rounded border border-brand px-3 py-1.5 text-xs font-semibold text-brand">Pin 14 days</button>
              <button onClick={() => update(article.id, { breaking: !article.breaking })} className="rounded border border-stone-300 px-3 py-1.5 text-xs font-semibold">{article.breaking ? "Remove breaking" : "Mark breaking"}</button>
              <button onClick={() => update(article.id, { action: article.published ? "archive" : "restore" })} className="rounded border border-stone-300 px-3 py-1.5 text-xs font-semibold">{article.published ? "Archive" : "Restore for 7 days"}</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
