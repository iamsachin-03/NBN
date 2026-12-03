import { auth } from "@/auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const staffOnly =
    pathname.startsWith("/admin") ||
    pathname === "/jobs" ||
    pathname.startsWith("/jobs/") ||
    pathname === "/marketplace" ||
    pathname.startsWith("/marketplace/") ||
    pathname.startsWith("/api/jobs") ||
    pathname.startsWith("/api/marketplace");

  if (staffOnly) {
    const session = await auth();
    const role = session?.user?.role;
    if (!session?.user) {
      const login = new URL("/login", request.url);
      login.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(login);
    }
    if (role !== "ADMIN" && role !== "EDITOR") {
      return NextResponse.redirect(new URL("/", request.url));
    }
    if (pathname.startsWith("/admin/control") && role !== "ADMIN") {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
  }

  if (pathname === "/correspondent" || pathname.startsWith("/correspondent/")) {
    const session = await auth();
    const role = session?.user?.role;
    if (!session?.user) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    if (
      role !== "CORRESPONDENT" &&
      role !== "EDITOR" &&
      role !== "ADMIN"
    ) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  runtime: "nodejs",
  matcher: ["/admin/:path*", "/correspondent", "/correspondent/:path*", "/jobs/:path*", "/marketplace/:path*", "/api/jobs/:path*", "/api/marketplace/:path*"],
};
