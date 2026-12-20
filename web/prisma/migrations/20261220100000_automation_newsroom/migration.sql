-- CreateEnum
CREATE TYPE "VerificationLevel" AS ENUM ('OFFICIAL_SOURCE', 'EDITOR_VERIFIED', 'CORROBORATED', 'SINGLE_SOURCE');

-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "IngestStatus" ADD VALUE 'HELD';
ALTER TYPE "IngestStatus" ADD VALUE 'EXPIRED';

-- AlterTable
ALTER TABLE "Article" ADD COLUMN     "citations" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN     "formats" JSONB,
ADD COLUMN     "verification" "VerificationLevel" NOT NULL DEFAULT 'SINGLE_SOURCE';

-- AlterTable
ALTER TABLE "ContentReview" ADD COLUMN     "claimedAt" TIMESTAMP(3),
ADD COLUMN     "claimedById" TEXT,
ADD COLUMN     "expiresAt" TIMESTAMP(3),
ADD COLUMN     "factors" JSONB,
ADD COLUMN     "holdReason" TEXT,
ADD COLUMN     "priority" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "rejectReason" TEXT;

-- AlterTable
ALTER TABLE "ScrapedIngest" ADD COLUMN     "clusterLeadId" TEXT,
ADD COLUMN     "hasFullText" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "publishedAt" TIMESTAMP(3),
ADD COLUMN     "publisher" TEXT,
ADD COLUMN     "titleKey" TEXT;

-- AlterTable
ALTER TABLE "VerifiedSource" ADD COLUMN     "district" TEXT;

-- CreateIndex
CREATE INDEX "ScrapedIngest_clusterLeadId_idx" ON "ScrapedIngest"("clusterLeadId");

-- CreateIndex
CREATE INDEX "ScrapedIngest_scrapedAt_idx" ON "ScrapedIngest"("scrapedAt");

-- AddForeignKey
ALTER TABLE "ContentReview" ADD CONSTRAINT "ContentReview_claimedById_fkey" FOREIGN KEY ("claimedById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;


-- Backfill honest verification. Until now every published story was stored as verified=true.
UPDATE "Article" a SET "verification" = 'OFFICIAL_SOURCE', "verified" = true
FROM "VerifiedSource" s
WHERE a."sourceId" = s."id" AND s."trustLevel" = 'TIER_1_GOV';

UPDATE "Article" a SET "verification" = 'EDITOR_VERIFIED', "verified" = true
WHERE a."verification" <> 'OFFICIAL_SOURCE'
  AND EXISTS (
    SELECT 1 FROM "ScrapedIngest" i JOIN "ContentReview" r ON r."ingestId" = i."id"
    WHERE i."articleId" = a."id" AND r."decision" = 'MANUAL_APPROVED'
  );

UPDATE "Article" SET "verified" = false
WHERE "verification" = 'SINGLE_SOURCE';

UPDATE "Article" a SET "citations" = jsonb_build_array(jsonb_build_object('publisher', s."name", 'url', a."sourceUrl"))
FROM "VerifiedSource" s
WHERE a."sourceId" = s."id" AND a."sourceUrl" IS NOT NULL;

UPDATE "ContentReview" r SET
  "expiresAt" = NOW() + INTERVAL '24 hours',
  "holdReason" = COALESCE(r."holdReason", 'Queued before the newsroom upgrade')
FROM "ScrapedIngest" i
WHERE r."ingestId" = i."id" AND i."status" = 'PENDING_REVIEW' AND r."expiresAt" IS NULL;
