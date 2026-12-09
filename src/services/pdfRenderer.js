import fs from 'fs/promises';
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';
import logger from '../config/logger.js';
import { recordPdfResult, setPdfQueueDepth } from './performanceMetrics.js';

const positiveInt = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

const concurrency = positiveInt(process.env.PDF_RENDER_CONCURRENCY, 1);
const maxPending = positiveInt(process.env.PDF_RENDER_QUEUE_LIMIT, 100);
const renderTimeoutMs = positiveInt(process.env.PDF_RENDER_TIMEOUT_MS, 60000);
const browserMaxRenders = positiveInt(process.env.PDF_BROWSER_MAX_RENDERS, 100);
const browserMaxRssBytes = positiveInt(process.env.PDF_BROWSER_MAX_RSS_MB, 600) * 1024 * 1024;

const chromeCandidates = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

let browser = null;
let browserPromise = null;
let shuttingDown = false;
let active = 0;
let rendersSinceLaunch = 0;
const pending = [];

const updateDepth = () => setPdfQueueDepth({ active, pending: pending.length });

const findChromeExecutable = async () => {
  for (const candidate of chromeCandidates) {
    try {
      await fs.access(candidate);
      return candidate;
    } catch {
      // Continue to the next configured installation.
    }
  }
  return null;
};

const getChromeExecutable = async () => {
  if (process.env.CHROME_PATH) {
    return { executablePath: process.env.CHROME_PATH, usesBundledChromium: false };
  }
  if (process.platform === 'win32') {
    const executablePath = await findChromeExecutable();
    return executablePath ? { executablePath, usesBundledChromium: false } : null;
  }

  try {
    const executablePath = await chromium.executablePath();
    if (executablePath) return { executablePath, usesBundledChromium: true };
  } catch (error) {
    logger.warn('Bundled Chromium executable unavailable', { error: error.message });
  }
  const executablePath = await findChromeExecutable();
  return executablePath ? { executablePath, usesBundledChromium: false } : null;
};

export const buildChromiumArgs = (usesBundledChromium) => {
  const incompatibleArgs = new Set([
    '--disable-web-security',
    '--allow-running-insecure-content',
    // Incognito contexts crash the bundled Chromium build in single-process
    // mode. Multi-process mode also gives each renderer proper isolation.
    '--single-process',
    ...(!usesBundledChromium ? [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--no-zygote',
    ] : []),
  ]);

  return [
    ...chromium.args.filter((argument) => !incompatibleArgs.has(argument)),
    '--disable-gpu',
    '--disable-dev-shm-usage',
  ];
};

const launchBrowser = async () => {
  const chrome = await getChromeExecutable();
  if (!chrome) throw new Error('Chrome or Chromium was not found on the server.');
  const { executablePath, usesBundledChromium } = chrome;

  if (usesBundledChromium) {
    logger.warn('Using bundled Chromium with its required sandbox-disabled launch mode');
  }

  const launched = await puppeteer.launch({
    args: buildChromiumArgs(usesBundledChromium),
    defaultViewport: chromium.defaultViewport,
    executablePath,
    headless: chromium.headless,
  });
  rendersSinceLaunch = 0;

  launched.once('disconnected', () => {
    if (browser === launched) browser = null;
    logger.warn('Shared Chromium process disconnected');
  });
  return launched;
};

const processTreePids = async (pid, seen = new Set()) => {
  if (!pid || seen.has(pid) || process.platform !== 'linux') return seen;
  seen.add(pid);
  try {
    const children = await fs.readFile(`/proc/${pid}/task/${pid}/children`, 'utf8');
    for (const value of children.trim().split(/\s+/).filter(Boolean)) {
      await processTreePids(Number(value), seen);
    }
  } catch { /* process exited or /proc is unavailable */ }
  return seen;
};

export const getChromiumMemoryBytes = async () => {
  const pid = browser?.process()?.pid;
  if (!pid) return 0;
  let total = 0;
  for (const processId of await processTreePids(pid)) {
    try {
      const status = await fs.readFile(`/proc/${processId}/status`, 'utf8');
      const kib = Number(status.match(/^VmRSS:\s+(\d+)\s+kB$/m)?.[1] || 0);
      total += kib * 1024;
    } catch { /* process exited */ }
  }
  return total;
};

const recycleBrowserIfNeeded = async () => {
  if (!browser || active !== 0) return;
  const rssBytes = await getChromiumMemoryBytes();
  if (rendersSinceLaunch < browserMaxRenders && rssBytes < browserMaxRssBytes) return;
  const current = browser;
  browser = null;
  logger.info('Recycling shared Chromium process', { rendersSinceLaunch, rssBytes });
  await closeQuietly(current);
};

const getBrowser = async () => {
  if (shuttingDown) throw new Error('PDF renderer is shutting down');
  if (browser?.isConnected()) return browser;
  if (!browserPromise) {
    browserPromise = launchBrowser()
      .then(async (launched) => {
        if (shuttingDown) {
          await launched.close();
          throw new Error('PDF renderer is shutting down');
        }
        browser = launched;
        return launched;
      })
      .finally(() => {
        browserPromise = null;
      });
  }
  return browserPromise;
};

