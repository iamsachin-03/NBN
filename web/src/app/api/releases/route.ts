import { NextResponse } from "next/server";
import { auth, isAdmin } from "@/auth";
import { isDatabaseReady } from "@/lib/db/prisma";
import {
  completePlatformRelease,
  restoreArticleVersion,
  snapshotArticles,
  startPlatformRelease,
} from "@/lib/versioning/platform-version";

export async function GET() {
  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const session = await auth();
  if (!isAdmin(session?.user?.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { prisma } = await import("@/lib/db/prisma");
  const releases = await prisma.platformRelease.findMany({
    orderBy: { createdAt: "desc" },
    take: 10,
    include: { migrations: true, snapshots: true },
  });

  return NextResponse.json({
    data: releases,
    currentAppVersion: process.env.APP_VERSION ?? "0.2.0",
  });
}

export async function POST(request: Request) {
  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const session = await auth();
  if (session?.user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Admin only" }, { status: 403 });
  }

  const body = await request.json();
  const action = body.action as string;

  switch (action) {
    case "start_release":
      const result = await startPlatformRelease(body.version, body.description);
      return NextResponse.json({ ok: true, ...result });

    case "complete_release":
      await completePlatformRelease(body.releaseId, body.success, body.error);
      return NextResponse.json({ ok: true });

    case "snapshot":
      const snap = await snapshotArticles(
        body.label ?? "manual",
        session.user.id
      );
      return NextResponse.json({ ok: true, ...snap });

    case "restore_article":
      const article = await restoreArticleVersion(body.articleId, body.version);
      return NextResponse.json({ ok: true, article });

    default:
      return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  }
}
