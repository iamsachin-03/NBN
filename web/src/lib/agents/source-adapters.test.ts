import { describe, expect, it } from "vitest";
import { findAdapter } from "@/lib/agents/source-adapters";
import { titleKey } from "@/lib/agents/scraper-agent";

const IPRD_URL = "https://state.bihar.gov.in/prdbihar/SectionInformation.html?editForm&rowId=8931";
const IPRD_HTML = `
<table>
  <tr><th colspan="5">PRESS RELEASE 2026 Sr.No PR No Subject Date PDF</th></tr>
  <tr><td>1</td><td></td><td>412</td><td>मुख्यमंत्री ने दरभंगा में बाढ़ राहत कार्यों की समीक्षा की :- सूचना</td><td>03-12-2026</td></tr>
  <tr><td>2</td><td></td><td>abc</td><td>Header-like row that is not a release</td><td></td></tr>
  <tr><td>3</td><td></td><td>413</td><td>Short</td><td>03-12-2026</td></tr>
</table>`;

const FMISC_URL = "https://fmiscwrdbihar.gov.in/fmis/badsamachar.aspx";
const FMISC_HTML = `
<a href="/pdf/Flood_Bulletin_03-08-2026.pdf">Bulletin</a>
<a href="/pdf/Flood_Bulletin_03-08-2026.pdf">Bulletin (dup)</a>
<a href="/pdf/Rainfall-Report.PDF">Rainfall</a>`;

describe("findAdapter", () => {
  it("routes official listing pages to their adapters", () => {
    expect(findAdapter(IPRD_URL)?.id).toBe("iprd-press-releases");
    expect(findAdapter(FMISC_URL)?.id).toBe("fmisc-flood-bulletins");
    expect(findAdapter("https://example.com/rss")).toBeUndefined();
  });
});

describe("IPRD press releases", () => {
  const adapter = findAdapter(IPRD_URL)!;

  it("extracts numbered releases with a stable per-release URL", () => {
    const items = adapter.extract(IPRD_HTML, IPRD_URL, new Date("2026-12-04"));
    expect(items).toHaveLength(1);
    expect(items[0].url).toBe(`${IPRD_URL}#pr-412`);
    expect(items[0].title).toBe("मुख्यमंत्री ने दरभंगा में बाढ़ राहत कार्यों की समीक्षा की");
    expect(items[0].body).toContain("412");
  });

  it("requires North Bihar relevance and warms up the department session", () => {
    expect(adapter.requireRelevance).toBe(true);
    expect(adapter.warmup).toBe("https://state.bihar.gov.in/prdbihar/");
  });
});

describe("FMISC flood bulletins", () => {
  const adapter = findAdapter(FMISC_URL)!;

  it("emits one deduplicated digest per monsoon day", () => {
    const items = adapter.extract(FMISC_HTML, FMISC_URL, new Date("2026-08-03T06:00:00Z"));
    expect(items).toHaveLength(1);
    expect(items[0].url).toBe(`${FMISC_URL}#bulletin-2026-08-03`);
    expect(items[0].body.match(/Flood Bulletin 03 08 2026/g)).toHaveLength(1);
    expect(items[0].body).toContain("https://fmiscwrdbihar.gov.in/pdf/Rainfall-Report.PDF");
  });

  it("stays quiet outside the monsoon", () => {
    expect(adapter.extract(FMISC_HTML, FMISC_URL, new Date("2026-12-04T06:00:00Z"))).toEqual([]);
  });
});

describe("titleKey", () => {
  it("ignores punctuation, quotes and case so repeated releases dedupe", () => {
    expect(titleKey("‘Kosi Flood’, Relief: Update")).toBe(titleKey("kosi flood relief update"));
    expect(titleKey("दरभंगा — बाढ़ राहत")).toBe(titleKey("दरभंगा बाढ़ राहत"));
    expect(titleKey("Release 412")).not.toBe(titleKey("Release 413"));
  });
});
