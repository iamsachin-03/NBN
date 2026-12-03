import { auth, isAdmin } from "@/auth";

/** Cron (x-cron-secret) or a signed-in admin. */
export async function authorizeAgentRequest(request: Request): Promise<"cron" | "manual" | null> {
  const secret = process.env.AGENT_CRON_SECRET;
  if (secret && request.headers.get("x-cron-secret") === secret) return "cron";
  const session = await auth();
  return isAdmin(session?.user?.role) ? "manual" : null;
}

export async function requireAdmin(): Promise<boolean> {
  const session = await auth();
  return isAdmin(session?.user?.role);
}
