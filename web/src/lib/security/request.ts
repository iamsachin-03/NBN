import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { rateLimit } from "@/lib/rate-limit";

/** First hop of X-Forwarded-For (set by the tunnel / reverse proxy), else a shared bucket. */
export function clientIp(headers: Headers): string {
  return headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || "unknown";
}

/** Constant-time string comparison for secrets and signatures. */
export function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

/** True when the request carries the configured AGENT_CRON_SECRET; always false if none is set. */
export function hasCronSecret(request: Request): boolean {
  const secret = process.env.AGENT_CRON_SECRET;
  const sent = request.headers.get("x-cron-secret");
  return Boolean(secret && sent && safeEqual(sent, secret));
}

/** Per-IP limit for a public endpoint; returns a 429 response when exceeded, otherwise null. */
export async function limitByIp(
  request: Request,
  bucket: string,
  max: number,
  windowSeconds: number,
): Promise<NextResponse | null> {
  const { ok } = await rateLimit(`${bucket}:${clientIp(request.headers)}`, max, windowSeconds);
  if (ok) return null;
  return NextResponse.json(
    { error: "Too many requests. Please wait a little and try again." },
    { status: 429, headers: { "Retry-After": String(windowSeconds) } },
  );
}
