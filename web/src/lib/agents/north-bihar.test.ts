import { describe, expect, it } from "vitest";
import {
  inferCategory,
  inferDistrict,
  isCorrespondentIngest,
  isNorthBiharRelevant,
  resolveArticleCategory,
  scoreNorthBiharRelevance,
  UNKNOWN_DISTRICT,
} from "@/lib/agents/north-bihar";

describe("scoreNorthBiharRelevance", () => {
  it("scores a district story above the review threshold", () => {
    const { score, matches } = scoreNorthBiharRelevance("Darbhanga airport gets new evening flights from Bihar capital");
    expect(score).toBeGreaterThanOrEqual(0.35);
    expect(matches).toContain("Darbhanga");
  });

  it("matches Hindi district names and HQ towns", () => {
    expect(scoreNorthBiharRelevance("बेतिया में नई सड़क का उद्घाटन").matches).toContain("West Champaran");
    expect(scoreNorthBiharRelevance("दरभंगा में बाढ़").matches).toContain("Darbhanga");
  });

  it("gives unrelated national news no North Bihar signal", () => {
    expect(isNorthBiharRelevant("Mumbai stock exchange closes higher on IT gains")).toBe(false);
  });

  it("caps the score at 1", () => {
    const text = "Mithila Madhubani Darbhanga Muzaffarpur Sitamarhi Supaul Purnia Saharsa Kosi makhana litchi Bihar";
    expect(scoreNorthBiharRelevance(text).score).toBeLessThanOrEqual(1);
  });
});

describe("inferDistrict", () => {
  it("picks the district with the most hits", () => {
    expect(inferDistrict("Muzaffarpur litchi growers meet; Darbhanga traders join")).toMatch(/Muzaffarpur|Darbhanga/);
    expect(inferDistrict("Bettiah hospital opens new ward in West Champaran")).toBe("West Champaran");
  });

  it("falls back to Patna, then to the unknown bucket", () => {
    expect(inferDistrict("Patna secretariat issues order")).toBe("Patna");
    expect(inferDistrict("Statewide order issued today")).toBe(UNKNOWN_DISTRICT);
  });
});

describe("inferCategory", () => {
  it("does not match short keywords inside other words", () => {
    expect(inferCategory("Department issues notification on camp schedule", "GOVERNMENT")).toBe("Development");
    expect(inferCategory("Information & Public Relations Department, Government of Bihar", "GOVERNMENT")).toBe("Development");
  });

  it("classifies by keyword in priority order", () => {
    expect(inferCategory("Kosi embankment repaired before monsoon")).toBe("Infrastructure");
    expect(inferCategory("New AIIMS OPD block in Darbhanga")).toBe("Health");
    expect(inferCategory("Makhana farmers get MSP support")).toBe("Agriculture");
    expect(inferCategory("Madhubani art fair opens")).toBe("Culture");
    expect(inferCategory("MLA announces candidates before election")).toBe("Politics");
    expect(inferCategory("Police arrest two in Sitamarhi")).toBe("Crime");
  });

  it("uses the source type when no keyword matches", () => {
    expect(inferCategory("Notice dated 4 December", "INSTITUTE")).toBe("Education");
    expect(inferCategory("Notice dated 4 December", "CONTRACT_NOTICE")).toBe("Politics");
    expect(inferCategory("Notice dated 4 December")).toBe("Development");
  });

  it("always files history-section sources under History", () => {
    expect(resolveArticleCategory("Flood relief camp", "GOVERNMENT", "HISTORY")).toBe("History");
  });
});

describe("isCorrespondentIngest", () => {
  it("recognises correspondent URLs and source names", () => {
    expect(isCorrespondentIngest("http://localhost:3000/correspondent/drafts/1")).toBe(true);
    expect(isCorrespondentIngest("https://state.bihar.gov.in/prdbihar/")).toBe(false);
  });
});