const allowedOrigins = () => new Set(
  (process.env.PDF_ALLOWED_RESOURCE_ORIGINS || `${process.env.CORS_ORIGIN || 'http://localhost:5173'},${process.env.REPORT_ASSET_BASE_URL || ''}`)
    .split(',')
    .map((value) => value.trim())
    .filter((value) => value && value !== '*')
    .map((value) => {
      try { return new URL(value).origin; } catch { return null; }
    })
    .filter(Boolean)
);

const configureRequestPolicy = async (page) => {
  const trusted = allowedOrigins();
  await page.setRequestInterception(true);
  page.on('request', (request) => {
    const value = request.url();
    try {
      const url = new URL(value);
      if (['data:', 'blob:', 'about:'].includes(url.protocol)) return request.continue();
      if (!['http:', 'https:'].includes(url.protocol)) return request.abort('blockedbyclient');
      if (trusted.has(url.origin)) return request.continue();
    } catch {
      // Invalid and relative network requests are blocked.
    }
    return request.abort('blockedbyclient');
  });
};

const closeQuietly = async (resource) => {
  if (!resource) return;
  let cleanupTimer;
  try {
    await Promise.race([
      resource.close(),
      new Promise((resolve) => { cleanupTimer = setTimeout(resolve, 2000); }),
    ]);
  } catch {
    // A crashed browser commonly closes pages and contexts first.
  } finally {
    clearTimeout(cleanupTimer);
  }
};

const render = async (html) => {
  const sharedBrowser = await getBrowser();
  let context;
  let page;
  let timeout;

  try {
    // Puppeteer 21 uses this name for isolated browser contexts.
    context = await sharedBrowser.createIncognitoBrowserContext();
    page = await context.newPage();
    await page.setJavaScriptEnabled(false);
    await configureRequestPolicy(page);

    const timedOut = new Promise((_, reject) => {
      timeout = setTimeout(() => {
        const error = new Error(`PDF rendering timed out after ${renderTimeoutMs} ms`);
        error.code = 'PDF_RENDER_TIMEOUT';
        reject(error);
        void closeQuietly(page);
      }, renderTimeoutMs);
    });

    return await Promise.race([
      (async () => {
        await page.setContent(html, { waitUntil: 'load', timeout: Math.min(renderTimeoutMs, 30000) });
        await page.emulateMediaType('print');
        return page.pdf({
          format: 'A4',
          printBackground: true,
          preferCSSPageSize: true,
          margin: { top: 0, right: 0, bottom: 0, left: 0 },
        });
      })(),
      timedOut,
    ]);
  } finally {
    clearTimeout(timeout);
    await closeQuietly(page);
    await closeQuietly(context);
  }
};

const renderWithRecovery = async (html) => {
  try {
    return await render(html);
  } catch (error) {
    const transient = /disconnected|target closed|session closed|protocol error/i.test(error?.message || '');
    if (!transient || shuttingDown) throw error;
    logger.warn('Retrying PDF once after Chromium interruption', { error: error.message });
    return render(html);
  }
};

const drain = () => {
  while (!shuttingDown && active < concurrency && pending.length) {
    const job = pending.shift();
    active += 1;
    updateDepth();
    const startedAt = Date.now();

    renderWithRecovery(job.html)
      .then((pdf) => {
        rendersSinceLaunch += 1;
        recordPdfResult({ durationMs: Date.now() - startedAt, success: true });
        job.resolve(pdf);
      })
      .catch((error) => {
        recordPdfResult({ durationMs: Date.now() - startedAt, success: false });
        job.reject(error);
      })
      .finally(async () => {
        active -= 1;
        updateDepth();
        await recycleBrowserIfNeeded();
        drain();
      });
  }
};

export const renderPdf = (html) => new Promise((resolve, reject) => {
  if (shuttingDown) return reject(Object.assign(new Error('PDF renderer is shutting down'), { statusCode: 503 }));
  if (pending.length >= maxPending) {
    return reject(Object.assign(new Error('PDF render queue is full. Please retry shortly.'), {
      code: 'PDF_QUEUE_FULL',
      statusCode: 503,
    }));
  }
  pending.push({ html, resolve, reject });
  updateDepth();
  drain();
});

export const closePdfRenderer = async () => {
  shuttingDown = true;
  const error = Object.assign(new Error('PDF renderer is shutting down'), { statusCode: 503 });
  pending.splice(0).forEach((job) => job.reject(error));
  updateDepth();
  if (browserPromise) {
    try { await browserPromise; } catch { /* Launch failed or was stopped. */ }
  }
  const current = browser;
  browser = null;
  if (current) {
    try { await current.close(); } catch (closeError) {
      logger.warn('Failed to close shared Chromium cleanly', { error: closeError.message });
    }
  }
};

export const getPdfQueueState = () => ({ active, pending: pending.length, concurrency, maxPending });

