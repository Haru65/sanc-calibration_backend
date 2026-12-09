-- These indexes may already exist in databases that received the equivalent
-- schema through `db push` or a manual hotfix before this migration was added.
-- IF NOT EXISTS makes the additive migration safe for those databases while
-- still creating every missing index.
CREATE INDEX IF NOT EXISTS "Invoice_issueDate_idx" ON "Invoice"("issueDate");
CREATE INDEX IF NOT EXISTS "Invoice_status_issueDate_idx" ON "Invoice"("status", "issueDate");
CREATE INDEX IF NOT EXISTS "Invoice_customerId_idx" ON "Invoice"("customerId");
CREATE INDEX IF NOT EXISTS "Report_invoiceId_type_idx" ON "Report"("invoiceId", "type");
CREATE INDEX IF NOT EXISTS "Report_customerId_idx" ON "Report"("customerId");
CREATE INDEX IF NOT EXISTS "Report_instrumentId_idx" ON "Report"("instrumentId");
CREATE INDEX IF NOT EXISTS "Report_issueDate_idx" ON "Report"("issueDate");
