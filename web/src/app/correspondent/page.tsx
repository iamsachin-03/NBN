"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { DistrictSelect } from "@/components/experience/DistrictSelect";
import { NEWS_CATEGORIES } from "@/lib/constants";
import { REPORT_LANGUAGES } from "@/lib/correspondents";

interface Draft {
  id: string;
  title: string;
  status: "SUBMITTED" | "PROCESSING" | "IN_REVIEW" | "REJECTED" | "PUBLISHED";
  district: string | null;
  category: string | null;
  language: string | null;
  agentNotes: string | null;
  createdAt: string;
  updatedAt: string;
  articleSlug: string | null;
  agentScore: number | null;
}

interface Profile {
  slug: string;
  displayName: string;
  displayNameHi: string | null;
  district: string;
  bio: string;
  bioHi: string | null;
  languages: string[];
  beats: string[];
  status: "PENDING" | "VERIFIED" | "SUSPENDED";
}

const STEPS: Draft["status"][] = ["SUBMITTED", "PROCESSING", "IN_REVIEW", "PUBLISHED"];
const STEP_LABEL: Record<Draft["status"], string> = {
  SUBMITTED: "Submitted",
  PROCESSING: "Agent check",
  IN_REVIEW: "Editor review",
  PUBLISHED: "Published",
  REJECTED: "Not accepted",
};

const EMPTY_STORY = { title: "", titleHindi: "", body: "", district: "", category: "", language: "Hindi", imageUrl: "" };

function Timeline({ status }: { status: Draft["status"] }) {
  const reached = status === "REJECTED" ? 2 : STEPS.indexOf(status);
  return (
    <ol className="mt-2 flex flex-wrap items-center gap-1 text-[11px]" aria-label="Status">
      {STEPS.map((step, i) => {
        const rejectedHere = status === "REJECTED" && i === 2;
        const done = i <= reached;
        return (
          <li key={step} className="flex items-center gap-1">
            <span
              className={`rounded-full px-2 py-0.5 font-semibold ${
                rejectedHere ? "bg-red-100 text-red-800" : done ? "bg-brand text-white" : "bg-stone-100 text-stone-500 dark:bg-stone-800"
              }`}
              aria-current={i === reached ? "step" : undefined}
            >
              {rejectedHere ? STEP_LABEL.REJECTED : STEP_LABEL[step]}
            </span>
            {i < STEPS.length - 1 && <span className="text-stone-300" aria-hidden>→</span>}
          </li>
        );
      })}
    </ol>
  );
}

function ProfileForm({ profile, onSaved }: { profile: Profile | null; onSaved: (p: Profile) => void }) {
  const [form, setForm] = useState({
    displayName: profile?.displayName ?? "",
    displayNameHi: profile?.displayNameHi ?? "",
    district: profile?.district ?? "",
    bio: profile?.bio ?? "",
    languages: profile?.languages.join(", ") ?? "Hindi",
    beats: profile?.beats.join(", ") ?? "",
  });
  const [message, setMessage] = useState("");
  const split = (v: string) => v.split(",").map((s) => s.trim()).filter(Boolean);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    const res = await fetch("/api/correspondent/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, displayNameHi: form.displayNameHi || null, languages: split(form.languages), beats: split(form.beats) }),
    });
    const json = await res.json();
    if (!res.ok) return setMessage(json.error ?? "Could not save");
    onSaved(json.profile);
    setMessage("Profile saved.");
  }

  return (
    <form onSubmit={save} className="grid gap-3 rounded-xl border bg-white p-5 text-sm shadow-sm dark:border-stone-700 dark:bg-stone-900 sm:grid-cols-2">
      <label className="block">
        <span className="font-medium">Name (as shown on stories)</span>
        <input required className="input-brand mt-1 w-full" value={form.displayName} onChange={(e) => setForm({ ...form, displayName: e.target.value })} />
      </label>
      <label className="block">
        <span className="font-medium">नाम (हिंदी)</span>
        <input className="input-brand mt-1 w-full" value={form.displayNameHi} onChange={(e) => setForm({ ...form, displayNameHi: e.target.value })} />
      </label>
      <label className="block">
        <span className="font-medium">Home district</span>
        <DistrictSelect className="input-brand mt-1 w-full" value={form.district || null} placeholder="Choose district" onChange={(d) => setForm({ ...form, district: d ?? "" })} />
      </label>
      <label className="block">
        <span className="font-medium">Languages (comma separated)</span>
        <input className="input-brand mt-1 w-full" value={form.languages} onChange={(e) => setForm({ ...form, languages: e.target.value })} />
      </label>
      <label className="block sm:col-span-2">
        <span className="font-medium">Beats (comma separated)</span>
        <input className="input-brand mt-1 w-full" placeholder="Agriculture, Health, Floods" value={form.beats} onChange={(e) => setForm({ ...form, beats: e.target.value })} />
      </label>
      <label className="block sm:col-span-2">
        <span className="font-medium">Short bio</span>
        <textarea rows={3} className="input-brand mt-1 w-full" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
      </label>
      <div className="flex items-center gap-3 sm:col-span-2">
        <button type="submit" disabled={!form.district} className="btn-brand px-5 py-2 disabled:opacity-60">
          {profile ? "Update profile" : "Create profile"}
        </button>
        {message && <span className="text-stone-600">{message}</span>}
      </div>
    </form>
  );
}

