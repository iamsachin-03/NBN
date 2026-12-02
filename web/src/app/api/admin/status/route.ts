import { NextResponse } from "next/server";
import { auth, isStrictAdmin } from "@/auth";
import { getAdminSystemStatus } from "@/lib/admin/ops";

export async function GET() {
  const session = await auth();
  if (!isStrictAdmin(session?.user?.role)) {
    return NextResponse.json({ error: "Admin only" }, { status: 403 });
  }

  const status = await getAdminSystemStatus();
  return NextResponse.json({
    ...status,
    user: {
      email: session?.user?.email,
      name: session?.user?.name,
      role: session?.user?.role,
    },
  });
}
