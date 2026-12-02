import { createHash } from "crypto";
import { prisma } from "@/lib/db/prisma";
import type { Article } from "@prisma/client";

export async function snapshotArticles(
  label: string,
  createdById?: string,
  releaseId?: string
): Promise<{ id: string; checksum: string; count: number }> {
  const articles = await prisma.article.findMany({
    where: { published: true },
  });

  const payload = JSON.stringify(articles);
  const checksum = createHash("sha256").update(payload).digest("hex");

  const snapshot = await prisma.dataSnapshot.create({
    data: {
      label,
      entityType: "articles",
      checksum,
      byteSize: Buffer.byteLength(payload),
      releaseId,
      createdById,
    },
  });

  return { id: snapshot.id, checksum, count: articles.length };
}

export async function createArticleVersion(
  article: Article,
  changeNote: string,
  createdBy?: string
): Promise<void> {
  const nextVersion = article.currentVersion + 1;
  const snapshot = {
    title: article.title,
    titleHindi: article.titleHindi,
    excerpt: article.excerpt,
    body: article.body,
    district: article.district,
    category: article.category,
    verified: article.verified,
    breaking: article.breaking,
    sourceId: article.sourceId,
  };

  await prisma.$transaction([
    prisma.articleVersion.create({
      data: {
        articleId: article.id,
        version: article.currentVersion,
        title: article.title,
        titleHindi: article.titleHindi,
        excerpt: article.excerpt,
        body: article.body,
        district: article.district,
        category: article.category,
        snapshot,
        changeNote,
        createdBy,
      },
    }),
    prisma.article.update({
      where: { id: article.id },
      data: { currentVersion: nextVersion },
    }),
  ]);
}

export async function restoreArticleVersion(
  articleId: string,
  version: number
): Promise<Article> {
  const ver = await prisma.articleVersion.findUnique({
    where: { articleId_version: { articleId, version } },
  });
  if (!ver) throw new Error(`Version ${version} not found`);

  const snap = ver.snapshot as Record<string, unknown>;

  return prisma.$transaction(async (tx) => {
    const current = await tx.article.findUniqueOrThrow({ where: { id: articleId } });

    await tx.articleVersion.create({
      data: {
        articleId,
        version: current.currentVersion,
        title: current.title,
        titleHindi: current.titleHindi,
        excerpt: current.excerpt,
        body: current.body,
        district: current.district,
        category: current.category,
        snapshot: current as object,
        changeNote: `Pre-restore backup before rolling back to v${version}`,
      },
    });

    return tx.article.update({
      where: { id: articleId },
      data: {
        title: ver.title,
        titleHindi: ver.titleHindi,
        excerpt: ver.excerpt,
        body: ver.body,
        district: ver.district,
        category: ver.category,
        currentVersion: current.currentVersion + 1,
      },
    });
  });
}

export async function startPlatformRelease(
  version: string,
  description?: string
): Promise<{ releaseId: string; snapshotId: string }> {
  const snapshot = await snapshotArticles(`pre-release-${version}`);

  const release = await prisma.platformRelease.create({
    data: {
      version,
      description,
      status: "DEPLOYING",
      snapshots: { connect: { id: snapshot.id } },
    },
  });

  await prisma.schemaMigration.create({
    data: {
      releaseId: release.id,
      version,
      name: "release_gate",
      status: "RUNNING",
      startedAt: new Date(),
    },
  });

  return { releaseId: release.id, snapshotId: snapshot.id };
}

export async function completePlatformRelease(
  releaseId: string,
  success: boolean,
  errorMessage?: string
): Promise<void> {
  await prisma.$transaction([
    prisma.platformRelease.update({
      where: { id: releaseId },
      data: success
        ? { status: "LIVE", deployedAt: new Date() }
        : { status: "ROLLED_BACK", rolledBackAt: new Date() },
    }),
    prisma.schemaMigration.updateMany({
      where: { releaseId, status: "RUNNING" },
      data: {
        status: success ? "SUCCESS" : "FAILED",
        completedAt: new Date(),
        errorMessage,
      },
    }),
  ]);
}
