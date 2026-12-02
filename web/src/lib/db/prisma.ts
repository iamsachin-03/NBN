import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log:
      process.env.NODE_ENV === "development"
        ? ["warn"]
        : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

let dbReadyCache: { ok: boolean; at: number } | null = null;
const DB_CHECK_TTL_MS = 10_000;

export async function isDatabaseReady(): Promise<boolean> {
  const now = Date.now();
  if (dbReadyCache && now - dbReadyCache.at < DB_CHECK_TTL_MS) {
    return dbReadyCache.ok;
  }

  try {
    await prisma.$queryRaw`SELECT 1`;
    dbReadyCache = { ok: true, at: now };
    return true;
  } catch {
    dbReadyCache = { ok: false, at: now };
    return false;
  }
}
