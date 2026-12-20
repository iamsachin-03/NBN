import { splitSentences, titleTokens, jaccard } from "@/lib/newsroom/text";

const BRIEF_TARGET = 220;
const BRIEF_MAX = 450;
const BRIEF_SENTENCES = 3;

function truncateAtWord(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ") > 0 ? cut.lastIndexOf(" ") : max)}…`;
}

/**
 * Our own short brief of a source story: its opening sentences, verbatim, up to ~3 sentences.
 * Extractive by design — nothing is added that the source did not say. Sentences that only restate the
 * headline are skipped.
 */
export function buildBrief(title: string, body: string): string {
  const titleSet = titleTokens(title);
  const picked: string[] = [];
  for (const sentence of splitSentences(body)) {
    if (jaccard(titleTokens(sentence), titleSet) >= 0.8) continue;
    picked.push(sentence);
    if (picked.length >= BRIEF_SENTENCES || picked.join(" ").length >= BRIEF_TARGET) break;
  }
  let brief = "";
  for (const sentence of picked) {
    const next = brief ? `${brief} ${sentence}` : sentence;
    if (next.length > BRIEF_MAX) break;
    brief = next;
  }
  return brief || (picked[0] ? truncateAtWord(picked[0], BRIEF_MAX) : "");
}

export function excerptOf(brief: string, fallback: string): string {
  const first = splitSentences(brief)[0] ?? brief;
  return truncateAtWord(first || fallback, 280);
}
