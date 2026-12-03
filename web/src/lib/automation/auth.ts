import { auth, isAdmin, isStrictAdmin } from "@/auth";

/** Cron (x-cron-secret) or a signed-in admin/editor — same access as the existing agent routes. */
export async function authorizeAgentRequest(request: Request): Promise<"cron" | "manual" | null> {
  const secret = process.env.AGENT_CRON_SECRET;
  if (secret && request.headers.get("x-cron-secret") === secret) return "cron";
  const session = await auth();
  return isAdmin(session?.user?.role) ? "manual" : null;
}

/** Rules and schedules change what publishes automatically: ADMIN only. */
export async function requireAdmin(): Promise<boolean> {
  const session = await auth();
  return isStrictAdmin(session?.user?.role);
}
