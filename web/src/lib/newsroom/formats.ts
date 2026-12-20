import type { Prisma } from "@prisma/client";
import { KIDS_HIDDEN_CATEGORIES } from "@/lib/experience";
import { DISTRICT_INFO } from "@/lib/geo";
import { SITE_DOMAIN } from "@/lib/brand";
import { UNKNOWN_DISTRICT } from "@/lib/agents/north-bihar";
import { glossaryFor } from "@/lib/newsroom/glossary";
import { checkGrounding } from "@/lib/newsroom/grounding";
import { configuredRewriter, type Rewriter } from "@/lib/newsroom/llm";
import { detectSensitive } from "@/lib/newsroom/sensitivity";
import { splitSentences, wordCount } from "@/lib/newsroom/text";

/** Reader formats generated once at publish time and stored on the article. */
export type ArticleFormats = {
  version: 1;
  /** "extractive", or "llm:<model>" when a grounded rewrite was used */
  generatedBy: string;
  language: "hi" | "en";
  keyFacts: string[];
  /** Null for stories kids mode should not simplify */
  kids: { text: string; words: { term: string; meaning: string }[] } | null;
  audio: { script: string; seconds: number };
  video: { scenes: { label: string; text: string; seconds: number }[] };
};

export type FormatInput = {
  title: string;
  /** Everything we know from the source, used for facts and grounding */
  sourceText: string;
  /** The published brief (or full text for official and correspondent stories) */
  brief: string;
  district: string;
  category: string;
  publisher: string;
};

const WORDS_PER_SECOND = 2.3;
const KIDS_MAX_WORDS = 22;
const AUDIO_MAX_WORDS = 110;

function languageOf(text: string): "hi" | "en" {
  const letters = text.replace(/[^\p{L}]/gu, "");
  const devanagari = letters.replace(/[^\u0900-\u097F]/g, "").length;
  return letters.length && devanagari / letters.length > 0.3 ? "hi" : "en";
}

function districtLabel(district: string, language: "hi" | "en"): string | null {
  if (district === UNKNOWN_DISTRICT) return language === "hi" ? "उत्तर बिहार" : "North Bihar";
  const info = DISTRICT_INFO.find((d) => d.name === district);
  if (!info) return null;
  return language === "hi" ? info.nameHi.replace(/\s*\(.*\)/, "") : info.name;
}

function seconds(text: string): number {
  return Math.max(2, Math.round(wordCount(text) / WORDS_PER_SECOND));
}

function capWords(sentences: string[], max: number): string[] {
  const out: string[] = [];
  let words = 0;
  for (const s of sentences) {
    if (words + wordCount(s) > max) break;
    out.push(s);
    words += wordCount(s);
  }
  return out;
}

function keyFactsOf(sourceText: string): string[] {
  return splitSentences(sourceText)
    .filter((s) => /[0-9०-९]/.test(s) && s.length <= 200)
    .slice(0, 3);
}

function kidsTextOf(input: FormatInput): string | null {
  const shortOnes = splitSentences(`${input.brief} ${input.sourceText}`)
    .filter((s, i, all) => wordCount(s) <= KIDS_MAX_WORDS && all.indexOf(s) === i)
    .slice(0, 3);
  return shortOnes.length ? shortOnes.join(" ") : null;
}

/** Extractive formats: every sentence comes from the source; templates only add attribution and framing. */
export function buildFormats(input: FormatInput): ArticleFormats {
  const language = languageOf(`${input.title} ${input.brief}`);
  const hi = language === "hi";
  const place = districtLabel(input.district, language);
  const keyFacts = keyFactsOf(input.sourceText);
  const briefSentences = splitSentences(input.brief);

  const kidsSafe =
    !KIDS_HIDDEN_CATEGORIES.includes(input.category) && detectSensitive(`${input.title} ${input.sourceText}`).length === 0;
  const kidsText = kidsSafe ? kidsTextOf(input) : null;
  const kids = kidsText
    ? {
        text: kidsText,
        words: glossaryFor(`${input.title} ${kidsText}`).map((g) => ({ term: g.term, meaning: hi ? g.hi : g.en })),
      }
    : null;

  const intro = hi ? `नॉर्थ बिहार नाउ।${place ? ` ${place} से ख़बर।` : ""}` : `North Bihar Now.${place ? ` From ${place}.` : ""}`;
  const credit = hi ? `यह जानकारी ${input.publisher} की रिपोर्ट पर आधारित है।` : `This is based on reporting by ${input.publisher}.`;
  const spoken = capWords(briefSentences, AUDIO_MAX_WORDS);
  const audioScript = [intro, `${input.title}${hi ? "।" : "."}`, ...spoken, credit].join(" ");

  const factScenes = (keyFacts.length ? keyFacts : briefSentences).slice(0, 3);
  const scenes = [
    { label: hi ? "शुरुआत" : "Hook", text: input.title, seconds: 3 },
    ...factScenes.map((text, i) => ({ label: hi ? `तथ्य ${i + 1}` : `Fact ${i + 1}`, text, seconds: Math.max(4, seconds(text)) })),
    { label: hi ? "स्रोत" : "Source", text: hi ? `स्रोत: ${input.publisher}` : `Source: ${input.publisher}`, seconds: 3 },
    { label: hi ? "अंत" : "Close", text: hi ? `पूरी ख़बर: ${SITE_DOMAIN}` : `Full story: ${SITE_DOMAIN}`, seconds: 2 },
  ];

  return {
    version: 1,
    generatedBy: "extractive",
    language,
    keyFacts,
    kids,
    audio: { script: audioScript, seconds: seconds(audioScript) },
    video: { scenes },
  };
}

/**
 * Builds formats, then — if an LLM is configured — tries a simpler kids version and keeps it only when the
 * grounding check passes. Without a key, or on any failure, the extractive version stands.
 */
export async function draftFormats(input: FormatInput, rewriter: Rewriter | null = configuredRewriter()): Promise<ArticleFormats> {
  const formats = buildFormats(input);
  if (!rewriter || !formats.kids) return formats;
  const rewritten = await rewriter.rewrite("kids", `${input.title}\n\n${input.brief}`, formats.language);
  if (!rewritten || !checkGrounding(rewritten, `${input.title} ${input.sourceText}`).grounded) return formats;
  return {
    ...formats,
    generatedBy: `llm:${rewriter.model}`,
    kids: { ...formats.kids, text: rewritten },
  };
}

export function parseFormats(value: Prisma.JsonValue | null | undefined): ArticleFormats | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const v = value as Record<string, unknown>;
  if (v.version !== 1 || !v.audio || !v.video || !Array.isArray(v.keyFacts)) return null;
  return value as unknown as ArticleFormats;
}
