import { NextResponse } from "next/server";
import {
  isPrototypeMode,
  isPrototypeToggleAllowed,
  PROTOTYPE_COOKIE,
} from "@/lib/prototype";

export async function GET() {
  const enabled = await isPrototypeMode();
  return NextResponse.json({
    enabled,
    canToggle: isPrototypeToggleAllowed(),
  });
}

export async function POST(request: Request) {
  if (!isPrototypeToggleAllowed()) {
    return NextResponse.json({ error: "Prototype toggle disabled" }, { status: 403 });
  }

  const { enabled } = await request.json();
  const response = NextResponse.json({ enabled: Boolean(enabled) });

  if (enabled) {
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
