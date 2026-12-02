import { NextResponse } from "next/server";
import { auth, isStrictAdmin } from "@/auth";
import { isDatabaseReady } from "@/lib/db/prisma";
import {
  type AdminAction,
  runAdminAction,
  getAdminSystemStatus,
} from "@/lib/admin/ops";
import { PROTOTYPE_COOKIE } from "@/lib/prototype";

const AGENT_ACTIONS: AdminAction[] = [
  "fetch",
  "correspondent",
  "review",
  "publish",
  "pipeline",
  "refresh_cache",
];

export async function POST(request: Request) {
  const session = await auth();
  if (!isStrictAdmin(session?.user?.role)) {
    return NextResponse.json({ error: "Admin only" }, { status: 403 });
  }

  const body = await request.json();
  const action = body.action as string;

  if (action === "prototype_on" || action === "prototype_off") {
    const response = NextResponse.json({
      ok: true,
      enabled: action === "prototype_on",
    });
    if (action === "prototype_on") {
      response.cookies.set(PROTOTYPE_COOKIE, "1", {
        path: "/",
        maxAge: 60 * 60 * 24 * 30,
        sameSite: "lax",
      });
    } else {
      response.cookies.set(PROTOTYPE_COOKIE, "", {
        path: "/",
        maxAge: 0,
      });
    }
    return response;
  }

  if (!AGENT_ACTIONS.includes(action as AdminAction)) {
    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  }

  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  try {
    const result = await runAdminAction(action as AdminAction);
    const status = await getAdminSystemStatus();
    return NextResponse.json({ ok: true, action, result, status });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Action failed";
    return NextResponse.json({ error: message, action }, { status: 500 });
  }
}
