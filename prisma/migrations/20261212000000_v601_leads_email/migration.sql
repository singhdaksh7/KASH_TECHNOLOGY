-- V6.0.1: lead archival/classification and email delivery lifecycle. Additive only (no drops, no data rewrites).
CREATE TYPE "LeadClassification" AS ENUM ('GENUINE', 'TEST', 'SPAM');
ALTER TABLE "Lead" ADD COLUMN "classification" "LeadClassification" NOT NULL DEFAULT 'GENUINE',
                   ADD COLUMN "archivedAt" TIMESTAMP(3);
CREATE INDEX "Lead_archivedAt_idx" ON "Lead"("archivedAt");
CREATE INDEX "Lead_classification_idx" ON "Lead"("classification");
ALTER TYPE "EmailDeliveryStatus" ADD VALUE IF NOT EXISTS 'DELIVERED';
ALTER TYPE "EmailDeliveryStatus" ADD VALUE IF NOT EXISTS 'BOUNCED';
ALTER TABLE "EmailDelivery" ADD COLUMN "deliveredAt" TIMESTAMP(3),
                            ADD COLUMN "nextRetryAt" TIMESTAMP(3);
CREATE INDEX "EmailDelivery_nextRetryAt_idx" ON "EmailDelivery"("nextRetryAt");