export default function CorrespondentPage() {
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [profileLoaded, setProfileLoaded] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [form, setForm] = useState(EMPTY_STORY);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadDrafts() {
    const res = await fetch("/api/correspondent/drafts");
    if (res.ok) setDrafts((await res.json()).data ?? []);
  }

  useEffect(() => {
    void loadDrafts();
    void fetch("/api/correspondent/profile")
      .then((r) => (r.ok ? r.json() : { profile: null }))
      .then((j) => {
        setProfile(j.profile);
        setProfileLoaded(true);
        if (j.profile) setForm((f) => ({ ...f, district: j.profile.district }));
      });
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
          language: form.language || undefined,
          imageUrl: form.imageUrl || undefined,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setMessage(json.error ?? "Submit failed");
        return;
      }
      setMessage("Report submitted — the agents have checked it and it is waiting for an editor.");
      setForm({ ...EMPTY_STORY, district: profile?.district ?? "" });
      void loadDrafts();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Digital correspondent desk</h1>
          <p className="mt-1 text-sm text-stone-600">
            File stories from your district. Agents tag the district and category, then an editor signs off before anything goes live.
          </p>
        </div>
        {profile && (
          <Link href={`/correspondents/${profile.slug}`} className="text-sm font-semibold text-brand">
            View public profile →
          </Link>
        )}
      </div>

      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-bold">Your profile</h2>
          {profile && !editingProfile && (
            <button type="button" className="text-sm font-semibold text-brand" onClick={() => setEditingProfile(true)}>
              Edit
            </button>
          )}
        </div>
        {profileLoaded && (!profile || editingProfile) ? (
          <ProfileForm
            profile={profile}
            onSaved={(p) => {
              setProfile(p);
              setEditingProfile(false);
              setForm((f) => ({ ...f, district: f.district || p.district }));
            }}
          />
        ) : profile ? (
          <div className="rounded-xl border bg-white p-4 text-sm dark:border-stone-700 dark:bg-stone-900">
            <p className="font-semibold">
              {profile.displayName} · 📍 {profile.district}{" "}
              <span className={`ml-1 rounded px-1.5 py-0.5 text-xs font-bold ${profile.status === "VERIFIED" ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}`}>
                {profile.status === "VERIFIED" ? "Verified" : profile.status === "PENDING" ? "Awaiting editor verification" : "Suspended"}
              </span>
            </p>
            <p className="mt-1 text-stone-600">{profile.languages.join(", ")} · {profile.beats.join(", ")}</p>
          </div>
        ) : null}
      </section>

      <form onSubmit={submit} className="space-y-4 rounded-xl border bg-white p-6 shadow-sm dark:border-stone-700 dark:bg-stone-900">
        <h2 className="font-bold">New report</h2>
        <label className="block text-sm">
          <span className="font-medium">Headline (English)</span>
          <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-brand mt-1 w-full" />
        </label>
        <label className="block text-sm">
          <span className="font-medium">Headline (Hindi, optional)</span>
          <input value={form.titleHindi} onChange={(e) => setForm({ ...form, titleHindi: e.target.value })} className="input-brand mt-1 w-full" />
        </label>
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block text-sm">
            <span className="font-medium">District</span>
            <DistrictSelect className="input-brand mt-1 w-full" value={form.district || null} placeholder="Auto-detect" onChange={(d) => setForm({ ...form, district: d ?? "" })} />
          </label>
          <label className="block text-sm">
            <span className="font-medium">Category</span>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-brand mt-1 w-full">
              <option value="">Auto-detect</option>
              {NEWS_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            <span className="font-medium">Language of report</span>
            <select value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })} className="input-brand mt-1 w-full">
              {REPORT_LANGUAGES.map((l) => (
                <option key={l} value={l}>{l}</option>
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
            className="input-brand mt-1 w-full"
            placeholder="What happened, where (block / village), who said what, why it matters…"
          />
          <span className="text-xs text-stone-500">{form.body.length} characters</span>
        </label>
        <label className="block text-sm">
          <span className="font-medium">Photo link (optional, https)</span>
          <input type="url" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} className="input-brand mt-1 w-full" placeholder="https://…" />
        </label>
        <button type="submit" disabled={loading} className="btn-brand px-6 py-2.5 disabled:opacity-60">
          {loading ? "Submitting…" : "Submit for review"}
        </button>
        {message && <p className="text-sm text-stone-700" role="status">{message}</p>}
      </form>

      {drafts.length > 0 && (
        <section>
          <h2 className="font-bold">Your submissions</h2>
          <ul className="mt-3 space-y-2">
            {drafts.map((d) => (
              <li key={d.id} className="rounded-lg border bg-white px-4 py-3 text-sm dark:border-stone-700 dark:bg-stone-900">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="font-semibold">{d.title}</p>
                  {d.articleSlug && (
                    <Link href={`/news/${d.articleSlug}`} className="text-xs font-semibold text-brand">
                      Read live story →
                    </Link>
                  )}
                </div>
                <p className="text-xs text-stone-500">
                  {d.district ?? "District pending"} · {d.category ?? "—"} · {d.language ?? "—"} · {new Date(d.createdAt).toLocaleString("en-IN")}
                  {d.agentScore != null && ` · agent score ${d.agentScore.toFixed(2)}`}
                </p>
                <Timeline status={d.status} />
                {d.agentNotes && (
                  <details className="mt-2 text-xs text-stone-600">
                    <summary className="cursor-pointer">Agent notes</summary>
                    <pre className="mt-1 whitespace-pre-wrap font-sans">{d.agentNotes}</pre>
                  </details>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
