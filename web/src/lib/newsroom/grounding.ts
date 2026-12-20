import { titleTokens } from "@/lib/newsroom/text";

const DEVANAGARI_DIGITS = "०१२३४५६७८९";

function numbersIn(text: string): string[] {
  const ascii = text.replace(/[०-९]/g, (d) => String(DEVANAGARI_DIGITS.indexOf(d)));
  return [...new Set(ascii.match(/\d[\d,.]*/g)?.map((n) => n.replace(/[,.]+$/, "").replace(/,/g, "")) ?? [])];
}

function namesIn(text: string): string[] {
  return [...new Set(text.match(/\b[A-Z][a-zA-Z]{2,}\b/g) ?? [])];
}

export type GroundingResult = { grounded: boolean; problems: string[] };

/**
 * A generated draft may rephrase, never add. Every number and Latin proper name must appear in the source,
 * and at least 85% of its meaningful words must too — so a model cannot introduce a person, place,
 * amount or claim the reporting did not contain.
 */
export function checkGrounding(draft: string, source: string): GroundingResult {
  const problems: string[] = [];
  const sourceNumbers = new Set(numbersIn(source));
  for (const n of numbersIn(draft)) if (!sourceNumbers.has(n)) problems.push(`number ${n} not in source`);
  const sourceLower = source.toLowerCase();
  for (const name of namesIn(draft)) if (!sourceLower.includes(name.toLowerCase())) problems.push(`name ${name} not in source`);
  const sourceTokens = new Set(titleTokens(source));
  const draftTokens = titleTokens(draft);
  if (draftTokens.length > 0) {
    const covered = draftTokens.filter((t) => sourceTokens.has(t)).length / draftTokens.length;
    if (covered < 0.85) problems.push(`only ${Math.round(covered * 100)}% of words come from the source`);
  }
  return { grounded: problems.length === 0, problems };
}
