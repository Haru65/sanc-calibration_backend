import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import pkg from '@prisma/client';
import logger from '../config/logger.js';
import { exportConfig } from '../config/exportConfig.js';
import { createReadStream, exportPathFor } from '../services/exportStorage.js';

const { PrismaClient } = pkg;
const prisma = new PrismaClient();
const ACTIVE = ['PENDING', 'PROCESSING'];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const exportKey = (userId, invoiceId, selection) => crypto.createHash('sha256')
  .update(JSON.stringify([userId, invoiceId, selection]))
  .digest('hex');

const selectionFrom = (body = {}) => {
  const reportTypes = [...new Set((body.reportTypes || ['calibration', 'test'])
    .map((value) => String(value).toLowerCase()))].sort();
  if (reportTypes.some((value) => !['calibration', 'test'].includes(value))) {
    throw Object.assign(new Error('reportTypes may contain only calibration and test'), { statusCode: 400 });
  }
  const reportIds = [...new Set((body.reportIds || body.selectedReportIds || [])
    .map((value) => Number.parseInt(value, 10)))].filter(Number.isFinite).sort((a, b) => a - b);
  return { reportTypes, reportIds };
};

const serialize = (job) => ({
  ...job,
  fileSize: job.fileSize === null || job.fileSize === undefined ? null : Number(job.fileSize),
});

const publicJob = (job) => serialize({
  jobId: job.id,
  status: job.status,
  invoiceId: job.invoiceId,
  totalReports: job.totalReports,
  completedReports: job.completedReports,
  failedReports: job.failedReports,
  progress: job.progress,
  fileSize: job.fileSize,
  errorMessage: job.errorMessage,
  createdAt: job.createdAt,
  startedAt: job.startedAt,
  completedAt: job.completedAt,
  expiresAt: job.expiresAt,
});

const ownedJob = (id, userId) => UUID.test(id)
  ? prisma.exportJob.findFirst({ where: { id, userId } })
  : Promise.resolve(null);

export const createExport = async (req, res) => {
  try {
    const invoiceId = Number.parseInt(req.body?.invoiceId, 10);
    if (!Number.isFinite(invoiceId)) return res.status(400).json({ error: 'A valid invoiceId is required' });
    const selection = selectionFrom(req.body);
    const reports = await prisma.report.findMany({
      where: {
        invoiceId,
        type: { in: selection.reportTypes },
        ...(selection.reportIds.length ? { id: { in: selection.reportIds } } : {}),
      },
      select: { id: true, updatedAt: true },
    });
    if (!reports.length) return res.status(404).json({ error: 'No matching reports were found for this invoice' });
    if (selection.reportIds.length && reports.length !== selection.reportIds.length) {
      return res.status(403).json({ error: 'One or more selected reports do not belong to this invoice' });
    }
    if (reports.length > exportConfig.maxReports) {
      return res.status(400).json({ error: `Exports are limited to ${exportConfig.maxReports} reports` });
    }

    const queuedSelection = {
      reportTypes: selection.reportTypes,
      reportIds: reports.map((report) => report.id).sort((a, b) => a - b),
      reportRevisions: Object.fromEntries(reports.map((report) => [report.id, report.updatedAt.toISOString()])),
    };
    const activeKey = exportKey(req.user.userId, invoiceId, queuedSelection);
    const duplicate = await prisma.exportJob.findUnique({ where: { activeKey } });
    if (duplicate) {
      if (duplicate.status === 'COMPLETED' && duplicate.expiresAt && duplicate.expiresAt <= new Date()) {
        await prisma.exportJob.updateMany({ where: { id: duplicate.id, activeKey }, data: { status: 'EXPIRED', activeKey: null } });
      } else {
        return res.status(202).json({
          jobId: duplicate.id,
          status: duplicate.status,
          message: duplicate.status === 'COMPLETED' ? 'Existing archive is ready' : 'Archive generation already queued',
        });
      }
    }

    const [userPending, globalPending] = await prisma.$transaction([
      prisma.exportJob.count({ where: { userId: req.user.userId, status: { in: ACTIVE } } }),
      prisma.exportJob.count({ where: { status: { in: ACTIVE } } }),
    ]);
    if (userPending >= exportConfig.pendingPerUser) return res.status(429).json({ error: 'Your export queue limit has been reached' });
    if (globalPending >= exportConfig.pendingGlobal) return res.status(503).json({ error: 'The export queue is currently full' });

    let job;
    try {
      job = await prisma.exportJob.create({
        data: {
          userId: req.user.userId,
          invoiceId,
          reportSelection: queuedSelection,
          totalReports: reports.length,
          maxAttempts: exportConfig.maxAttempts,
          activeKey,
        },
      });
    } catch (error) {
      if (error.code !== 'P2002') throw error;
      job = await prisma.exportJob.findUnique({ where: { activeKey } });
    }
    res.status(202).json({ jobId: job.id, status: job.status, message: 'Archive generation queued' });
  } catch (error) {
    logger.error('Create export failed', { userId: req.user?.userId, error: error.message });
    res.status(error.statusCode || 500).json({ error: error.statusCode ? error.message : 'Failed to queue export' });
  }
};

