"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/contexts/LocaleContext";

export function PrototypeToggle() {
  const { f } = useLocale();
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
    <div className="border-t border-stone-200 pt-3 dark:border-stone-700">
      <p className="mb-1 text-xs font-bold uppercase tracking-wide text-stone-500">{f.menu.preview}</p>
      <label className="flex cursor-pointer items-start gap-2 font-medium">
        <input
          type="checkbox"
          className="mt-0.5 h-5 w-5 accent-current"
          checked={enabled}
          disabled={loading}
          onChange={() => void toggle()}
        />
        <span>
          {f.menu.sampleContent}
          <span className="block text-xs font-normal text-stone-500">{f.menu.sampleHint}</span>
        </span>
      </label>
    </div>
  );
}
