-- CreateEnum
CREATE TYPE "AlertChannel" AS ENUM ('EMAIL', 'WHATSAPP');

-- CreateEnum
CREATE TYPE "AlertFrequency" AS ENUM ('DAILY', 'WEEKLY');

-- CreateEnum
CREATE TYPE "AlertStatus" AS ENUM ('PENDING', 'ACTIVE', 'UNSUBSCRIBED');

-- CreateTable
CREATE TABLE "AlertSubscription" (
    "id" TEXT NOT NULL,
    "channel" "AlertChannel" NOT NULL,
    "address" TEXT NOT NULL,
    "districts" TEXT[],
    "language" TEXT NOT NULL DEFAULT 'hi',
    "frequency" "AlertFrequency" NOT NULL DEFAULT 'DAILY',
    "status" "AlertStatus" NOT NULL DEFAULT 'PENDING',
    "token" TEXT NOT NULL,
    "consentText" TEXT NOT NULL,
    "consentAt" TIMESTAMP(3) NOT NULL,
    "confirmedAt" TIMESTAMP(3),
    "unsubscribedAt" TIMESTAMP(3),
    "lastSentAt" TIMESTAMP(3),
    "userId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AlertSubscription_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AlertDelivery" (
    "id" TEXT NOT NULL,
    "subscriptionId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "articleCount" INTEGER NOT NULL DEFAULT 0,
    "ok" BOOLEAN NOT NULL,
    "provider" TEXT NOT NULL,
    "error" TEXT,
    "sentAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AlertDelivery_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AlertSubscription_token_key" ON "AlertSubscription"("token");

-- CreateIndex
CREATE INDEX "AlertSubscription_status_frequency_lastSentAt_idx" ON "AlertSubscription"("status", "frequency", "lastSentAt");

-- CreateIndex
CREATE UNIQUE INDEX "AlertSubscription_channel_address_key" ON "AlertSubscription"("channel", "address");

-- CreateIndex
CREATE INDEX "AlertDelivery_sentAt_idx" ON "AlertDelivery"("sentAt");

-- AddForeignKey
ALTER TABLE "AlertDelivery" ADD CONSTRAINT "AlertDelivery_subscriptionId_fkey" FOREIGN KEY ("subscriptionId") REFERENCES "AlertSubscription"("id") ON DELETE CASCADE ON UPDATE CASCADE;

