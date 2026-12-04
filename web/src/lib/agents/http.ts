import tls from "node:tls";
import { Agent, fetch } from "undici";
import { SITE_URL } from "@/lib/brand";
import { EXTRA_INTERMEDIATE_CAS } from "@/lib/agents/extra-ca";

const TIMEOUT_MS = 15_000;
const MAX_REDIRECTS = 6;

const dispatcher = new Agent({
  connect: { ca: [...tls.rootCertificates, ...EXTRA_INTERMEDIATE_CAS] },
});

export const BOT_USER_AGENT = `NorthBiharNowBot/1.0 (+${SITE_URL.replace(/\/$/, "")}/bot)`;

/**
 * GET with redirects followed by hand so cookies set along the way are replayed (state.bihar.gov.in
 * loops forever on a cookie-less client). `warmup` is fetched first in the same cookie session, for
 * portals that only serve a section after the visitor has entered through its landing page.
 */
export async function fetchText(
  url: string,
  opts: { accept?: string; warmup?: string } = {},
): Promise<{ text: string; url: string }> {
  const accept = opts.accept ?? "text/html,application/xhtml+xml";
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  const jar = new Map<string, string>();
  try {
    if (opts.warmup) await follow(opts.warmup, accept, jar, controller.signal);
    return await follow(url, accept, jar, controller.signal);
  } catch (e) {
    throw new Error(describeFetchError(e));
  } finally {
    clearTimeout(timer);
  }
}

async function follow(url: string, accept: string, jar: Map<string, string>, signal: AbortSignal) {
  let current = url;
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    const res = await fetch(current, {
      dispatcher,
      redirect: "manual",
      signal,
      headers: {
        "User-Agent": BOT_USER_AGENT,
        Accept: accept,
        ...(jar.size ? { Cookie: [...jar].map(([k, v]) => `${k}=${v}`).join("; ") } : {}),
      },
    });
    for (const raw of res.headers.getSetCookie()) {
      const [pair] = raw.split(";");
      const eq = pair.indexOf("=");
      if (eq > 0) jar.set(pair.slice(0, eq).trim(), pair.slice(eq + 1).trim());
    }
    const location = res.headers.get("location");
    if (res.status >= 300 && res.status < 400 && location) {
      await res.body?.cancel();
      current = new URL(location, current).toString();
      continue;
    }
    if (res.status === 403 && res.headers.get("cf-mitigated") === "challenge") {
      throw new Error("Blocked by a Cloudflare bot challenge");
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return { text: await res.text(), url: current };
  }
  throw new Error("Too many redirects");
}

function describeFetchError(e: unknown): string {
  if (!(e instanceof Error)) return "Fetch failed";
  const code = (e.cause as { code?: string } | undefined)?.code;
  if (e.name === "AbortError") return `Timed out after ${TIMEOUT_MS / 1000}s`;
  if (code === "ENOTFOUND") return "Domain does not resolve (DNS)";
  if (code && /CERT|SIGNATURE|SSL/.test(code)) return `TLS certificate error (${code})`;
  if (code) return `Network error (${code})`;
  return e.message;
}