export const getExportStatus = async (req, res) => {
  const job = await ownedJob(req.params.jobId, req.user.userId);
  if (!job) return res.status(404).json({ error: 'Export not found' });
  return res.json(publicJob(job));
};

export const listExports = async (req, res) => {
  const jobs = await prisma.exportJob.findMany({
    where: { userId: req.user.userId },
    orderBy: { createdAt: 'desc' },
    take: 50,
  });
  res.json(jobs.map(publicJob));
};

export const cancelExport = async (req, res) => {
  if (!UUID.test(req.params.jobId)) return res.status(400).json({ error: 'Invalid export ID' });
  const result = await prisma.exportJob.updateMany({
    where: { id: req.params.jobId, userId: req.user.userId, status: { in: ACTIVE } },
    data: { status: 'CANCELLED', activeKey: null, workerId: null, heartbeatAt: null, errorMessage: 'Cancelled by user' },
  });
  if (!result.count) return res.status(409).json({ error: 'Export cannot be cancelled' });
  res.json({ jobId: req.params.jobId, status: 'CANCELLED' });
};

export const retryExport = async (req, res) => {
  const job = await ownedJob(req.params.jobId, req.user.userId);
  if (!job) return res.status(404).json({ error: 'Export not found' });
  if (!['FAILED', 'CANCELLED'].includes(job.status)) return res.status(409).json({ error: 'Only failed or cancelled exports can be retried' });
  const activeKey = exportKey(job.userId, job.invoiceId, job.reportSelection);
  let updated;
  try {
    updated = await prisma.exportJob.update({
      where: { id: job.id },
      data: {
        status: 'PENDING', availableAt: new Date(), attempts: 0, completedReports: 0, failedReports: 0,
        progress: 0, errorMessage: null, activeKey, filePath: null, fileSize: null, checksum: null,
      },
    });
  } catch (error) {
    if (error.code !== 'P2002') throw error;
    updated = await prisma.exportJob.findUnique({ where: { activeKey } });
  }
  res.status(202).json(publicJob(updated));
};

export const downloadExport = async (req, res) => {
  const job = await ownedJob(req.params.jobId, req.user.userId);
  if (!job) return res.status(404).json({ error: 'Export not found' });
  if (job.status !== 'COMPLETED' || !job.filePath) return res.status(409).json({ error: 'Export is not ready' });
  if (!job.expiresAt || job.expiresAt <= new Date()) return res.status(410).json({ error: 'Export has expired' });
  const expected = exportPathFor(job.id);
  if (path.resolve(job.filePath) !== expected) return res.status(500).json({ error: 'Invalid export storage record' });
  let stat;
  try { stat = await fs.stat(expected); } catch { return res.status(410).json({ error: 'Export file is no longer available' }); }
  const filename = `invoice-${job.invoiceId}-certificates.zip`;
  res.set({
    'Content-Type': 'application/zip',
    'Content-Disposition': `attachment; filename="${filename}"`,
    'Cache-Control': 'private, no-store',
    'Accept-Ranges': 'bytes',
  });
  if (exportConfig.useNginxAccel) {
    res.set('X-Accel-Redirect', `${exportConfig.nginxInternalPath}${path.basename(expected)}`);
    return res.end();
  }
  const range = req.headers.range?.match(/^bytes=(\d*)-(\d*)$/);
  let start = 0;
  let end = stat.size - 1;
  if (range) {
    start = range[1] ? Number(range[1]) : start;
    end = range[2] ? Number(range[2]) : end;
    if (!Number.isFinite(start) || !Number.isFinite(end) || start > end || end >= stat.size) {
      res.status(416).set('Content-Range', `bytes */${stat.size}`).end();
      return;
    }
    res.status(206).set('Content-Range', `bytes ${start}-${end}/${stat.size}`);
  }
  res.set('Content-Length', String(end - start + 1));
  createReadStream(expected, { start, end }).on('error', (error) => {
    logger.error('Export download stream failed', { jobId: job.id, error: error.message });
    if (!res.destroyed) res.destroy(error);
  }).pipe(res);
};
