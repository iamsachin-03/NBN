"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Source {
  id: string;
  name: string;
  baseUrl: string;
  type: string;
  trustLevel: string;
  targetSection?: string;
  licenseRef: string | null;
  isActive: boolean;
  scrapePath: string | null;
  rssUrl: string | null;
  lastFetchedAt: string | null;
  lastFetchOkAt: string | null;
  lastFetchError: string | null;
  failureStreak: number;
}

function ago(iso: string | null) {
  if (!iso) return "never";
  const min = Math.round((Date.now() - new Date(iso).getTime()) / 60_000);
  if (min < 60) return `${min} min ago`;
  if (min < 48 * 60) return `${Math.round(min / 60)} h ago`;
  return `${Math.round(min / 1440)} d ago`;
}

function SourceHealth({ s }: { s: Source }) {
  if (s.lastFetchError) {
    return (
      <p className={`mt-1 text-xs ${s.isActive ? "text-red-700 dark:text-red-400" : "text-stone-500"}`}>
        {s.isActive ? `⚠ Failing${s.failureStreak > 1 ? ` (${s.failureStreak} runs in a row)` : ""}: ` : ""}
        {s.lastFetchError}
        {s.lastFetchOkAt && ` · last success ${ago(s.lastFetchOkAt)}`}
      </p>
    );
  }
  if (!s.lastFetchedAt) return <p className="mt-1 text-xs text-stone-500">Not fetched yet</p>;
  return <p className="mt-1 text-xs text-emerald-700 dark:text-emerald-400">✓ Fetched {ago(s.lastFetchOkAt)}</p>;
}

const SOURCE_TARGETS = ["NEWS", "HISTORY"];

const SOURCE_TYPES = [
  "GOVERNMENT",
  "LICENSED_COMPANY",
  "INSTITUTE",
  "COURSE_PROVIDER",
  "CONTRACT_NOTICE",
  "NEWS_AGENCY",
];

export default function SourcesAdminPage() {
  const [sources, setSources] = useState<Source[]>([]);
  const [form, setForm] = useState({
    name: "",
    baseUrl: "",
    type: "GOVERNMENT",
    trustLevel: "TIER_1_GOV",
    licenseRef: "",
    domainAllowlist: "",
    scrapePath: "/",
    rssUrl: "",
    targetSection: "NEWS",
  });

  async function load() {
    const res = await fetch("/api/sources");
    const data = await res.json();
    setSources(data.data ?? []);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/sources", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        domainAllowlist: form.domainAllowlist
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        licenseRef: form.licenseRef || undefined,
        rssUrl: form.rssUrl || undefined,
      }),
    });
    setForm({
      name: "",
      baseUrl: "",
      type: "GOVERNMENT",
      trustLevel: "TIER_1_GOV",
      licenseRef: "",
      domainAllowlist: "",
      scrapePath: "/",
      rssUrl: "",
      targetSection: "NEWS",
    });
    load();
  }

  async function toggleSource(source: Source) {
    await fetch("/api/sources", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: source.id, isActive: !source.isActive }),
    });
    load();
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-4">
        <Link href="/admin/review" className="text-sm font-semibold text-brand">
          Review queue →
        </Link>
        <Link href="/admin/releases" className="text-sm font-semibold text-brand">
          Releases & snapshots →
        </Link>
      </div>

      <h1 className="text-2xl font-bold text-gray-900">Verified sources</h1>
      <p className="text-sm text-gray-600">
        Register govt sites, licensed companies, institutes, course providers, and contract notices.
      </p>

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-gray-200 bg-white p-6 space-y-4"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="font-medium">Name</span>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
              placeholder="Bihar WRD"
            />
          </label>
          <label className="block text-sm">
            <span className="font-medium">Base URL</span>
            <input
              required
              type="url"
              value={form.baseUrl}
              onChange={(e) => setForm({ ...form, baseUrl: e.target.value })}
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
              placeholder="https://wrdbihar.gov.in"
            />
          </label>
          <label className="block text-sm">
            <span className="font-medium">Type</span>
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
            >
              {SOURCE_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            <span className="font-medium">Trust level</span>
            <select
              value={form.trustLevel}
              onChange={(e) => setForm({ ...form, trustLevel: e.target.value })}
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
            >
              <option value="TIER_1_GOV">Tier 1 — Government</option>
              <option value="TIER_2_INSTITUTE">Tier 2 — Institute</option>
              <option value="TIER_3_COMMERCIAL">Tier 3 — Commercial</option>
              <option value="UNVERIFIED">Unverified</option>
            </select>
          </label>
          <label className="block text-sm">
            <span className="font-medium">Target section</span>
            <select
              value={form.targetSection}
              onChange={(e) =>
                setForm({ ...form, targetSection: e.target.value })
              }
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
            >
              {SOURCE_TARGETS.map((t) => (
                <option key={t} value={t}>
                  {t === "HISTORY" ? "History (heritage pulls)" : "News (live wire)"}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            <span className="font-medium">License / contract ref</span>
            <input
              value={form.licenseRef}
              onChange={(e) => setForm({ ...form, licenseRef: e.target.value })}
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
            />
          </label>
          <label className="block text-sm">
            <span className="font-medium">Allowed domains (comma-separated)</span>
            <input
              value={form.domainAllowlist}
              onChange={(e) =>
                setForm({ ...form, domainAllowlist: e.target.value })
              }
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
              placeholder="wrdbihar.gov.in, bihar.gov.in"
            />
          </label>
          <label className="block text-sm">
            <span className="font-medium">Scrape path</span>
            <input
              value={form.scrapePath}
              onChange={(e) => setForm({ ...form, scrapePath: e.target.value })}
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
            />
          </label>
          <label className="block text-sm">
            <span className="font-medium">RSS URL (optional)</span>
            <input
              value={form.rssUrl}
              onChange={(e) => setForm({ ...form, rssUrl: e.target.value })}
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
            />
          </label>
        </div>
        <button
          type="submit"
          className="rounded-lg bg-brand px-6 py-2 text-sm font-semibold text-white"
        >
          Add verified source
        </button>
      </form>

      <ul className="space-y-3">
        {sources.map((s) => (
          <li
            key={s.id}
            className="flex justify-between gap-3 rounded-xl border border-gray-200 bg-white p-4"
          >
            <div className="min-w-0">
              <p className="font-bold">{s.name}</p>
              <p className="break-all text-sm text-gray-600">{s.rssUrl ?? `${s.baseUrl}${s.scrapePath && s.scrapePath !== "/" ? s.scrapePath : ""}`}</p>
              <p className="text-xs text-gray-500">
                {s.type} · {s.trustLevel}
                {s.targetSection === "HISTORY" && " · History pulls"}
                {s.licenseRef && ` · ${s.licenseRef}`}
              </p>
              <SourceHealth s={s} />
            </div>
            <span
              className={`text-xs font-bold ${
                s.isActive ? "text-emerald-600" : "text-gray-400"
              }`}
            >
              {s.isActive ? "Active" : "Inactive"}
            </span>
            <button
              type="button"
              onClick={() => toggleSource(s)}
              className="ml-3 rounded border border-stone-300 px-2 py-1 text-xs font-semibold text-stone-700 hover:border-brand hover:text-brand"
            >
              {s.isActive ? "Pause" : "Activate"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
