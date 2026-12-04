"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/contexts/LocaleContext";
import { absoluteUrl } from "@/lib/seo";

const LABELS = {
  hi: { share: "शेयर करें", whatsapp: "WhatsApp पर भेजें", copy: "लिंक कॉपी करें", copied: "लिंक कॉपी हो गया" },
  en: { share: "Share", whatsapp: "Send on WhatsApp", copy: "Copy link", copied: "Link copied" },
} as const;

export function ShareBar({ path, title }: { path: string; title: string }) {
  const { locale } = useLocale();
  const labels = LABELS[locale];
  const [url, setUrl] = useState(() => absoluteUrl(path));
  const [canNativeShare, setCanNativeShare] = useState(false);
  const [copied, setCopied] = useState(false);

  // Shares the address the reader is on (preview, LAN or production) rather than the configured site URL.
  useEffect(() => {
    setUrl(new URL(path, window.location.origin).toString());
    setCanNativeShare(typeof navigator.share === "function");
  }, [path]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const button = "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-semibold transition";
  return (
    <div className="flex flex-wrap items-center gap-2" aria-label={labels.share}>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`${button} border-green-600 bg-green-600 text-white hover:bg-green-700`}
      >
        {labels.whatsapp}
      </a>
      {canNativeShare && (
        <button
          type="button"
          onClick={() => void navigator.share({ title, url }).catch(() => undefined)}
          className={`${button} border-brand text-brand hover:bg-brand/10`}
        >
          {labels.share}
        </button>
      )}
      <button type="button" onClick={() => void copy()} className={`${button} border-gray-300 text-gray-700 hover:bg-gray-100`}>
        {copied ? labels.copied : labels.copy}
      </button>
      <span className="sr-only" aria-live="polite">{copied ? labels.copied : ""}</span>
    </div>
  );
}
