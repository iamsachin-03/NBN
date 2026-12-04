"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLocale } from "@/contexts/LocaleContext";
import { CULTURE_UI, type Bi, type CultureImage } from "@/data/culture-atlas";

export function usePick() {
  const { locale } = useLocale();
  return (b: Bi) => (locale === "hi" ? b.hi : b.en);
}

export function AiImage({
  image,
  sizes,
  priority = false,
  className = "",
  fill = false,
}: {
  image: CultureImage;
  sizes: string;
  priority?: boolean;
  className?: string;
  fill?: boolean;
}) {
  const pick = usePick();
  return (
    <figure className={`culture-figure ${fill ? "culture-figure--fill" : ""} ${className}`}>
      {fill ? (
        <Image src={image.src} alt={pick(image.alt)} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <Image src={image.src} alt={pick(image.alt)} width={image.width} height={image.height} sizes={sizes} priority={priority} className="h-auto w-full" />
      )}
      <figcaption className="culture-ai-chip">✦ {pick(CULTURE_UI.aiLabel)}</figcaption>
    </figure>
  );
}

/** Uses the browser's speech synthesis; hidden when unsupported. */
export function ReadAloud({ text, className = "" }: { text: string; className?: string }) {
  const { locale } = useLocale();
  const pick = usePick();
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    setSupported(typeof window !== "undefined" && "speechSynthesis" in window);
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  if (!supported) return null;

  function toggle() {
    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = locale === "hi" ? "hi-IN" : "en-IN";
    u.rate = 0.92;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setSpeaking(true);
    synth.speak(u);
  }

  return (
    <button type="button" onClick={toggle} aria-pressed={speaking} className={`culture-listen ${className}`}>
      <span aria-hidden>{speaking ? "■" : "🔊"}</span> {pick(speaking ? CULTURE_UI.stop : CULTURE_UI.listen)}
    </button>
  );
}

/** Fades content in as it scrolls into view; CSS disables motion for elder mode and reduced-motion. */
export function Reveal({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} id={id} className={`culture-reveal ${visible ? "is-visible" : ""} ${className}`}>
      {children}
    </section>
  );
}

export function SourceChip({ source, url }: { source: string; url?: string }) {
  const pick = usePick();
  return (
    <span className="text-xs text-stone-500 dark:text-stone-400">
      {pick(CULTURE_UI.source)}:{" "}
      {url ? (
        <a href={url} target="_blank" rel="noopener noreferrer" className="underline">
          {source}
        </a>
      ) : (
        source
      )}
    </span>
  );
}
