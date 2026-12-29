-- Initial jobautomation storefront schema
CREATE TYPE "OrderStatus" AS ENUM ('created', 'paid', 'failed', 'refunded');
CREATE TYPE "OrderTier" AS ENUM ('early_bird', 'standard');
CREATE TYPE "Currency" AS ENUM ('INR');

CREATE TABLE "Order" (
  "id" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "amountPaise" INTEGER NOT NULL,
  "currency" "Currency" NOT NULL DEFAULT 'INR',
  "tier" "OrderTier" NOT NULL,
  "releaseVersion" TEXT NOT NULL,
  "razorpayOrderId" TEXT NOT NULL,
  "razorpayPaymentId" TEXT,
  "status" "OrderStatus" NOT NULL DEFAULT 'created',
  "buyerIpHash" TEXT,
  "totalDownloads" INTEGER NOT NULL DEFAULT 0,
  "maxLifetimeDownloads" INTEGER NOT NULL DEFAULT 5,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "paidAt" TIMESTAMP(3),
  CONSTRAINT "Order_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "DownloadToken" (
  "id" TEXT NOT NULL,
  "orderId" TEXT NOT NULL,
  "tokenHash" TEXT NOT NULL,
  "expiresAt" TIMESTAMP(3) NOT NULL,
  "downloadCount" INTEGER NOT NULL DEFAULT 0,
  "maxDownloads" INTEGER NOT NULL DEFAULT 3,
  "revoked" BOOLEAN NOT NULL DEFAULT false,
  "lastDownloadedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "DownloadToken_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "ResendOtp" (
  "id" TEXT NOT NULL,
  "orderId" TEXT NOT NULL,
  "codeHash" TEXT NOT NULL,
  "expiresAt" TIMESTAMP(3) NOT NULL,
  "attempts" INTEGER NOT NULL DEFAULT 0,
  "consumed" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ResendOtp_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Release" (
  "id" TEXT NOT NULL,
  "version" TEXT NOT NULL,
  "storageKey" TEXT NOT NULL,
  "sha256Checksum" TEXT NOT NULL,
  "sizeBytes" INTEGER NOT NULL,
  "changelog" TEXT NOT NULL,
  "isCurrent" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Release_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Order_razorpayOrderId_key" ON "Order"("razorpayOrderId");
CREATE UNIQUE INDEX "Order_razorpayPaymentId_key" ON "Order"("razorpayPaymentId");
CREATE INDEX "Order_email_status_idx" ON "Order"("email", "status");
CREATE INDEX "Order_status_tier_idx" ON "Order"("status", "tier");
CREATE UNIQUE INDEX "DownloadToken_tokenHash_key" ON "DownloadToken"("tokenHash");
CREATE INDEX "DownloadToken_orderId_idx" ON "DownloadToken"("orderId");
CREATE INDEX "DownloadToken_expiresAt_idx" ON "DownloadToken"("expiresAt");
CREATE INDEX "ResendOtp_orderId_expiresAt_idx" ON "ResendOtp"("orderId", "expiresAt");
CREATE UNIQUE INDEX "Release_version_key" ON "Release"("version");

ALTER TABLE "DownloadToken" ADD CONSTRAINT "DownloadToken_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ResendOtp" ADD CONSTRAINT "ResendOtp_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE CASCADE ON UPDATE CASCADE;
