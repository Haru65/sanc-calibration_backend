import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import pkg from '@prisma/client';
import logger from '../config/logger.js';
import { exportConfig } from '../config/exportConfig.js';
import { atomicWriteFile, cachePathFor } from './exportStorage.js';
import { renderPdf } from './pdfRenderer.js';
import { renderCertificateHtml } from '../generated/reportRenderer.cjs';

const { PrismaClient } = pkg;
const prisma = new PrismaClient();
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const reportRenderAttempts = Math.max(1, Number.parseInt(process.env.PDF_REPORT_MAX_ATTEMPTS || '2', 10) || 2);

const sha256 = (value) => crypto.createHash('sha256').update(value).digest('hex');
const exists = async (filename) => fs.access(filename).then(() => true, () => false);

const revisionKey = ({ report, settings, variant }) => sha256(JSON.stringify({
  reportId: report.id,
  reportUpdatedAt: report.updatedAt,
  report,
  settingsUpdatedAt: settings.updatedAt,
  settings,
  variant,
  templateVersion: exportConfig.templateVersion,
  render: { format: 'A4', printBackground: true, preferCSSPageSize: true },
  assetBaseUrl: exportConfig.assetBaseUrl,
}));

const claimCache = async ({ reportId, cacheKey, workerId }) => {
  const now = new Date();
  const leaseUntil = new Date(now.getTime() + exportConfig.leaseSeconds * 1000);
  let entry = await prisma.pdfCacheEntry.findUnique({ where: { cacheKey } });
  if (!entry) {
    try {
      return await prisma.pdfCacheEntry.create({ data: { reportId, cacheKey, workerId, leaseUntil } });
    } catch (error) {
      if (error.code !== 'P2002') throw error;
      entry = await prisma.pdfCacheEntry.findUnique({ where: { cacheKey } });
    }
  }
  const expectedPath = cachePathFor(cacheKey);
  if (entry.status === 'READY' && entry.filePath === expectedPath && await exists(expectedPath)) return entry;
  const claimed = await prisma.pdfCacheEntry.updateMany({
    where: {
      id: entry.id,
      OR: [{ status: 'FAILED' }, { leaseUntil: null }, { leaseUntil: { lt: now } }],
    },
    data: { status: 'RENDERING', workerId, leaseUntil, leaseVersion: { increment: 1 }, errorMessage: null },
  });
  if (claimed.count) return prisma.pdfCacheEntry.findUnique({ where: { id: entry.id } });
  return null;
};

export const getOrRenderCachedPdf = async ({ invoice, report, settings, variant, workerId }) => {
  const cacheKey = revisionKey({ report, settings, variant });
  const destination = cachePathFor(cacheKey);
  const waitUntil = Date.now() + exportConfig.leaseSeconds * 1000;
  let entry = await claimCache({ reportId: report.id, cacheKey, workerId });
  while (!entry && Date.now() < waitUntil) {
    await delay(1000);
    const current = await prisma.pdfCacheEntry.findUnique({ where: { cacheKey } });
    if (current?.status === 'READY' && current.filePath === destination && await exists(destination)) {
      await prisma.pdfCacheEntry.update({ where: { id: current.id }, data: { lastUsedAt: new Date() } });
      return { path: destination, cacheHit: true, cacheKey };
    }
    entry = await claimCache({ reportId: report.id, cacheKey, workerId });
  }
  if (!entry) throw new Error('Timed out waiting for another worker to render this PDF');
  if (entry.status === 'READY' && entry.filePath === destination && await exists(destination)) {
    await prisma.pdfCacheEntry.update({ where: { id: entry.id }, data: { lastUsedAt: new Date() } });
    return { path: destination, cacheHit: true, cacheKey };
  }

  try {
    const html = renderCertificateHtml({ invoice, report, settings, variant, assetBaseUrl: exportConfig.assetBaseUrl });
    let pdf;
    let lastError;
    for (let attempt = 1; attempt <= reportRenderAttempts; attempt += 1) {
      try { pdf = await renderPdf(html); break; } catch (error) {
        lastError = error;
        if (attempt < reportRenderAttempts) await delay(attempt * 1000);
      }
    }
    if (!pdf) throw lastError;
    const staging = cachePathFor(`${cacheKey}-${crypto.randomUUID()}`);
    await atomicWriteFile(staging, pdf);
    const checksum = sha256(Buffer.from(pdf));
    const ownership = await prisma.pdfCacheEntry.count({
      where: { id: entry.id, status: 'RENDERING', workerId, leaseVersion: entry.leaseVersion },
    });
    if (!ownership) {
      await fs.rm(staging, { force: true });
      throw new Error('PDF cache lease was lost before publication');
    }
    await fs.rename(staging, destination);
    const result = await prisma.pdfCacheEntry.updateMany({
      where: { id: entry.id, status: 'RENDERING', workerId, leaseVersion: entry.leaseVersion },
      data: {
        status: 'READY', filePath: destination, fileSize: BigInt(pdf.byteLength), checksum,
        lastUsedAt: new Date(), workerId: null, leaseUntil: null, errorMessage: null,
      },
    });
    if (!result.count) {
      throw new Error('PDF cache lease was lost before publication');
    }
    return { path: destination, cacheHit: false, cacheKey };
  } catch (error) {
    await prisma.pdfCacheEntry.updateMany({
      where: { id: entry.id, status: 'RENDERING', workerId, leaseVersion: entry.leaseVersion },
      data: { status: 'FAILED', errorMessage: error.message.slice(0, 2000), workerId: null, leaseUntil: null },
    });
    logger.error('PDF cache render failed', { reportId: report.id, cacheKey, error: error.message });
    throw error;
  }
};
