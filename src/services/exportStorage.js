import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { exportConfig } from '../config/exportConfig.js';

export const ensureExportStorage = async () => {
  await Promise.all([
    fsp.mkdir(exportConfig.exportsPath, { recursive: true, mode: 0o750 }),
    fsp.mkdir(exportConfig.cachePath, { recursive: true, mode: 0o750 }),
    fsp.mkdir(exportConfig.tempPath, { recursive: true, mode: 0o750 }),
  ]);
};

export const safeStoredPath = (directory, filename) => {
  const safeName = path.basename(String(filename || ''));
  if (!safeName || safeName !== filename) throw new Error('Invalid stored filename');
  const resolved = path.resolve(directory, safeName);
  if (path.dirname(resolved) !== path.resolve(directory)) throw new Error('Invalid stored path');
  return resolved;
};

export const exportPathFor = (jobId, suffix = '.zip') =>
  safeStoredPath(exportConfig.exportsPath, `${jobId}${suffix}`);

export const tempPathFor = (name) => safeStoredPath(exportConfig.tempPath, path.basename(name));
export const cachePathFor = (cacheKey) => safeStoredPath(exportConfig.cachePath, `${cacheKey}.pdf`);

const directoryBytes = async (directory) => {
  const entries = await fsp.readdir(directory, { withFileTypes: true });
  let bytes = 0;
  for (const entry of entries) {
    if (!entry.isFile()) continue;
    try { bytes += (await fsp.stat(path.join(directory, entry.name))).size; } catch { /* raced with cleanup */ }
  }
  return bytes;
};

export const assertStorageCapacity = async (additionalBytes = 0) => {
  const stats = await fsp.statfs(exportConfig.tempPath);
  const freeBytes = Number(stats.bavail) * Number(stats.bsize);
  if (freeBytes - additionalBytes < exportConfig.minFreeBytes) {
    throw Object.assign(new Error('Insufficient free disk space for export'), { code: 'EXPORT_DISK_FULL' });
  }
  const usedBytes = await Promise.all([
    directoryBytes(exportConfig.exportsPath),
    directoryBytes(exportConfig.cachePath),
    directoryBytes(exportConfig.tempPath),
  ]).then((values) => values.reduce((sum, value) => sum + value, 0));
  if (usedBytes + additionalBytes > exportConfig.maxStorageBytes) {
    throw Object.assign(new Error('Export storage quota exceeded'), { code: 'EXPORT_STORAGE_QUOTA' });
  }
  return { freeBytes, usedBytes };
};

export const atomicWriteFile = async (destination, value) => {
  const part = tempPathFor(`${path.basename(destination)}.${process.pid}.${Date.now()}.part`);
  try {
    await fsp.writeFile(part, value, { mode: 0o640, flag: 'wx' });
    await fsp.rename(part, destination);
  } catch (error) {
    await fsp.rm(part, { force: true }).catch(() => {});
    throw error;
  }
};

export const createReadStream = (filename, options) => fs.createReadStream(filename, options);
