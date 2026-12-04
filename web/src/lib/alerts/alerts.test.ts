import { describe, expect, it } from "vitest";
import { isDue, istHour } from "@/lib/alerts/digest";
import { cleanDistricts, normalizeAddress } from "@/lib/alerts/subscriptions";

const HOUR = 60 * 60 * 1000;

describe("normalizeAddress", () => {
  it("lowercases valid emails and rejects malformed ones", () => {
    expect(normalizeAddress("EMAIL", "  Reader@Example.COM ")).toBe("reader@example.com");
    expect(normalizeAddress("EMAIL", "not-an-email")).toBeNull();
  });

  it("accepts Indian mobile numbers in common formats", () => {
    expect(normalizeAddress("WHATSAPP", "98765 43210")).toBe("+919876543210");
    expect(normalizeAddress("WHATSAPP", "+91 98765-43210")).toBe("+919876543210");
  });

  it("rejects numbers that cannot be Indian mobiles", () => {
    expect(normalizeAddress("WHATSAPP", "12345 67890")).toBeNull();
    expect(normalizeAddress("WHATSAPP", "98765")).toBeNull();
  });
});

describe("cleanDistricts", () => {
  it("keeps known North Bihar districts once and drops the rest", () => {
    expect(cleanDistricts(["Supaul", "Saharsa", "Supaul", "Atlantis"])).toEqual(["Supaul", "Saharsa"]);
  });
});

describe("digest timing", () => {
  it("reads the hour in IST", () => {
    expect(istHour(new Date("2026-12-04T02:00:00Z"))).toBe(7);
    expect(istHour(new Date("2026-12-04T18:45:00Z"))).toBe(0);
  });

  it("sends daily digests at most once per 20 hours", () => {
    const now = new Date("2026-12-04T03:00:00Z");
    expect(isDue({ frequency: "DAILY", lastSentAt: null }, now)).toBe(true);
    expect(isDue({ frequency: "DAILY", lastSentAt: new Date(now.getTime() - 19 * HOUR) }, now)).toBe(false);
    expect(isDue({ frequency: "DAILY", lastSentAt: new Date(now.getTime() - 21 * HOUR) }, now)).toBe(true);
  });

  it("sends weekly digests after six and a half days", () => {
    const now = new Date("2026-12-04T03:00:00Z");
    expect(isDue({ frequency: "WEEKLY", lastSentAt: new Date(now.getTime() - 6 * 24 * HOUR) }, now)).toBe(false);
    expect(isDue({ frequency: "WEEKLY", lastSentAt: new Date(now.getTime() - 7 * 24 * HOUR) }, now)).toBe(true);
  });
});
