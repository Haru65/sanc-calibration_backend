CREATE INDEX "Invoice_issueDate_idx" ON "Invoice"("issueDate");
CREATE INDEX "Invoice_status_issueDate_idx" ON "Invoice"("status", "issueDate");
CREATE INDEX "Invoice_customerId_idx" ON "Invoice"("customerId");
CREATE INDEX "Report_invoiceId_type_idx" ON "Report"("invoiceId", "type");
CREATE INDEX "Report_customerId_idx" ON "Report"("customerId");
CREATE INDEX "Report_instrumentId_idx" ON "Report"("instrumentId");
CREATE INDEX "Report_issueDate_idx" ON "Report"("issueDate");
