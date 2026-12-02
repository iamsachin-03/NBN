"use client";

import { useEffect, useState } from "react";

export function PrototypeToggle() {
  const [enabled, setEnabled] = useState(false);
  const [canToggle, setCanToggle] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/prototype")
      .then((r) => r.json())
      .then((data) => {
        setEnabled(Boolean(data.enabled));
        setCanToggle(Boolean(data.canToggle));
      })
      .catch(() => {});
  }, []);

  if (!canToggle) return null;

  async function toggle() {
    setLoading(true);
    try {
      const res = await fetch("/api/prototype", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enabled: !enabled }),
      });
      if (res.ok) {
        window.location.reload();
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={() => void toggle()}
      disabled={loading}
      className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
        enabled
          ? "bg-amber-100 text-amber-900 ring-1 ring-amber-300 dark:bg-amber-950/60 dark:text-amber-200 dark:ring-amber-700"
          : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-stone-800 dark:text-stone-300 dark:hover:bg-stone-700"
      }`}
      title="Switch between live database content and sample prototype data"
    >
      {enabled ? "Sample content ✓" : "Use sample content"}
    </button>
  );
}
