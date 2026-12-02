/** In-memory cache + OTP store. Swap to Upstash Redis REST in production multi-instance. */

const memoryStore = new Map<string, { value: string; expires: number }>();

export async function cacheGet(key: string): Promise<string | null> {
  const entry = memoryStore.get(key);
  if (!entry || entry.expires < Date.now()) {
    memoryStore.delete(key);
    return null;
  }
  return entry.value;
}

export async function cacheSet(
  key: string,
  value: string,
  ttlSeconds: number
): Promise<void> {
  memoryStore.set(key, { value, expires: Date.now() + ttlSeconds * 1000 });
}

export async function cacheDel(key: string): Promise<void> {
  memoryStore.delete(key);
}

export async function cacheFlushAll(): Promise<number> {
  const count = memoryStore.size;
  memoryStore.clear();
  return count;
}
