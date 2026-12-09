import path from 'node:path';

const positiveInt = (name, fallback) => {
  const value = Number.parseInt(process.env[name] || '', 10);
  if (process.env[name] && (!Number.isFinite(value) || value <= 0)) {
    throw new Error(`${name} must be a positive integer`);
  }
  return Number.isFinite(value) && value > 0 ? value : fallback;
};

const absolutePath = (name, fallback) => {
  const value = process.env[name] || fallback;
  if (!path.isAbsolute(value)) throw new Error(`${name} must be an absolute path`);
  return path.resolve(value);
};

const defaultRoot = process.env.NODE_ENV === 'production' ? '/var/lib/sanc' : path.resolve('.storage');

export const exportConfig = Object.freeze({
  workerConcurrency: positiveInt('EXPORT_WORKER_CONCURRENCY', 1),
  pollIntervalMs: positiveInt('EXPORT_JOB_POLL_INTERVAL_MS', 2000),
  maxAttempts: positiveInt('EXPORT_MAX_ATTEMPTS', 3),
  ttlHours: positiveInt('EXPORT_TTL_HOURS', 24),
  leaseSeconds: positiveInt('EXPORT_JOB_LEASE_SECONDS', 120),
  heartbeatSeconds: positiveInt('EXPORT_HEARTBEAT_SECONDS', 30),
  pendingPerUser: positiveInt('EXPORT_PENDING_PER_USER', 3),
  pendingGlobal: positiveInt('EXPORT_PENDING_GLOBAL', 20),
  maxReports: positiveInt('EXPORT_MAX_REPORTS', 200),
  maxArchiveBytes: positiveInt('EXPORT_MAX_ARCHIVE_BYTES', 250 * 1024 * 1024),
  minFreeBytes: positiveInt('EXPORT_MIN_FREE_BYTES', 512 * 1024 * 1024),
  maxStorageBytes: positiveInt('EXPORT_MAX_STORAGE_BYTES', 5 * 1024 * 1024 * 1024),
  cleanupIntervalMs: positiveInt('EXPORT_CLEANUP_INTERVAL_MS', 15 * 60 * 1000),
  cleanupGraceMinutes: positiveInt('EXPORT_CLEANUP_GRACE_MINUTES', 15),
  cacheTtlDays: positiveInt('PDF_CACHE_TTL_DAYS', 30),
  exportsPath: absolutePath('EXPORT_STORAGE_PATH', path.join(defaultRoot, 'exports')),
  cachePath: absolutePath('PDF_CACHE_PATH', path.join(defaultRoot, 'pdf-cache')),
  tempPath: absolutePath('EXPORT_TEMP_PATH', path.join(defaultRoot, 'temp')),
  useNginxAccel: String(process.env.EXPORT_USE_NGINX_ACCEL || 'false').toLowerCase() === 'true',
  nginxInternalPath: process.env.EXPORT_NGINX_INTERNAL_PATH || '/protected-exports/',
  templateVersion: process.env.PDF_TEMPLATE_VERSION || '2026-12-09-v1',
  assetBaseUrl: process.env.REPORT_ASSET_BASE_URL || process.env.CORS_ORIGIN?.split(',')[0] || 'http://localhost:5173',
});
