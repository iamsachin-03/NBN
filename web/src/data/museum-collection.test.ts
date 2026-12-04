import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ART_FORMS, CULTURE_ZONES } from "@/data/culture-atlas";
import { HERITAGE_JOURNEYS, HERITAGE_WINGS, erasForZone } from "@/data/heritage-hub";
import { HISTORY_ERAS } from "@/data/history-atlas";
import { MUSEUM_EXHIBITS, MUSEUM_GALLERIES, MUSEUM_HERO, MUSEUM_TRAILS, getExhibit } from "@/data/museum-collection";
import { NORTH_BIHAR_DISTRICT_NAMES } from "@/lib/geo";
import { HERITAGE_REDIRECTS, heritageWingOf, isHeritagePath } from "@/lib/heritage-routes";

const publicFile = (src: string) => path.join(process.cwd(), "public", src);

describe("museum collection", () => {
  it("has unique exhibit ids and every gallery has at least three exhibits", () => {
    const ids = MUSEUM_EXHIBITS.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const g of MUSEUM_GALLERIES) {
      expect(MUSEUM_EXHIBITS.filter((e) => e.gallery === g.id).length, g.id).toBeGreaterThanOrEqual(3);
      expect(getExhibit(g.cover)?.gallery, `${g.id} cover`).toBe(g.id);
    }
  });

  it("credits every picture, links its Commons record and ships the file", () => {
    for (const e of MUSEUM_EXHIBITS) {
      expect(e.media.credit, e.id).not.toBe("");
      expect(e.media.license, e.id).not.toBe("");
      expect(e.media.sourceUrl, e.id).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
      expect(existsSync(publicFile(e.media.src)), e.media.src).toBe(true);
    }
    expect(existsSync(publicFile(MUSEUM_HERO.src))).toBe(true);
  });

  it("gives every exhibit bilingual text, kids text and a non-Commons source", () => {
    for (const e of MUSEUM_EXHIBITS) {
      for (const field of [e.title, e.label, e.story, e.kids, e.alt, e.when, e.where]) {
        expect(field.en.trim(), e.id).not.toBe("");
        expect(field.hi.trim(), e.id).not.toBe("");
      }
      expect(e.sources.some((s) => !s.label.startsWith("Wikimedia Commons")), e.id).toBe(true);
    }
  });

  it("uses known districts, eras, zones and art forms", () => {
    const eras = new Set(HISTORY_ERAS.map((e) => e.id));
    const zones = new Set(CULTURE_ZONES.map((z) => z.id));
    const arts = new Set(ART_FORMS.map((a) => a.id));
    for (const e of MUSEUM_EXHIBITS) {
      if (e.district) expect(NORTH_BIHAR_DISTRICT_NAMES, e.id).toContain(e.district);
      if (e.era) expect(eras.has(e.era), e.id).toBe(true);
      if (e.zone) expect(zones.has(e.zone), e.id).toBe(true);
      if (e.artForm) expect(arts.has(e.artForm), e.id).toBe(true);
    }
  });

  it("only points trails at real exhibits", () => {
    for (const t of MUSEUM_TRAILS) {
      for (const s of t.stops) expect(getExhibit(s.exhibit), `${t.id} → ${s.exhibit}`).toBeDefined();
    }
  });
});

describe("heritage hub", () => {
  it("links every journey step to a heritage page", () => {
    for (const j of HERITAGE_JOURNEYS) {
      for (const s of j.steps) {
        expect(heritageWingOf(s.href), s.href).toBe(s.wing);
      }
    }
    expect(HERITAGE_WINGS.map((w) => w.id)).toEqual(["culture", "history", "museum"]);
  });

  it("recognises hub and wing paths but not lookalikes", () => {
    expect(isHeritagePath("/heritage")).toBe(true);
    expect(isHeritagePath("/museum/stone")).toBe(true);
    expect(isHeritagePath("/culture/art/sikki")).toBe(true);
    expect(isHeritagePath("/historyx")).toBe(false);
    expect(isHeritagePath("/news")).toBe(false);
  });

  it("redirects aliases to existing wings without loops", () => {
    for (const r of HERITAGE_REDIRECTS) {
      expect(r.source).not.toBe(r.destination);
      expect(isHeritagePath(r.destination.replace("/:path*", "")), r.source).toBe(true);
    }
  });

  it("connects every culture region to at least one history era", () => {
    for (const z of CULTURE_ZONES) expect(erasForZone(z).length, z.id).toBeGreaterThan(0);
  });
});
