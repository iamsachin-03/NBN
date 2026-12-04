import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { HERITAGE_SITES, HISTORY_ERAS, HISTORY_QUIZ, TIMELINE, allHistorySources, getEra, sitesForDistrict } from "@/data/history-atlas";
import { NORTH_BIHAR_DISTRICT_NAMES } from "@/lib/geo";

const filled = (b: { en: string; hi: string }) => b.en.trim().length > 0 && b.hi.trim().length > 0;

describe("history atlas content", () => {
  it("gives every era bilingual chapters, each with a kids version and a sourced fact", () => {
    for (const era of HISTORY_ERAS) {
      expect(era.chapters.length, era.id).toBeGreaterThanOrEqual(2);
      expect(era.sources.length, era.id).toBeGreaterThan(0);
      for (const c of era.chapters) {
        expect(filled(c.title) && filled(c.body) && filled(c.kids), `${era.id}/${c.id}`).toBe(true);
        expect(c.fact?.source, `${era.id}/${c.id}`).toBeTruthy();
      }
    }
  });

  it("ships an image file for every era", () => {
    for (const era of HISTORY_ERAS) {
      expect(existsSync(join(process.cwd(), "public", era.image.src)), era.image.src).toBe(true);
    }
  });

  it("keeps ids unique", () => {
    for (const list of [HISTORY_ERAS, TIMELINE, HERITAGE_SITES, HISTORY_QUIZ]) {
      const ids = list.map((x) => x.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("links timeline events and sites to known eras and districts", () => {
    for (const t of TIMELINE) expect(getEra(t.era), t.id).toBeDefined();
    const districts = new Set<string>(NORTH_BIHAR_DISTRICT_NAMES);
    for (const s of HERITAGE_SITES) {
      expect(getEra(s.era), s.id).toBeDefined();
      if (s.district !== null) expect(districts.has(s.district), s.id).toBe(true);
    }
    for (const e of HISTORY_ERAS) for (const d of e.districts) expect(districts.has(d), `${e.id}/${d}`).toBe(true);
  });

  it("filters sites by district and leaves context sites out", () => {
    expect(sitesForDistrict("Vaishali").every((s) => s.district === "Vaishali")).toBe(true);
    expect(sitesForDistrict(null).some((s) => s.district === null)).toBe(false);
  });

  it("has quiz answers that point at a real option", () => {
    for (const q of HISTORY_QUIZ) expect(q.options[q.answer], q.id).toBeDefined();
  });

  it("collects every cited source once, with https links", () => {
    const sources = allHistorySources();
    expect(new Set(sources.map((s) => s.label)).size).toBe(sources.length);
    for (const s of sources) if (s.url) expect(s.url.startsWith("https://"), s.label).toBe(true);
  });
});
