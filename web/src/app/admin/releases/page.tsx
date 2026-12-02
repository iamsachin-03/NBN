"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ReleasesPage() {
  const [releases, setReleases] = useState<unknown[]>([]);
  const [appVersion, setAppVersion] = useState("");
  const [version, setVersion] = useState("");
  const [label, setLabel] = useState("manual-backup");

  async function load() {
    const res = await fetch("/api/releases");
    const data = await res.json();
    setReleases(data.data ?? []);
    setAppVersion(data.currentAppVersion ?? "");
  }

  useEffect(() => {
    load();
  }, []);

  async function snapshot() {
    await fetch("/api/releases", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "snapshot", label }),
    });
    load();
  }

  async function startRelease() {
    if (!version) return;
    await fetch("/api/releases", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "start_release",
        version,
        description: "Pre-deploy snapshot + migration gate",
      }),
    });
    load();
  }

  return (
    <div className="space-y-6">
      <Link href="/admin/sources" className="text-sm font-semibold text-brand">
        ← Sources
      </Link>
      <h1 className="text-2xl font-bold">Releases & data snapshots</h1>
      <p className="text-sm text-gray-600">
        Current app version: <strong>{appVersion}</strong>. Snapshots let you restore
        article data if a migration or deploy fails.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border p-4 space-y-3">
          <h2 className="font-bold">Manual snapshot</h2>
          <input
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className="w-full rounded border px-3 py-2 text-sm"
            placeholder="Label"
          />
          <button
            type="button"
            onClick={snapshot}
            className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white"
          >
            Create snapshot
          </button>
        </div>
        <div className="rounded-xl border p-4 space-y-3">
          <h2 className="font-bold">Start new release</h2>
          <input
            value={version}
            onChange={(e) => setVersion(e.target.value)}
            className="w-full rounded border px-3 py-2 text-sm"
            placeholder="e.g. 0.3.0"
          />
          <button
            type="button"
            onClick={startRelease}
            className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white"
          >
            Start release (auto-snapshot)
          </button>
        </div>
      </div>

      <pre className="rounded-xl bg-gray-50 p-4 text-xs overflow-auto">
        {JSON.stringify(releases, null, 2)}
      </pre>
    </div>
  );
}
