"use client";

import { useState } from "react";
import type { AdTier } from "@/lib/types";
import { SITE_NAME } from "@/lib/brand";
import { SegmentBadge } from "@/components/SegmentBadge";
import { useLocale } from "@/contexts/LocaleContext";

declare global {
  interface Window {
    Razorpay?: new (opts: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

function formatINR(n: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

export function AdvertisePageClient({ tiers }: { tiers: AdTier[] }) {
  const { t } = useLocale();
  const [selectedTier, setSelectedTier] = useState(tiers[0]?.id ?? "");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [goals, setGoals] = useState("");
  const [district, setDistrict] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submitEnquiry() {
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/ads/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, tierId: selectedTier, goals }),
      });
      if (res.ok) {
        setMessage("Enquiry submitted — our team will call you within 24 hours.");
        setName("");
        setPhone("");
        setGoals("");
      } else {
        setMessage("Could not submit enquiry. Try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  async function payNow(tierId: string) {
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/ads/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tierId, district: district || undefined }),
      });
      const data = await res.json();

      if (data.demo) {
        setMessage(
          `Demo mode: ${formatINR(data.amount)} for tier. Add Razorpay keys to enable checkout.`
        );
        return;
      }

      if (!data.orderId || !data.keyId) {
        setMessage("Payment setup incomplete.");
        return;
      }

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      document.body.appendChild(script);
      await new Promise((resolve) => {
        script.onload = resolve;
      });

      const rzp = new window.Razorpay!({
        key: data.keyId,
        amount: data.amount * 100,
        currency: "INR",
        name: SITE_NAME,
        description: `Ad campaign — ${tierId}`,
        order_id: data.orderId,
        handler: () => {
          setMessage("Payment successful! Campaign activates after verification.");
        },
      });
      rzp.open();
    } catch {
      setMessage("Payment could not be started.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="rounded-xl bg-brand p-6 text-white shadow-lg md:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <SegmentBadge variant="ads" label={t.segmentBadges.ads} />
        </div>
        <h1 className="mt-3 text-2xl font-bold md:text-3xl">NBN Ads — {SITE_NAME}</h1>
        <p className="mt-2 text-orange-100">
          Reach North Bihar audiences across news, jobs, and marketplace — hyperlocal, targeted, clearly labelled.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tiers.map((tier) => (
          <article
            key={tier.id}
            className={`rounded-xl border bg-white p-5 shadow-sm ${
              tier.highlighted
                ? "border-brand ring-2 ring-brand/20"
                : "border-gray-200"
            }`}
          >
            {tier.badge && (
              <span className="rounded bg-brand px-2 py-0.5 text-[10px] font-bold text-white">
                {tier.badge}
              </span>
            )}
            <h3 className="mt-2 font-bold text-gray-900">{tier.name}</h3>
            <p className="mt-1 text-xs text-gray-500">{tier.placement}</p>
            <p className="mt-3 text-2xl font-bold text-brand">
              {formatINR(tier.price)}
              <span className="text-sm font-normal text-gray-500">
                /{tier.pricePeriod}
              </span>
            </p>
            <ul className="mt-3 space-y-1.5 text-xs text-gray-600">
              {tier.features.map((f) => (
                <li key={f} className="flex gap-1.5">
                  <span className="text-emerald-600">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <button
              type="button"
              disabled={loading}
              onClick={() => payNow(tier.id)}
              className="mt-4 w-full rounded-lg border border-brand py-2 text-sm font-bold text-brand hover:bg-brand-light disabled:opacity-60"
            >
              Pay now
            </button>
          </article>
        ))}
      </div>

      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900">Get a Quote</h2>
        <form
          className="mt-4 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            void submitEnquiry();
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Your name / organisation</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                placeholder="e.g. Gramin Bank Muzaffarpur"
              />
            </label>
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Phone / WhatsApp</span>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                placeholder="+91 98xxx xxxxx"
              />
            </label>
          </div>
          <label className="block text-sm">
            <span className="font-medium text-gray-700">Select ad format</span>
            <select
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              value={selectedTier}
              onChange={(e) => setSelectedTier(e.target.value)}
            >
              {tiers.map((t) => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            <span className="font-medium text-gray-700">Target district (optional)</span>
            <input
              type="text"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              placeholder="e.g. Muzaffarpur"
            />
          </label>
          <label className="block text-sm">
            <span className="font-medium text-gray-700">Campaign goals</span>
            <textarea
              rows={3}
              value={goals}
              onChange={(e) => setGoals(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              placeholder="Target district, duration, product..."
            />
          </label>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-brand py-3 text-sm font-bold text-white hover:bg-brand-dark disabled:opacity-60"
          >
            Submit Enquiry
          </button>
        </form>
        {message && (
          <p className="mt-4 text-sm text-gray-700">{message}</p>
        )}
      </section>
    </div>
  );
}
