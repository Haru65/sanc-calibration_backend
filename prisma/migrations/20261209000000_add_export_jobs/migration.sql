CREATE TYPE "ExportJobStatus" AS ENUM ('PENDING', 'PROCESSING', 'COMPLETED', 'FAILED', 'CANCELLED', 'EXPIRED');
CREATE TYPE "PdfCacheStatus" AS ENUM ('RENDERING', 'READY', 'FAILED');

CREATE TABLE "ExportJob" (
  "id" UUID NOT NULL,
  "userId" INTEGER NOT NULL,
  "invoiceId" INTEGER NOT NULL,
  "reportSelection" JSONB NOT NULL,
  "status" "ExportJobStatus" NOT NULL DEFAULT 'PENDING',
  "totalReports" INTEGER NOT NULL DEFAULT 0,
  "completedReports" INTEGER NOT NULL DEFAULT 0,
  "failedReports" INTEGER NOT NULL DEFAULT 0,
  "progress" INTEGER NOT NULL DEFAULT 0,
  "filePath" TEXT,
  "fileSize" BIGINT,
  "checksum" TEXT,
  "attempts" INTEGER NOT NULL DEFAULT 0,
  "maxAttempts" INTEGER NOT NULL DEFAULT 3,
  "errorMessage" TEXT,
  "workerId" TEXT,
  "leaseVersion" INTEGER NOT NULL DEFAULT 0,
  "heartbeatAt" TIMESTAMP(3),
  "availableAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "startedAt" TIMESTAMP(3),
  "completedAt" TIMESTAMP(3),
  "expiresAt" TIMESTAMP(3),
  "updatedAt" TIMESTAMP(3) NOT NULL,
  "activeKey" TEXT,
  CONSTRAINT "ExportJob_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "PdfCacheEntry" (
  "id" UUID NOT NULL,
  "reportId" INTEGER NOT NULL,
  "cacheKey" TEXT NOT NULL,
  "status" "PdfCacheStatus" NOT NULL DEFAULT 'RENDERING',
  "filePath" TEXT,
  "fileSize" BIGINT,
  "checksum" TEXT,
  "workerId" TEXT,
  "leaseVersion" INTEGER NOT NULL DEFAULT 0,
  "leaseUntil" TIMESTAMP(3),
  "errorMessage" TEXT,
  "lastUsedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "PdfCacheEntry_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "ExportJob_activeKey_key" ON "ExportJob"("activeKey");
CREATE INDEX "ExportJob_status_availableAt_createdAt_idx" ON "ExportJob"("status", "availableAt", "createdAt");
CREATE INDEX "ExportJob_userId_createdAt_idx" ON "ExportJob"("userId", "createdAt");
CREATE INDEX "ExportJob_invoiceId_createdAt_idx" ON "ExportJob"("invoiceId", "createdAt");
CREATE INDEX "ExportJob_status_heartbeatAt_idx" ON "ExportJob"("status", "heartbeatAt");
CREATE INDEX "ExportJob_expiresAt_idx" ON "ExportJob"("expiresAt");
CREATE UNIQUE INDEX "PdfCacheEntry_cacheKey_key" ON "PdfCacheEntry"("cacheKey");
CREATE INDEX "PdfCacheEntry_status_leaseUntil_idx" ON "PdfCacheEntry"("status", "leaseUntil");
CREATE INDEX "PdfCacheEntry_reportId_updatedAt_idx" ON "PdfCacheEntry"("reportId", "updatedAt");
CREATE INDEX "PdfCacheEntry_lastUsedAt_idx" ON "PdfCacheEntry"("lastUsedAt");

ALTER TABLE "ExportJob" ADD CONSTRAINT "ExportJob_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ExportJob" ADD CONSTRAINT "ExportJob_invoiceId_fkey" FOREIGN KEY ("invoiceId") REFERENCES "Invoice"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "PdfCacheEntry" ADD CONSTRAINT "PdfCacheEntry_reportId_fkey" FOREIGN KEY ("reportId") REFERENCES "Report"("id") ON DELETE CASCADE ON UPDATE CASCADE;
