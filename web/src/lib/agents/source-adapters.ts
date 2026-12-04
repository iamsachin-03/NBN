import * as cheerio from "cheerio";

export type AdapterItem = { url: string; title: string; body: string };

/**
 * Official sites that publish structured listings rather than articles or feeds.
 * `requireRelevance` keeps statewide releases out unless they mention North Bihar.
 */
export type SourceAdapter = {
  id: string;
  matches: (url: URL) => boolean;
  requireRelevance: boolean;
  /** Landing page that must be visited first in the same cookie session. */
  warmup?: string;
  extract: (html: string, pageUrl: string, now: Date) => AdapterItem[];
};

const MAX_ITEMS = 25;

/** IPRD Bihar "PRESS RELEASE <year>" tables: Sr. No · PR No · Subject · Date · PDF. */
const iprdPressReleases: SourceAdapter = {
  id: "iprd-press-releases",
  matches: (u) => u.hostname === "state.bihar.gov.in" && u.pathname.startsWith("/prdbihar/SectionInformation.html"),
  requireRelevance: true,
  warmup: "https://state.bihar.gov.in/prdbihar/",
  extract(html, pageUrl) {
    const $ = cheerio.load(html);
    const section = $("table tr").first().text().replace(/\s+/g, " ").trim().split(" Sr.No")[0] || "IPRD press release";
    const items: AdapterItem[] = [];
    $("table tr").each((_, tr) => {
      const cells = $(tr).find("td").map((__, td) => $(td).text().replace(/\s+/g, " ").trim()).get();
      const [, , prNo, subject, date] = cells;
      if (!prNo || !/^\d+$/.test(prNo) || !subject || subject.length < 12) return;
      items.push({
        url: `${pageUrl.split("#")[0]}#pr-${prNo}`,
        title: subject.replace(/:-\s*[^:]+$/, "").trim() || subject,
        body: `${subject}\n\nसूचना एवं जन-सम्पर्क विभाग, बिहार सरकार — प्रेस विज्ञप्ति संख्या ${prNo}, दिनांक ${date ?? ""}. ${section}. Information & Public Relations Department, Government of Bihar — press release ${prNo}${date ? ` dated ${date}` : ""}; the full text (PDF) is on the official page.`,
      });
    });
    return items.slice(0, MAX_ITEMS);
  },
};

const FLOOD_SEASON_MONTHS = new Set([5, 6, 7, 8, 9]); // June–October (0-based)

/** FMISC (WRD Bihar) daily flood and rainfall bulletins — one digest item per day in the monsoon. */
const fmiscBulletins: SourceAdapter = {
  id: "fmisc-flood-bulletins",
  matches: (u) => u.hostname.endsWith("fmiscwrdbihar.gov.in"),
  requireRelevance: false,
  extract(html, pageUrl, now) {
    if (!FLOOD_SEASON_MONTHS.has(now.getMonth())) return [];
    const $ = cheerio.load(html);
    const links = $("a[href$='.pdf'], a[href$='.PDF']")
      .map((_, a) => {
        const href = new URL($(a).attr("href") ?? "", pageUrl).toString();
        const name = decodeURIComponent(href.split("/").pop() ?? "").replace(/\.pdf$/i, "").replace(/[_-]+/g, " ");
        return { href, name };
      })
      .get()
      .filter((l, i, all) => all.findIndex((x) => x.href === l.href) === i);
    if (links.length === 0) return [];
    const day = now.toISOString().slice(0, 10);
    return [
      {
        url: `${pageUrl.split("#")[0]}#bulletin-${day}`,
        title: `Bihar flood & rainfall bulletin (FMISC, WRD) — ${day}`,
        body: `Daily flood management bulletins from the Flood Management Improvement Support Centre, Water Resources Department, Government of Bihar, covering Kosi, Gandak, Bagmati, Kamla and Mahananda basins in North Bihar.\n\n${links
          .map((l) => `• ${l.name}: ${l.href}`)
          .join("\n")}`,
      },
    ];
  },
};

const ADAPTERS: SourceAdapter[] = [iprdPressReleases, fmiscBulletins];

export function findAdapter(url: string): SourceAdapter | undefined {
  const parsed = new URL(url);
  return ADAPTERS.find((a) => a.matches(parsed));
}
