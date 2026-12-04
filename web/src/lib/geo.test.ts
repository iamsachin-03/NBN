import { describe, expect, it } from "vitest";
import {
  DISTRICT_INFO,
  DIVISIONS,
  districtHref,
  districtLabel,
  divisionOfDistrict,
  getDistrictBySlug,
  resolveDistrictFilter,
} from "@/lib/geo";

describe("geo registry", () => {
  it("has unique district names and slugs, each in a known division", () => {
    const divisionIds = new Set(DIVISIONS.map((d) => d.id));
    expect(new Set(DISTRICT_INFO.map((d) => d.name)).size).toBe(DISTRICT_INFO.length);
    expect(new Set(DISTRICT_INFO.map((d) => d.slug)).size).toBe(DISTRICT_INFO.length);
    for (const d of DISTRICT_INFO) expect(divisionIds.has(d.division)).toBe(true);
  });

  it("resolves slugs, divisions and links", () => {
    const district = getDistrictBySlug("west-champaran");
    expect(district?.hq).toBe("Bettiah");
    expect(divisionOfDistrict("West Champaran")?.id).toBe("tirhut");
    expect(district && districtHref(district)).toBe("/regions/tirhut/west-champaran");
  });

  it("labels districts in Hindi with a Patna fallback", () => {
    expect(districtLabel("Darbhanga", true)).toBe("दरभंगा");
    expect(districtLabel("Darbhanga", false)).toBe("Darbhanga");
    expect(districtLabel("Patna", true)).toBe("पटना");
  });
});

describe("resolveDistrictFilter", () => {
  it("prefers an exact district over its division", () => {
    expect(resolveDistrictFilter("darbhanga", "Madhubani")).toEqual(["Madhubani"]);
  });

  it("expands a division into its districts", () => {
    const names = resolveDistrictFilter("tirhut", null);
    expect(names).toContain("Muzaffarpur");
    expect(names).toContain("West Champaran");
  });

  it("returns no filter for unknown values", () => {
    expect(resolveDistrictFilter("nowhere", "Atlantis")).toEqual([]);
    expect(resolveDistrictFilter(null, null)).toEqual([]);
  });
});
