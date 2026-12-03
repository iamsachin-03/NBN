"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { DIVISIONS, getDivision } from "@/lib/geo";

interface ProfileRow {
  id: string;
  slug: string;
  displayName: string;
  district: string;
  division: string;
  languages: string[];
  beats: string[];
  status: "PENDING" | "VERIFIED" | "SUSPENDED";
  createdAt: string;
  user: { email: string | null; phone: string | null; role: string; _count: { correspondentDrafts: number; articles: number } };
}

const STATUS_STYLE: Record<ProfileRow["status"], string> = {
  PENDING: "bg-amber-100 text-amber-800",
  VERIFIED: "bg-green-100 text-green-800",
  SUSPENDED: "bg-red-100 text-red-800",
};

export default function AdminCorrespondentsPage() {
  const [rows, setRows] = useState<ProfileRow[]>([]);
  const [division, setDivision] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    const res = await fetch("/api/admin/correspondents");
    if (res.ok) setRows((await res.json()).profiles ?? []);
    setLoading(false);
  }

  useEffect(() => {
    void load();
  }, []);

  async function setProfileStatus(id: string, next: ProfileRow["status"]) {
    await fetch("/api/admin/correspondents", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: next }),
    });
    void load();
  }

  const visible = useMemo(
    () => rows.filter((r) => (!division || r.division === division) && (!status || r.status === status)),
    [rows, division, status]
  );
  const coverage = useMemo(() => {
    const verified = new Set(rows.filter((r) => r.status === "VERIFIED").map((r) => r.district));
    return verified.size;
  }, [rows]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Correspondents</h1>
        <p className="text-sm text-stone-600">
          Verify field reporters per district. Verified profiles show a badge publicly; every story still goes through the review queue.
          {" "}<b>{coverage}</b> of 22 districts have a verified correspondent.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <select className="input-brand" value={division} onChange={(e) => setDivision(e.target.value)}>
          <option value="">All divisions</option>
          {DIVISIONS.map((d) => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>
        <select className="input-brand" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Any status</option>
          <option value="PENDING">Awaiting verification</option>
          <option value="VERIFIED">Verified</option>
          <option value="SUSPENDED">Suspended</option>
        </select>
      </div>

      {loading ? (
        <p className="text-stone-500">Loading…</p>
      ) : visible.length === 0 ? (
        <p className="rounded-xl border bg-stone-50 p-8 text-center text-stone-600 dark:border-stone-700 dark:bg-stone-800">
          No correspondent profiles yet. Correspondents create one at <code>/correspondent</code>.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-white dark:border-stone-700 dark:bg-stone-900">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone-50 text-xs text-stone-500 dark:bg-stone-800">
              <tr>
                <th className="px-3 py-2">Correspondent</th>
                <th className="px-3 py-2">District</th>
                <th className="px-3 py-2">Languages · beats</th>
                <th className="px-3 py-2">Drafts / live</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2" />
              </tr>
            </thead>
            <tbody>
              {visible.map((r) => (
                <tr key={r.id} className="border-t dark:border-stone-700">
                  <td className="px-3 py-2">
                    <Link href={`/correspondents/${r.slug}`} className="font-semibold text-brand">{r.displayName}</Link>
                    <span className="block text-xs text-stone-500">{r.user.email ?? r.user.phone} · {r.user.role}</span>
                  </td>
                  <td className="px-3 py-2">
                    {r.district}
                    <span className="block text-xs text-stone-500">{getDivision(r.division)?.name}</span>
                  </td>
                  <td className="px-3 py-2 text-xs">{r.languages.join(", ")}<br />{r.beats.join(", ")}</td>
                  <td className="px-3 py-2">{r.user._count.correspondentDrafts} / {r.user._count.articles}</td>
                  <td className="px-3 py-2"><span className={`rounded px-2 py-0.5 text-xs font-bold ${STATUS_STYLE[r.status]}`}>{r.status}</span></td>
                  <td className="space-x-2 whitespace-nowrap px-3 py-2 text-xs">
                    {r.status !== "VERIFIED" && (
                      <button type="button" className="font-semibold text-green-700" onClick={() => setProfileStatus(r.id, "VERIFIED")}>Verify</button>
                    )}
                    {r.status !== "SUSPENDED" && (
                      <button type="button" className="text-red-600" onClick={() => setProfileStatus(r.id, "SUSPENDED")}>Suspend</button>
                    )}
                    {r.status === "SUSPENDED" && (
                      <button type="button" className="text-stone-600" onClick={() => setProfileStatus(r.id, "PENDING")}>Restore</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
