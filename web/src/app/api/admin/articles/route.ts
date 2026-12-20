import { NextResponse } from "next/server";
import { auth, isAdmin } from "@/auth";
import { prisma, isDatabaseReady } from "@/lib/db/prisma";
import { defaultArticleExpiry } from "@/lib/content-retention";
import { invalidateArticleCache } from "@/lib/cache/articles";
import { refreshFormats } from "@/lib/agents/publish-agent";

export async function GET() {
  if (!(await isDatabaseReady())) return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  const session = await auth();
  if (!isAdmin(session?.user?.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const data = await prisma.article.findMany({
    include: { source: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
    take: 100,
  });
  return NextResponse.json({ data });
}

export async function PATCH(request: Request) {
  if (!(await isDatabaseReady())) return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  const session = await auth();
  if (!isAdmin(session?.user?.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const body = await request.json();
  if (!body.id) return NextResponse.json({ error: "Article id is required" }, { status: 400 });
  const action = String(body.action ?? "update");
  const now = new Date();
  const data = action === "archive"
    ? { published: false, breaking: false }
    : action === "restore"
      ? { published: true, publishedAt: now, expiresAt: defaultArticleExpiry(now) }
      : action === "pin"
        ? { pinnedUntil: new Date(body.pinnedUntil), published: true }
        : {
            ...(typeof body.title === "string" ? { title: body.title.slice(0, 220) } : {}),
            ...(typeof body.excerpt === "string" ? { excerpt: body.excerpt.slice(0, 600) } : {}),
            ...(typeof body.sourceUrl === "string" ? { sourceUrl: body.sourceUrl || null } : {}),
            ...(typeof body.breaking === "boolean" ? { breaking: body.breaking } : {}),
            ...(typeof body.expiresAt === "string" ? { expiresAt: new Date(body.expiresAt) } : {}),
          };
  const article = await prisma.article.update({ where: { id: String(body.id) }, data });
  if ("title" in data) await refreshFormats(article.id);
  await invalidateArticleCache();
  return NextResponse.json({ data: article });
}
