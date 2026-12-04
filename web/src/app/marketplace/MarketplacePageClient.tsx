"use client";

import { useEffect, useMemo, useState } from "react";
import { RegionFilterBar } from "@/components/regions/RegionFilterBar";
import { DISTRICTS } from "@/lib/constants";
import type { District, MarketplaceListing } from "@/lib/types";
import { StaticSectionNotice } from "@/components/ContentFeedMeta";
import { DirectoryPostedAt } from "@/components/ContentTimestamp";
import { SegmentBadge } from "@/components/SegmentBadge";
import { EmptyState } from "@/components/EmptyState";
import { useLocale } from "@/contexts/LocaleContext";

type MarketFilter =
  | "all"
  | "agriculture"
  | "crafts"
  | "vehicles"
  | "livestock"
  | "electronics";

const FILTERS: { id: MarketFilter; label: string; emoji: string }[] = [
  { id: "all", label: "All", emoji: "📦" },
  { id: "agriculture", label: "Agri Products", emoji: "🌿" },
  { id: "crafts", label: "Art & Crafts", emoji: "🎨" },
  { id: "vehicles", label: "Vehicles", emoji: "🛵" },
  { id: "livestock", label: "Livestock", emoji: "🐄" },
];

export function MarketplacePageClient({
  initialListings,
}: {
  initialListings: MarketplaceListing[];
}) {
  const { t, f } = useLocale();
  const [listings, setListings] = useState(initialListings);
  useEffect(() => setListings(initialListings), [initialListings]);
  const [cat, setCat] = useState<MarketFilter>("all");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: "",
    category: "agriculture",
    price: "",
    district: "Muzaffarpur" as District,
    seller: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const items = useMemo(() => {
    return listings.filter((m) => {
      if (cat !== "all" && m.category !== cat) return false;
      if (search && !m.title.toLowerCase().includes(search.toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [listings, cat, search]);

  async function submitListing() {
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/marketplace", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? "Failed to add listing");
        return;
      }
      setListings((prev) => [json.data, ...prev]);
      setShowForm(false);
      setForm({
        title: "",
        category: "agriculture",
        price: "",
        district: "Muzaffarpur",
        seller: "",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <SegmentBadge variant="marketplace" label={t.segmentBadges.bazaar} />
        <h1 className="text-xl font-bold text-stone-900 dark:text-stone-100">
          NBN Bazaar
        </h1>
      </div>
      <StaticSectionNotice section="marketplace" />
      <RegionFilterBar />
      <input
        type="search"
        placeholder="Search marketplace..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
      />

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setCat(opt.id)}
            className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition ${
              cat === opt.id
                ? "bg-brand text-white"
                : "border border-stone-300 text-stone-700 hover:bg-stone-50 dark:border-stone-600 dark:text-stone-200 dark:hover:bg-stone-800"
            }`}
          >
            <span aria-hidden>{opt.emoji}</span>
            {opt.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((m) => (
          <article
            key={m.id}
            className="rounded-xl border border-gray-200 bg-white p-5 text-center shadow-sm transition hover:shadow-md"
          >
            <span className="text-4xl" aria-hidden>{m.imageEmoji}</span>
            <h3 className="mt-3 text-sm font-semibold text-gray-800">{m.title}</h3>
            <p className="mt-1 text-xl font-bold text-brand">{m.price}</p>
            <p className="text-xs text-gray-500">{m.district}</p>
            {m.postedAt && <DirectoryPostedAt postedAt={m.postedAt} />}
            <button
              type="button"
              className="mt-4 w-full rounded-lg border border-brand py-2 text-sm font-semibold text-brand hover:bg-brand-light"
            >
              Contact seller
            </button>
          </article>
        ))}
      </div>

      {items.length === 0 && (
        <EmptyState icon="🛒" title={f.empty.noListingsTitle} body={f.empty.noListingsBody} />
      )}

      <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-6">
        {!showForm ? (
          <div className="text-center">
            <p className="font-semibold text-gray-800">List your product free</p>
            <p className="mt-1 text-sm text-gray-600">
              Free listings for early sellers in North Bihar
            </p>
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="mt-3 rounded-lg bg-brand px-5 py-2 text-sm font-bold text-white"
            >
              Add listing
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <h3 className="font-bold text-gray-900">New listing</h3>
            <input
              className="w-full input-brand"
              placeholder="Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                className="input-brand"
                placeholder="Price (e.g. ₹500)"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
              <select
                className="input-brand"
                value={form.district}
                onChange={(e) =>
                  setForm({ ...form, district: e.target.value as District })
                }
              >
                {DISTRICTS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <input
              className="w-full input-brand"
              placeholder="Seller name (optional)"
              value={form.seller}
              onChange={(e) => setForm({ ...form, seller: e.target.value })}
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
              type="button"
              disabled={submitting}
              onClick={() => void submitListing()}
              className="rounded-lg bg-brand px-5 py-2 text-sm font-bold text-white disabled:opacity-60"
            >
              {submitting ? "Publishing…" : "Publish listing"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
