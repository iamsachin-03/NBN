import { cacheGet, cacheSet } from "@/lib/redis";

export async function rateLimit(
  key: string,
  max: number,
  windowSeconds: number
): Promise<{ ok: boolean; remaining: number }> {
  const cacheKey = `rl:${key}`;
  const raw = await cacheGet(cacheKey);
  const count = raw ? Number(raw) : 0;

  if (count >= max) {
    return { ok: false, remaining: 0 };
  }

  await cacheSet(cacheKey, String(count + 1), windowSeconds);
  return { ok: true, remaining: max - count - 1 };
}
