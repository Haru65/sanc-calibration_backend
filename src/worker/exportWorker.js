import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import pkg from '@prisma/client';
import logger from '../config/logger.js';
import { exportConfig } from '../config/exportConfig.js';
import { closePdfRenderer, getChromiumMemoryBytes } from '../services/pdfRenderer.js';
import { FileZipWriter } from '../services/fileZipWriter.js';
import { cleanupExports } from '../services/exportCleanup.js';
import { assertStorageCapacity, ensureExportStorage, exportPathFor, tempPathFor } from '../services/exportStorage.js';
import { getOrRenderCachedPdf } from '../services/pdfCache.js';
import { buildReportStandards, hydrateReferenceStandards } from '../services/calibrationReportService.js';
import { getRenderVariants } from '../generated/reportRenderer.cjs';

const { PrismaClient } = pkg;
const prisma = new PrismaClient();
const workerId = `${os.hostname()}:${process.pid}:${crypto.randomUUID()}`;
let stopping = false;

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const safeName = (value, fallback) => String(value || fallback)
  .replace(/[<>:"/\\|?*\x00-\x1f]/g, '-')
  .replace(/\.pdf$/i, '')
  .trim() || fallback;

const claimJob = async () => {
  await prisma.$executeRaw`
    UPDATE "ExportJob"
    SET "status" = 'FAILED', "activeKey" = NULL, "workerId" = NULL, "heartbeatAt" = NULL,
        "errorMessage" = COALESCE("errorMessage", 'Worker lease expired after maximum attempts'), "updatedAt" = NOW()
    WHERE "status" = 'PROCESSING'
      AND "attempts" >= "maxAttempts"
      AND "heartbeatAt" < NOW() - (${exportConfig.leaseSeconds} * INTERVAL '1 second')
  `;
  const rows = await prisma.$queryRaw`
    WITH candidate AS (
      SELECT "id"
      FROM "ExportJob"
      WHERE (
        ("status" = 'PENDING' AND "availableAt" <= NOW())
        OR ("status" = 'PROCESSING' AND "heartbeatAt" < NOW() - (${exportConfig.leaseSeconds} * INTERVAL '1 second'))
      )
      AND "attempts" < "maxAttempts"
      ORDER BY CASE WHEN "status" = 'PROCESSING' THEN 0 ELSE 1 END, "createdAt"
      FOR UPDATE SKIP LOCKED
      LIMIT 1
    )
    UPDATE "ExportJob" job
    SET "status" = 'PROCESSING', "workerId" = ${workerId}, "heartbeatAt" = NOW(),
        "startedAt" = COALESCE(job."startedAt", NOW()), "attempts" = job."attempts" + 1,
        "leaseVersion" = job."leaseVersion" + 1, "updatedAt" = NOW(), "errorMessage" = NULL
    FROM candidate
    WHERE job."id" = candidate."id"
    RETURNING job."id", job."leaseVersion"
  `;
  if (!rows.length) return null;
  return prisma.exportJob.findUnique({ where: { id: rows[0].id } });
};

const heartbeat = async (job) => {
  const result = await prisma.exportJob.updateMany({
    where: { id: job.id, status: 'PROCESSING', workerId, leaseVersion: job.leaseVersion },
    data: { heartbeatAt: new Date() },
  });
  if (!result.count) throw Object.assign(new Error('Export ownership was lost or the job was cancelled'), { code: 'LEASE_LOST' });
};

const hydrateReport = async (report) => {
  if (report.type !== 'calibration') return report;
  let standards = [];
  try { standards = JSON.parse(report.refStandards || '[]'); } catch { standards = []; }
  if (!standards.length) standards = buildReportStandards(report.instrument || {});
  return { ...report, refStandards: JSON.stringify(await hydrateReferenceStandards(standards)) };
};

const processJob = async (job) => {
  const selection = job.reportSelection || {};
  const invoice = await prisma.invoice.findUnique({
    where: { id: job.invoiceId },
    include: {
      customer: true,
      reports: {
        where: {
          type: { in: selection.reportTypes || ['calibration', 'test'] },
          ...(selection.reportIds?.length ? { id: { in: selection.reportIds } } : {}),
        },
        include: { customer: true, instrument: { include: { standards: true } }, invoice: true },
        orderBy: [{ type: 'asc' }, { issueDate: 'asc' }, { id: 'asc' }],
      },
    },
  });
  if (!invoice) throw new Error('Invoice no longer exists');
  if (invoice.reports.length !== (selection.reportIds || []).length) {
    throw new Error('One or more reports selected for this export no longer exist');
  }
  for (const report of invoice.reports) {
    const expectedRevision = selection.reportRevisions?.[report.id];
    if (!expectedRevision || report.updatedAt.toISOString() !== expectedRevision) {
      throw new Error(`Report ${report.id} changed after this export was queued; submit a new export`);
    }
  }
  const savedSettings = await prisma.certificateSettings.findUnique({ where: { id: 1 } }) || {};
  const settings = {
    email: 'navreet@sanc.in',
    contactNumber: '+91 99673 28933',
    calibratedByName: 'Priyanshu Surti',
    calibratedBySignature: savedSettings.calibratedBySignature || '/surti.png',
    approvedByName: 'Nitesh Yadav',
    approvedBySignature: savedSettings.approvedBySignature || '/yadav.png',
    ...savedSettings,
  };
  settings.calibratedBySignature = settings.calibratedBySignature || '/surti.png';
  settings.approvedBySignature = settings.approvedBySignature || '/yadav.png';
  const hydrated = [];
  for (const report of invoice.reports) hydrated.push(await hydrateReport(report));
  const calibration = hydrated.filter((report) => report.type === 'calibration').sort((left, right) => {
    const sequence = (report) => Number(String(report.certificateNo || '').match(/\/(\d{4})$/)?.[1] || Number.MAX_SAFE_INTEGER);
    return sequence(left) - sequence(right) || left.id - right.id;
  });
  const tests = hydrated.filter((report) => report.type === 'test');
  const archivePoNumber = tests.find((report) => report.poNumber)?.poNumber || '';
  calibration.forEach((report, index) => { report.exportSequence = index + 1; });
  calibration.forEach((report) => { if (!report.poNumber) report.poNumber = archivePoNumber; });
  const units = [...calibration, ...tests]
    .flatMap((report) => getRenderVariants(report).map((variant) => ({ report, variant })));
  if (!units.length) throw new Error('No printable reports remain in this export');
  if (units.length > exportConfig.maxReports) throw new Error('Export exceeds the configured report limit');
  await prisma.exportJob.updateMany({
    where: { id: job.id, status: 'PROCESSING', workerId, leaseVersion: job.leaseVersion },
    data: { totalReports: units.length, completedReports: 0, failedReports: 0, progress: 0 },
  });

  await assertStorageCapacity();
  const part = tempPathFor(`${job.id}.${job.leaseVersion}.zip.part`);
  const destination = exportPathFor(job.id);
  await fs.rm(part, { force: true });
  let nextStorageCheck = 10 * 1024 * 1024;
  const zip = new FileZipWriter(part, {
    onBytes: async (bytes) => {
      if (bytes > exportConfig.maxArchiveBytes) throw new Error('Archive exceeds the configured size limit');
      if (bytes >= nextStorageCheck) {
        await assertStorageCapacity();
        nextStorageCheck += 10 * 1024 * 1024;
      }
    },
  });
  let cacheHits = 0;
  try {
    for (const [index, unit] of units.entries()) {
      await heartbeat(job);
      const cached = await getOrRenderCachedPdf({ invoice, ...unit, settings, workerId });
      if (cached.cacheHit) cacheHits += 1;
      const prefix = unit.report.type === 'test' ? 'TC' : 'CC';
      const number = unit.report.type === 'test' ? unit.variant + 1 : unit.report.exportSequence;
      const name = `${prefix}-${safeName(invoice.invoiceNumber, `invoice-${invoice.id}`)}-${String(number).padStart(4, '0')}.pdf`;
      await zip.addFile(name, cached.path);
      const completed = index + 1;
      const updated = await prisma.exportJob.updateMany({
        where: { id: job.id, status: 'PROCESSING', workerId, leaseVersion: job.leaseVersion },
        data: { completedReports: completed, progress: Math.floor((completed / units.length) * 100), heartbeatAt: new Date() },
      });
      if (!updated.count) throw Object.assign(new Error('Export was cancelled or ownership was lost'), { code: 'LEASE_LOST' });
    }
    await zip.finish();
    await heartbeat(job);
    const stat = await fs.stat(part);
    await assertStorageCapacity(stat.size);
    const checksum = await new Promise(async (resolve, reject) => {
      try {
        const hash = crypto.createHash('sha256');
        const handle = await fs.open(part, 'r');
        try { for await (const chunk of handle.createReadStream({ autoClose: false })) hash.update(chunk); } finally { await handle.close(); }
        resolve(hash.digest('hex'));
      } catch (error) { reject(error); }
    });
    await fs.rm(destination, { force: true });
    await fs.rename(part, destination);
    const completed = await prisma.exportJob.updateMany({
      where: { id: job.id, status: 'PROCESSING', workerId, leaseVersion: job.leaseVersion },
      data: {
        status: 'COMPLETED', progress: 100, completedReports: units.length, filePath: destination,
        fileSize: BigInt(stat.size), checksum, completedAt: new Date(),
        expiresAt: new Date(Date.now() + exportConfig.ttlHours * 60 * 60 * 1000), workerId: null, heartbeatAt: null,
      },
    });
    if (!completed.count) {
      await fs.rm(destination, { force: true });
      throw Object.assign(new Error('Export ownership was lost before publication'), { code: 'LEASE_LOST' });
    }
    logger.info('Export completed', { jobId: job.id, reports: units.length, cacheHits, archiveBytes: stat.size });
  } catch (error) {
    zip.destroy();
    await fs.rm(part, { force: true }).catch(() => {});
    throw error;
  }
};

const failJob = async (job, error) => {
  if (error.code === 'LEASE_LOST') return;
  const retry = job.attempts < job.maxAttempts;
  const backoffMs = Math.min(60_000, 2000 * (2 ** Math.max(0, job.attempts - 1)));
  await prisma.exportJob.updateMany({
    where: { id: job.id, status: 'PROCESSING', workerId, leaseVersion: job.leaseVersion },
    data: retry ? {
      status: 'PENDING', availableAt: new Date(Date.now() + backoffMs), workerId: null, heartbeatAt: null,
      errorMessage: error.message.slice(0, 2000), completedReports: 0, failedReports: 0, progress: 0,
    } : {
      status: 'FAILED', activeKey: null, workerId: null, heartbeatAt: null,
      errorMessage: error.message.slice(0, 2000), failedReports: { increment: 1 },
    },
  });
  logger.error('Export processing failed', { jobId: job.id, attempt: job.attempts, retry, error: error.message, stack: error.stack });
};

const runLoop = async (loop) => {
  while (!stopping) {
    let job;
    try {
      job = await claimJob();
      if (!job) { await delay(exportConfig.pollIntervalMs); continue; }
      logger.info('Export claimed', { jobId: job.id, workerId, loop, attempt: job.attempts, leaseVersion: job.leaseVersion });
      let heartbeatFailure = null;
      const heartbeatTimer = setInterval(() => {
        heartbeat(job).catch((error) => { heartbeatFailure = error; });
      }, exportConfig.heartbeatSeconds * 1000);
      heartbeatTimer.unref();
      try {
        await processJob(job);
        if (heartbeatFailure) throw heartbeatFailure;
      } finally {
        clearInterval(heartbeatTimer);
      }
    } catch (error) {
      if (job) await failJob(job, error).catch((failure) => logger.error('Failed to record export failure', { error: failure.message }));
      else logger.error('Export worker loop error', { loop, error: error.message });
      await delay(Math.min(exportConfig.pollIntervalMs, 2000));
    }
  }
};

await ensureExportStorage();
await cleanupExports().catch((error) => logger.error('Initial export cleanup failed', { error: error.message }));
const cleanupTimer = setInterval(() => cleanupExports().catch((error) => logger.error('Export cleanup failed', { error: error.message })), exportConfig.cleanupIntervalMs);
cleanupTimer.unref();
const metricsTimer = setInterval(async () => {
  try {
    const [pending, processing, storage, chromiumRssBytes] = await Promise.all([
      prisma.exportJob.count({ where: { status: 'PENDING' } }),
      prisma.exportJob.count({ where: { status: 'PROCESSING' } }),
      assertStorageCapacity(),
      getChromiumMemoryBytes(),
    ]);
    logger.info('Export worker metrics', {
      workerId, pendingJobs: pending, activeJobs: processing, chromiumRssBytes,
      memory: process.memoryUsage(), storage,
    });
  } catch (error) {
    logger.warn('Export worker metrics unavailable', { error: error.message });
  }
}, Number.parseInt(process.env.EXPORT_METRICS_INTERVAL_MS || '60000', 10));
metricsTimer.unref();
logger.info('Export worker started', { workerId, concurrency: exportConfig.workerConcurrency });

const loops = Array.from({ length: exportConfig.workerConcurrency }, (_, index) => runLoop(index + 1));
const shutdown = async (signal) => {
  if (stopping) return;
  stopping = true;
  clearInterval(cleanupTimer);
  clearInterval(metricsTimer);
  logger.info('Export worker graceful shutdown', { signal, workerId });
  await Promise.allSettled(loops);
  await closePdfRenderer();
  await prisma.$disconnect();
};
process.once('SIGTERM', () => { void shutdown('SIGTERM'); });
process.once('SIGINT', () => { void shutdown('SIGINT'); });
await Promise.all(loops);
