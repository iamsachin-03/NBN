-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "Role" AS ENUM ('READER', 'CORRESPONDENT', 'EDITOR', 'ADVERTISER', 'ADMIN');

-- CreateEnum
CREATE TYPE "SourceType" AS ENUM ('GOVERNMENT', 'LICENSED_COMPANY', 'INSTITUTE', 'COURSE_PROVIDER', 'CONTRACT_NOTICE', 'NEWS_AGENCY');

-- CreateEnum
CREATE TYPE "SourceTrustLevel" AS ENUM ('TIER_1_GOV', 'TIER_2_INSTITUTE', 'TIER_3_COMMERCIAL', 'UNVERIFIED');

-- CreateEnum
CREATE TYPE "SourceTarget" AS ENUM ('NEWS', 'HISTORY');

-- CreateEnum
CREATE TYPE "IngestStatus" AS ENUM ('RAW', 'PENDING_REVIEW', 'APPROVED', 'REJECTED', 'PUBLISHED', 'DUPLICATE');

-- CreateEnum
CREATE TYPE "ReviewDecision" AS ENUM ('PENDING', 'AUTO_APPROVED', 'MANUAL_APPROVED', 'REJECTED', 'NEEDS_HUMAN');

-- CreateEnum
CREATE TYPE "DraftStatus" AS ENUM ('SUBMITTED', 'PROCESSING', 'IN_REVIEW', 'REJECTED', 'PUBLISHED');

-- CreateEnum
CREATE TYPE "VideoProvider" AS ENUM ('YOUTUBE', 'YOUTUBE_SHORT', 'EXTERNAL');

-- CreateEnum
CREATE TYPE "ReleaseStatus" AS ENUM ('DRAFT', 'DEPLOYING', 'LIVE', 'ROLLED_BACK');

-- CreateEnum
CREATE TYPE "MigrationStatus" AS ENUM ('PENDING', 'RUNNING', 'SUCCESS', 'FAILED', 'ROLLED_BACK');

-- CreateEnum
CREATE TYPE "CultureLiteratureKind" AS ENUM ('STORY', 'POEM', 'TALE');

-- CreateEnum
CREATE TYPE "CorrespondentStatus" AS ENUM ('PENDING', 'VERIFIED', 'SUSPENDED');

-- CreateEnum
CREATE TYPE "AutomationAction" AS ENUM ('AUTO_PUBLISH', 'QUEUE', 'REJECT');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT,
    "emailVerified" TIMESTAMP(3),
    "phone" TEXT,
    "phoneVerified" TIMESTAMP(3),
    "name" TEXT,
    "image" TEXT,
    "passwordHash" TEXT,
    "whatsappOptIn" BOOLEAN NOT NULL DEFAULT false,
    "role" "Role" NOT NULL DEFAULT 'READER',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Account" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "providerAccountId" TEXT NOT NULL,
    "refresh_token" TEXT,
    "access_token" TEXT,
    "expires_at" INTEGER,
    "token_type" TEXT,
    "scope" TEXT,
    "id_token" TEXT,
    "session_state" TEXT,

    CONSTRAINT "Account_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Session" (
    "id" TEXT NOT NULL,
    "sessionToken" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "expires" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VerificationToken" (
    "identifier" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "expires" TIMESTAMP(3) NOT NULL
);

