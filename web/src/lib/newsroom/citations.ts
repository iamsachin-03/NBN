import type { Prisma, VerificationLevel } from "@prisma/client";
import { distinctPublishers } from "@/lib/newsroom/publishers";

export type Citation = { publisher: string; url: string; title?: string };

export function parseCitations(value: Prisma.JsonValue | null | undefined): Citation[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((c) =>
    c && typeof c === "object" && !Array.isArray(c) && typeof c.publisher === "string" && typeof c.url === "string"
      ? [{ publisher: c.publisher, url: c.url, ...(typeof c.title === "string" ? { title: c.title } : {}) }]
      : []
  );
}

/** Adds citations not already present (same URL, or same outlet). */
export function mergeCitations(existing: Citation[], incoming: Citation[]): Citation[] {
  const merged = [...existing];
  for (const c of incoming) {
    const outlet = distinctPublishers([c.publisher])[0];
    if (merged.some((m) => m.url === c.url || distinctPublishers([m.publisher])[0] === outlet)) continue;
    merged.push(c);
  }
  return merged;
}

/**
 * Official and editor-checked labels are never downgraded or upgraded by automation; a single-source story
 * becomes corroborated once a second independent outlet reports it.
 */
export function verificationFor(current: VerificationLevel, citations: Citation[]): VerificationLevel {
  switch (current) {
    case "OFFICIAL_SOURCE":
    case "EDITOR_VERIFIED":
    case "CORROBORATED":
      return current;
    case "SINGLE_SOURCE":
      return distinctPublishers(citations.map((c) => c.publisher)).length >= 2 ? "CORROBORATED" : current;
    default: {
      const unhandled: never = current;
      return unhandled;
    }
  }
}

export function isVerifiedLevel(level: VerificationLevel): boolean {
  return level === "OFFICIAL_SOURCE" || level === "EDITOR_VERIFIED";
}
