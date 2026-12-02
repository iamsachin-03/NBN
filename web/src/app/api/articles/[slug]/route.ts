import { NextResponse } from "next/server";
import { isDatabaseReady } from "@/lib/db/prisma";
import { mapArticleToNews } from "@/lib/mappers/article";
import { getArticleBySlug } from "@/lib/services/content";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const article = await getArticleBySlug(slug);
  if (!article) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ data: mapArticleToNews(article) });
}
