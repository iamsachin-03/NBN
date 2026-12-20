"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/contexts/LocaleContext";

/** Reads a script aloud with the browser's own speech engine — no server, no key, works offline once loaded. */
export function ListenButton({ script, language, large }: { script: string; language: "hi" | "en"; large?: boolean }) {
  const { f } = useLocale();
  const [supported, setSupported] = useState(true);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    setSupported(typeof window !== "undefined" && "speechSynthesis" in window);
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  function toggle() {
    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(script);
    utterance.lang = language === "hi" ? "hi-IN" : "en-IN";
    utterance.rate = large ? 0.85 : 0.95;
    const voice = synth.getVoices().find((v) => v.lang.toLowerCase().startsWith(utterance.lang.toLowerCase().slice(0, 2)));
    if (voice) utterance.voice = voice;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    synth.cancel();
    synth.speak(utterance);
    setSpeaking(true);
  }

  if (!supported) return <p className="text-xs text-stone-500">{f.newsroom.listenUnavailable}</p>;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={speaking}
      className={`inline-flex items-center gap-2 rounded-full border-2 border-brand font-semibold text-brand transition hover:bg-brand hover:text-white ${
        large ? "px-6 py-3 text-lg" : "px-4 py-1.5 text-sm"
      } ${speaking ? "bg-brand text-white" : ""}`}
    >
      <span aria-hidden>{speaking ? "■" : "🔊"}</span>
      {speaking ? f.newsroom.stop : f.newsroom.listen}
    </button>
  );
}
