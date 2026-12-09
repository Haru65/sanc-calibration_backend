import fs from 'node:fs/promises';
import path from 'node:path';
import pkg from '@prisma/client';
import logger from '../config/logger.js';
import { exportConfig } from '../config/exportConfig.js';
import { cachePathFor, exportPathFor } from './exportStorage.js';

const { PrismaClient } = pkg;
const prisma = new PrismaClient();

const removeOldParts = async () => {
  const cutoff = Date.now() - Math.max(exportConfig.leaseSeconds * 2 * 1000, 60 * 60 * 1000);
  const names = await fs.readdir(exportConfig.tempPath);
  await Promise.all(names.filter((name) => name.endsWith('.part')).map(async (name) => {
    const filename = path.join(exportConfig.tempPath, name);
    try {
      if ((await fs.stat(filename)).mtimeMs < cutoff) await fs.rm(filename, { force: true });
    } catch { /* raced with a writer */ }
  }));
  const cacheNames = await fs.readdir(exportConfig.cachePath);
  await Promise.all(cacheNames.filter((name) => /^[a-f0-9]{64}-[a-f0-9-]{36}\.pdf$/i.test(name)).map(async (name) => {
    const filename = path.join(exportConfig.cachePath, name);
    try {
      if ((await fs.stat(filename)).mtimeMs < cutoff) await fs.rm(filename, { force: true });
    } catch { /* raced with a cache publisher */ }
  }));

  const orphanExportCutoff = Date.now() - (exportConfig.ttlHours * 60 + exportConfig.cleanupGraceMinutes) * 60 * 1000;
  const exportNames = await fs.readdir(exportConfig.exportsPath);
  for (const name of exportNames.filter((value) => /^[0-9a-f-]{36}\.zip$/i.test(value))) {
    const id = name.slice(0, -4);
    const filename = path.join(exportConfig.exportsPath, name);
    try {
      if ((await fs.stat(filename)).mtimeMs >= orphanExportCutoff) continue;
      if (!await prisma.exportJob.count({ where: { id } })) await fs.rm(filename, { force: true });
    } catch { /* raced with another cleanup */ }
  }

  const orphanCacheCutoff = Date.now() - exportConfig.cacheTtlDays * 24 * 60 * 60 * 1000;
  for (const name of cacheNames.filter((value) => /^[a-f0-9]{64}\.pdf$/i.test(value))) {
    const cacheKey = name.slice(0, -4);
    const filename = path.join(exportConfig.cachePath, name);
    try {
      if ((await fs.stat(filename)).mtimeMs >= orphanCacheCutoff) continue;
      if (!await prisma.pdfCacheEntry.count({ where: { cacheKey } })) await fs.rm(filename, { force: true });
    } catch { /* raced with another cleanup */ }
  }
};

export const cleanupExports = async () => {
  await prisma.exportJob.updateMany({
    where: { status: 'COMPLETED', expiresAt: { lt: new Date() } },
    data: { status: 'EXPIRED', activeKey: null },
  });
  const deleteBefore = new Date(Date.now() - exportConfig.cleanupGraceMinutes * 60 * 1000);
  const expired = await prisma.exportJob.findMany({
    where: { status: 'EXPIRED', expiresAt: { lt: deleteBefore }, filePath: { not: null } },
    select: { id: true, filePath: true },
    take: 100,
  });
  for (const job of expired) {
    const changed = await prisma.exportJob.updateMany({
      where: { id: job.id, status: 'EXPIRED', expiresAt: { lt: deleteBefore } },
      data: { filePath: null },
    });
    if (changed.count && job.filePath === exportPathFor(job.id)) {
      await fs.rm(job.filePath, { force: true }).catch(() => {});
    }
  }
  const cacheBefore = new Date(Date.now() - exportConfig.cacheTtlDays * 24 * 60 * 60 * 1000);
  const staleCache = await prisma.pdfCacheEntry.findMany({
    where: { status: { in: ['READY', 'FAILED'] }, lastUsedAt: { lt: cacheBefore } },
    select: { id: true, cacheKey: true, filePath: true },
    take: 100,
  });
  for (const entry of staleCache) {
    const deleted = await prisma.pdfCacheEntry.deleteMany({
      where: { id: entry.id, status: { in: ['READY', 'FAILED'] }, lastUsedAt: { lt: cacheBefore } },
    });
    if (deleted.count && entry.filePath === cachePathFor(entry.cacheKey)) {
      await fs.rm(entry.filePath, { force: true }).catch(() => {});
    }
  }
  await removeOldParts();
  if (expired.length || staleCache.length) logger.info('Export storage cleaned', { exports: expired.length, cacheEntries: staleCache.length });
};