-- CreateTable
CREATE TABLE "VerifiedSource" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "baseUrl" TEXT NOT NULL,
    "type" "SourceType" NOT NULL,
    "trustLevel" "SourceTrustLevel" NOT NULL DEFAULT 'UNVERIFIED',
    "targetSection" "SourceTarget" NOT NULL DEFAULT 'NEWS',
    "licenseRef" TEXT,
    "domainAllowlist" TEXT[],
    "scrapePath" TEXT,
    "rssUrl" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "lastFetchedAt" TIMESTAMP(3),
    "lastFetchOkAt" TIMESTAMP(3),
    "lastFetchError" TEXT,
    "failureStreak" INTEGER NOT NULL DEFAULT 0,
    "verifiedAt" TIMESTAMP(3),
    "verifiedById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VerifiedSource_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ScrapedIngest" (
    "id" TEXT NOT NULL,
    "sourceId" TEXT NOT NULL,
    "rawUrl" TEXT NOT NULL,
    "rawTitle" TEXT NOT NULL,
    "rawBody" TEXT NOT NULL,
    "rawHtmlHash" TEXT,
    "scrapedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" "IngestStatus" NOT NULL DEFAULT 'RAW',
    "district" TEXT,
    "category" TEXT,
    "articleId" TEXT,

    CONSTRAINT "ScrapedIngest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ContentReview" (
    "id" TEXT NOT NULL,
    "ingestId" TEXT NOT NULL,
    "agentScore" DOUBLE PRECISION,
    "agentNotes" TEXT,
    "decision" "ReviewDecision" NOT NULL DEFAULT 'PENDING',
    "ruleId" TEXT,
    "reviewerId" TEXT,
    "reviewedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ContentReview_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CorrespondentDraft" (
    "id" TEXT NOT NULL,
    "authorId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "titleHindi" TEXT,
    "body" TEXT NOT NULL,
    "district" TEXT,
    "category" TEXT,
    "language" TEXT,
    "imageUrl" TEXT,
    "status" "DraftStatus" NOT NULL DEFAULT 'SUBMITTED',
    "ingestId" TEXT,
    "agentNotes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CorrespondentDraft_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Article" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "currentVersion" INTEGER NOT NULL DEFAULT 1,
    "title" TEXT NOT NULL,
    "titleHindi" TEXT,
    "excerpt" TEXT NOT NULL,
    "excerptHindi" TEXT,
    "body" TEXT NOT NULL DEFAULT '',
    "district" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "verified" BOOLEAN NOT NULL DEFAULT false,
    "breaking" BOOLEAN NOT NULL DEFAULT false,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "publishedAt" TIMESTAMP(3),
    "sourceUrl" TEXT,
    "pinnedUntil" TIMESTAMP(3),
    "expiresAt" TIMESTAMP(3),
    "sourceId" TEXT,
    "correspondentId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Article_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Video" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "titleHindi" TEXT,
    "description" TEXT NOT NULL DEFAULT '',
    "descriptionHindi" TEXT,
    "district" TEXT NOT NULL,
    "category" TEXT NOT NULL DEFAULT 'News',
    "provider" "VideoProvider" NOT NULL DEFAULT 'YOUTUBE',
    "videoUrl" TEXT NOT NULL,
    "embedId" TEXT,
    "thumbnailUrl" TEXT,
    "durationSec" INTEGER,
    "isShort" BOOLEAN NOT NULL DEFAULT false,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "publishedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "sourceName" TEXT,
    "correspondentId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Video_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ArticleVersion" (
    "id" TEXT NOT NULL,
    "articleId" TEXT NOT NULL,
    "version" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "titleHindi" TEXT,
    "excerpt" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "district" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "snapshot" JSONB NOT NULL,
    "changeNote" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy" TEXT,

    CONSTRAINT "ArticleVersion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PlatformRelease" (
    "id" TEXT NOT NULL,
    "version" TEXT NOT NULL,
    "description" TEXT,
    "status" "ReleaseStatus" NOT NULL DEFAULT 'DRAFT',
    "deployedAt" TIMESTAMP(3),
    "rolledBackAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PlatformRelease_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SchemaMigration" (
    "id" TEXT NOT NULL,
    "releaseId" TEXT,
    "version" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "status" "MigrationStatus" NOT NULL DEFAULT 'PENDING',
    "errorMessage" TEXT,
    "startedAt" TIMESTAMP(3),
    "completedAt" TIMESTAMP(3),
    "rolledBackAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SchemaMigration_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DataSnapshot" (
    "id" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "entityType" TEXT NOT NULL,
    "storageKey" TEXT,
    "checksum" TEXT NOT NULL,
    "byteSize" INTEGER,
    "releaseId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "restoredAt" TIMESTAMP(3),
    "createdById" TEXT,

    CONSTRAINT "DataSnapshot_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Job" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "employer" TEXT NOT NULL,
    "district" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "salary" TEXT,
    "deadline" TIMESTAMP(3),
    "tags" TEXT[],
    "tagLabel" TEXT,
    "tagColor" TEXT,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "verified" BOOLEAN NOT NULL DEFAULT false,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Job_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Listing" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "price" TEXT NOT NULL,
    "district" TEXT NOT NULL,
    "seller" TEXT,
    "imageEmoji" TEXT NOT NULL DEFAULT '📦',
    "published" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Listing_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Course" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "duration" TEXT NOT NULL,
    "mode" TEXT NOT NULL,
    "fee" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Course_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Poll" (
    "id" TEXT NOT NULL,
    "question" TEXT NOT NULL,
    "questionEn" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Poll_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PollOption" (
    "id" TEXT NOT NULL,
    "pollId" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "labelEn" TEXT,
    "votes" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "PollOption_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PollVote" (
    "id" TEXT NOT NULL,
    "pollId" TEXT NOT NULL,
    "optionId" TEXT NOT NULL,
    "voterKey" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PollVote_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WeatherSnapshot" (
    "district" TEXT NOT NULL,
    "tempC" INTEGER NOT NULL,
    "condition" TEXT NOT NULL,
    "conditionHi" TEXT,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WeatherSnapshot_pkey" PRIMARY KEY ("district")
);

-- CreateTable
CREATE TABLE "CulturePillar" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "emoji" TEXT NOT NULL,
    "color" TEXT NOT NULL,
    "excerpt" TEXT NOT NULL,
    "sort" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "CulturePillar_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CultureStory" (
    "id" TEXT NOT NULL,
    "kind" "CultureLiteratureKind" NOT NULL DEFAULT 'STORY',
    "title" TEXT NOT NULL,
    "titleHindi" TEXT,
    "pillar" TEXT NOT NULL,
    "excerpt" TEXT NOT NULL,
    "excerptHindi" TEXT,
    "body" TEXT,
    "bodyHindi" TEXT,
    "author" TEXT,
    "authorHindi" TEXT,
    "district" TEXT,
    "era" TEXT,
    "eraHindi" TEXT,
    "sourceName" TEXT,
    "sourceUrl" TEXT,
    "sourceNote" TEXT,
    "sourceNoteHindi" TEXT,
    "sort" INTEGER NOT NULL DEFAULT 0,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CultureStory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UniquenessFact" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "emoji" TEXT NOT NULL,
    "fact" TEXT NOT NULL,
    "sort" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "UniquenessFact_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HistoryPillar" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "emoji" TEXT NOT NULL,
    "color" TEXT NOT NULL,
    "excerpt" TEXT NOT NULL,
    "sort" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "HistoryPillar_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HistoryStory" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "era" TEXT NOT NULL,
    "excerpt" TEXT NOT NULL,
    "detail" TEXT NOT NULL DEFAULT '',
    "readMinutes" INTEGER,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "published" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "HistoryStory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HistoryFact" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "emoji" TEXT NOT NULL,
    "fact" TEXT NOT NULL,
    "detail" TEXT NOT NULL DEFAULT '',
    "undisclosed" BOOLEAN NOT NULL DEFAULT false,
    "sort" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "HistoryFact_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AdTierConfig" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "pricePeriod" TEXT NOT NULL,
    "placement" TEXT NOT NULL,
    "features" TEXT[],
    "highlighted" BOOLEAN NOT NULL DEFAULT false,
    "badge" TEXT,

    CONSTRAINT "AdTierConfig_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AdEnquiry" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "tierId" TEXT NOT NULL,
    "goals" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AdEnquiry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AdCampaign" (
    "id" TEXT NOT NULL,
    "tier" TEXT NOT NULL,
    "district" TEXT,
    "creativeUrl" TEXT,
    "targetUrl" TEXT,
    "startsAt" TIMESTAMP(3) NOT NULL,
    "endsAt" TIMESTAMP(3) NOT NULL,
    "amountPaid" INTEGER NOT NULL,
    "razorpayOrder" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "AdCampaign_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AgentRunLog" (
    "id" TEXT NOT NULL,
    "agentType" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "trigger" TEXT,
    "summary" TEXT,
    "error" TEXT,
    "durationMs" INTEGER,
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endedAt" TIMESTAMP(3),

    CONSTRAINT "AgentRunLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CorrespondentProfile" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "displayName" TEXT NOT NULL,
    "displayNameHi" TEXT,
    "district" TEXT NOT NULL,
    "division" TEXT NOT NULL,
    "bio" TEXT NOT NULL DEFAULT '',
    "bioHi" TEXT,
    "languages" TEXT[],
    "beats" TEXT[],
    "status" "CorrespondentStatus" NOT NULL DEFAULT 'PENDING',
    "verifiedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CorrespondentProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AutomationRule" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "priority" INTEGER NOT NULL DEFAULT 100,
    "division" TEXT,
    "district" TEXT,
    "category" TEXT,
    "sourceTrust" "SourceTrustLevel",
    "sourceKind" TEXT,
    "minScore" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "maxScore" DOUBLE PRECISION,
    "action" "AutomationAction" NOT NULL,
    "hits" INTEGER NOT NULL DEFAULT 0,
    "lastHitAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AutomationRule_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AgentSchedule" (
    "id" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "intervalMinutes" INTEGER NOT NULL,
    "lastRunAt" TIMESTAMP(3),
    "nextRunAt" TIMESTAMP(3),
    "lastStatus" TEXT,
    "lastDurationMs" INTEGER,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AgentSchedule_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "User_phone_key" ON "User"("phone");

-- CreateIndex
CREATE UNIQUE INDEX "Account_provider_providerAccountId_key" ON "Account"("provider", "providerAccountId");

-- CreateIndex
CREATE UNIQUE INDEX "Session_sessionToken_key" ON "Session"("sessionToken");

-- CreateIndex
CREATE UNIQUE INDEX "VerificationToken_token_key" ON "VerificationToken"("token");

-- CreateIndex
CREATE UNIQUE INDEX "VerificationToken_identifier_token_key" ON "VerificationToken"("identifier", "token");

-- CreateIndex
CREATE INDEX "ScrapedIngest_sourceId_scrapedAt_idx" ON "ScrapedIngest"("sourceId", "scrapedAt");

-- CreateIndex
CREATE INDEX "ScrapedIngest_rawHtmlHash_idx" ON "ScrapedIngest"("rawHtmlHash");

-- CreateIndex
CREATE INDEX "ScrapedIngest_status_idx" ON "ScrapedIngest"("status");

-- CreateIndex
CREATE INDEX "ScrapedIngest_district_status_idx" ON "ScrapedIngest"("district", "status");

-- CreateIndex
CREATE UNIQUE INDEX "ContentReview_ingestId_key" ON "ContentReview"("ingestId");

-- CreateIndex
CREATE INDEX "ContentReview_decision_idx" ON "ContentReview"("decision");

-- CreateIndex
CREATE INDEX "CorrespondentDraft_status_createdAt_idx" ON "CorrespondentDraft"("status", "createdAt");

-- CreateIndex
CREATE INDEX "CorrespondentDraft_authorId_idx" ON "CorrespondentDraft"("authorId");

-- CreateIndex
CREATE UNIQUE INDEX "Article_slug_key" ON "Article"("slug");

-- CreateIndex
CREATE INDEX "Article_published_publishedAt_idx" ON "Article"("published", "publishedAt");

-- CreateIndex
CREATE INDEX "Article_published_expiresAt_idx" ON "Article"("published", "expiresAt");

-- CreateIndex
CREATE INDEX "Article_district_category_idx" ON "Article"("district", "category");

-- CreateIndex
CREATE UNIQUE INDEX "Video_slug_key" ON "Video"("slug");

-- CreateIndex
CREATE INDEX "Video_published_publishedAt_idx" ON "Video"("published", "publishedAt");

-- CreateIndex
CREATE INDEX "Video_isShort_published_idx" ON "Video"("isShort", "published");

-- CreateIndex
CREATE INDEX "ArticleVersion_articleId_idx" ON "ArticleVersion"("articleId");

-- CreateIndex
CREATE UNIQUE INDEX "ArticleVersion_articleId_version_key" ON "ArticleVersion"("articleId", "version");

-- CreateIndex
CREATE UNIQUE INDEX "PlatformRelease_version_key" ON "PlatformRelease"("version");

-- CreateIndex
CREATE INDEX "SchemaMigration_status_idx" ON "SchemaMigration"("status");

-- CreateIndex
CREATE UNIQUE INDEX "SchemaMigration_version_name_key" ON "SchemaMigration"("version", "name");

-- CreateIndex
CREATE INDEX "DataSnapshot_entityType_createdAt_idx" ON "DataSnapshot"("entityType", "createdAt");

-- CreateIndex
CREATE INDEX "Job_published_featured_idx" ON "Job"("published", "featured");

-- CreateIndex
CREATE INDEX "Listing_published_district_category_idx" ON "Listing"("published", "district", "category");

-- CreateIndex
CREATE INDEX "PollOption_pollId_idx" ON "PollOption"("pollId");

-- CreateIndex
CREATE UNIQUE INDEX "PollVote_pollId_voterKey_key" ON "PollVote"("pollId", "voterKey");

-- CreateIndex
CREATE INDEX "AgentRunLog_agentType_startedAt_idx" ON "AgentRunLog"("agentType", "startedAt");

-- CreateIndex
CREATE UNIQUE INDEX "CorrespondentProfile_userId_key" ON "CorrespondentProfile"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "CorrespondentProfile_slug_key" ON "CorrespondentProfile"("slug");

-- CreateIndex
CREATE INDEX "CorrespondentProfile_district_status_idx" ON "CorrespondentProfile"("district", "status");

-- CreateIndex
CREATE INDEX "CorrespondentProfile_division_status_idx" ON "CorrespondentProfile"("division", "status");

-- CreateIndex
CREATE INDEX "AutomationRule_enabled_priority_idx" ON "AutomationRule"("enabled", "priority");

-- AddForeignKey
ALTER TABLE "Account" ADD CONSTRAINT "Account_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Session" ADD CONSTRAINT "Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VerifiedSource" ADD CONSTRAINT "VerifiedSource_verifiedById_fkey" FOREIGN KEY ("verifiedById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ScrapedIngest" ADD CONSTRAINT "ScrapedIngest_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "VerifiedSource"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ScrapedIngest" ADD CONSTRAINT "ScrapedIngest_articleId_fkey" FOREIGN KEY ("articleId") REFERENCES "Article"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ContentReview" ADD CONSTRAINT "ContentReview_ingestId_fkey" FOREIGN KEY ("ingestId") REFERENCES "ScrapedIngest"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ContentReview" ADD CONSTRAINT "ContentReview_ruleId_fkey" FOREIGN KEY ("ruleId") REFERENCES "AutomationRule"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ContentReview" ADD CONSTRAINT "ContentReview_reviewerId_fkey" FOREIGN KEY ("reviewerId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CorrespondentDraft" ADD CONSTRAINT "CorrespondentDraft_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Article" ADD CONSTRAINT "Article_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "VerifiedSource"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Article" ADD CONSTRAINT "Article_correspondentId_fkey" FOREIGN KEY ("correspondentId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Video" ADD CONSTRAINT "Video_correspondentId_fkey" FOREIGN KEY ("correspondentId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ArticleVersion" ADD CONSTRAINT "ArticleVersion_articleId_fkey" FOREIGN KEY ("articleId") REFERENCES "Article"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SchemaMigration" ADD CONSTRAINT "SchemaMigration_releaseId_fkey" FOREIGN KEY ("releaseId") REFERENCES "PlatformRelease"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DataSnapshot" ADD CONSTRAINT "DataSnapshot_releaseId_fkey" FOREIGN KEY ("releaseId") REFERENCES "PlatformRelease"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DataSnapshot" ADD CONSTRAINT "DataSnapshot_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PollOption" ADD CONSTRAINT "PollOption_pollId_fkey" FOREIGN KEY ("pollId") REFERENCES "Poll"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CorrespondentProfile" ADD CONSTRAINT "CorrespondentProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

