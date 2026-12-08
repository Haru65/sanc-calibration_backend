import pkg from '@prisma/client';
import logger from '../config/logger.js';
import { renderPdf } from '../services/pdfRenderer.js';
import { StreamingZipWriter } from '../services/streamingZip.js';
import {
  buildCalculatedReadingsForReport,
  buildReportStandards,
  hydrateReferenceStandards,
} from '../services/calibrationReportService.js';

const { PrismaClient } = pkg;
const prisma = new PrismaClient();

const safePdfFilename = (value) =>
  String(value || 'certificate.pdf')
    .replace(/[<>:"/\\|?*\x00-\x1F]+/g, '-')
    .replace(/\.pdf$/i, '')
    .replace(/^-+|-+$/g, '') || 'certificate';

const maxHtmlBytes = () => Number.parseInt(process.env.PDF_HTML_MAX_BYTES || String(2 * 1024 * 1024), 10);

const validateJsonField = (data, fieldName, expectedRoot) => {
  if (data[fieldName] === undefined || data[fieldName] === null || data[fieldName] === '') return null;

  try {
    const parsed = typeof data[fieldName] === 'string' ? JSON.parse(data[fieldName]) : data[fieldName];

    if (expectedRoot === 'readings') {
      const rows = Array.isArray(parsed) ? parsed : parsed.rows;
      const sections = parsed.sections;

      if (!Array.isArray(rows) && !Array.isArray(sections)) {
        return `${fieldName} must contain rows or sections`;
      }
    }

    if (expectedRoot === 'items' && !Array.isArray(parsed)) {
      return `${fieldName} must be an array`;
    }
  } catch {
    return `${fieldName} must be valid JSON`;
  }

  return null;
};

const parseJsonList = (value) => {
  if (Array.isArray(value)) return value;
  if (!value || typeof value !== 'string') return [];

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const hasUsableStandard = (standard) => {
  if (!standard || typeof standard !== 'object') return Boolean(standard);

  return [
    standard.name,
    standard.instrument,
    standard.serial,
    standard.serialNo,
    standard.id,
    standard.cert,
    standard.certificateNo,
    standard.reportNo,
    standard.valid,
    standard.certExpiry,
    standard.validUpto,
  ].some((value) => value !== undefined && value !== null && !Array.isArray(value) && String(value).trim() !== '');
};

const instrumentFromReport = (report) =>
  report.instrument || {
    name: report.instrumentName,
    model: report.instrumentModel,
    serial: report.instrumentSerial,
    instrumentId: report.instrumentTag,
    category: report.instrumentName,
    standards: [],
  };

const withResolvedStandards = async (report) => {
  if (!report || String(report.type || '').toLowerCase() !== 'calibration') return report;

  const storedStandards = parseJsonList(report.refStandards);
  const resolvedStandards = storedStandards.some(hasUsableStandard)
    ? storedStandards
    : buildReportStandards(instrumentFromReport(report));
  const refStandards = await hydrateReferenceStandards(resolvedStandards);

  return {
    ...report,
    refStandards: JSON.stringify(refStandards),
  };
};

const withResolvedStandardsBatch = async (reports) => {
  const standardsByReport = reports.map((report) => {
    if (String(report?.type || '').toLowerCase() !== 'calibration') return [];
    const stored = parseJsonList(report.refStandards);
    return stored.some(hasUsableStandard) ? stored : buildReportStandards(instrumentFromReport(report));
  });
  const flattened = standardsByReport.flat();
  const hydrated = flattened.length ? await hydrateReferenceStandards(flattened) : [];
  let offset = 0;
  return reports.map((report, index) => {
    const count = standardsByReport[index].length;
    if (!count) return report;
    const refStandards = hydrated.slice(offset, offset + count);
    offset += count;
    return { ...report, refStandards: JSON.stringify(refStandards) };
  });
};

const reportInclude = {
  customer: true,
  instrument: {
    include: {
      standards: true,
    },
  },
  invoice: true,
};

const sanitizeReportData = (data) => {
  const next = { ...data };
  const errors = [
    validateJsonField(next, 'readings', 'readings'),
    validateJsonField(next, 'items', 'items'),
    validateJsonField(next, 'refStandards', 'items'),
  ].filter(Boolean);

  return { data: next, errors };
};

const stripReportControlFields = (data) => {
  const {
    calculateReadings,
    autoCalculateReadings,
    ...reportData
  } = data;

  return reportData;
};

const shouldCalculateReadings = (data, existingReport = null) => {
  const type = data.type ?? existingReport?.type;
  if (type !== 'calibration') return false;
  if (data.calculateReadings === false || data.autoCalculateReadings === false) return false;

  return (
    data.readings !== undefined ||
    data.calculateReadings === true ||
    data.autoCalculateReadings === true ||
    (!existingReport && data.instrumentId)
  );
};

const prepareReportData = async (data, existingReport = null) => {
  const reportData = stripReportControlFields(data);

  if (shouldCalculateReadings(data, existingReport)) {
    reportData.readings = JSON.stringify(
      await buildCalculatedReadingsForReport(reportData, existingReport)
    );
  }

  return reportData;
};

export const renderReportPdf = async (req, res) => {
  const startedAt = Date.now();
  const { html, filename } = req.body || {};
  const cleanFilename = `${safePdfFilename(filename)}.pdf`;
  const logContext = {
    userId: req.user?.userId || null,
    username: req.user?.username || 'unknown',
    filename: cleanFilename,
  };

  try {
    if (!html || typeof html !== 'string') {
      logger.warn('Invoice PDF download rejected', {
        ...logContext,
        reason: 'Printable HTML is required',
        durationMs: Date.now() - startedAt,
      });
      return res.status(400).json({ error: 'Printable HTML is required' });
    }
    if (Buffer.byteLength(html, 'utf8') > maxHtmlBytes()) {
      return res.status(413).json({ error: 'Printable HTML exceeds the configured size limit' });
    }

    logger.info('Invoice PDF download requested', {
      ...logContext,
      requestBytes: Buffer.byteLength(html, 'utf8'),
    });

    const pdf = await renderPdf(html);
    const pdfBody = pdf;

    res.status(200);
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${cleanFilename}"`,
      'Content-Length': String(pdfBody.byteLength),
      'Cache-Control': 'no-store',
    });
    res.end(pdfBody);

    logger.info('Invoice PDF download completed', {
      ...logContext,
      responseBytes: pdfBody.byteLength,
      durationMs: Date.now() - startedAt,
    });
  } catch (error) {
    logger.error('Invoice PDF download failed', {
      ...logContext,
      durationMs: Date.now() - startedAt,
      error: error.message,
      stack: error.stack,
    });
    if (!res.headersSent) {
      res.status(error.statusCode || 500).json({ error: error.message || 'Failed to render PDF' });
    }
  }
};

export const renderReportArchive = async (req, res) => {
  const jobs = Array.isArray(req.body?.jobs) ? req.body.jobs : [];
  const maxJobs = Number.parseInt(process.env.PDF_ARCHIVE_MAX_JOBS || '100', 10);
  if (!jobs.length) return res.status(400).json({ error: 'At least one PDF job is required' });
  if (jobs.length > maxJobs) return res.status(400).json({ error: `Archive is limited to ${maxJobs} PDFs` });
  if (jobs.some((job) => typeof job?.html !== 'string' || !job.html)) {
    return res.status(400).json({ error: 'Every archive job requires printable HTML' });
  }
  if (jobs.some((job) => Buffer.byteLength(job.html, 'utf8') > maxHtmlBytes())) {
    return res.status(413).json({ error: 'An archive HTML document exceeds the configured size limit' });
  }

  const filename = `${safePdfFilename(req.body?.filename || 'certificates')}.zip`;
  const failures = [];
  let clientDisconnected = false;
  req.once('aborted', () => { clientDisconnected = true; });
  res.once('close', () => { if (!res.writableEnded) clientDisconnected = true; });

  res.status(200);
  res.set({
    'Content-Type': 'application/zip',
    'Content-Disposition': `attachment; filename="${filename}"`,
    'Cache-Control': 'no-store',
    'X-Accel-Buffering': 'no',
  });

  try {
    const archive = new StreamingZipWriter(res);
    for (const [index, job] of jobs.entries()) {
      if (clientDisconnected) break;
      try {
        const pdf = await renderPdf(job.html);
        await archive.add(`${safePdfFilename(job.filename || `report-${index + 1}`)}.pdf`, pdf);
      } catch (error) {
        if (error.code === 'CLIENT_DISCONNECTED') return;
        failures.push(`${job.filename || `report-${index + 1}`}: ${error.message}`);
        logger.warn('PDF omitted from archive', { index, error: error.message });
      }
    }

    if (clientDisconnected) return;
    if (failures.length) {
      await archive.add('archive-errors.txt', Buffer.from(
        `The following reports could not be generated:\n\n${failures.join('\n')}\n`,
        'utf8'
      ));
    }
    await archive.finish();
  } catch (error) {
    logger.error('Archive stream failed', { error: error.message });
    if (!res.headersSent) res.status(500).json({ error: 'Failed to generate archive' });
    else if (!res.destroyed) res.destroy(error);
  }
};

export const calculateReportReadings = async (req, res) => {
  try {
    const readings = await buildCalculatedReadingsForReport(req.body || {});
    res.json(readings);
  } catch (error) {
    logger.error('Calculate report readings error:', error);
    res.status(500).json({ error: 'Failed to calculate readings' });
  }
};

export const getAllReports = async (req, res) => {
  try {
    const { type, search } = req.query;
    const requestedLimit = Number.parseInt(req.query.limit, 10);
    const limit = Number.isFinite(requestedLimit)
      ? Math.min(Math.max(requestedLimit, 1), 100)
      : 50;

    const where = {};

    if (type) {
      where.type = type;
    }

    if (search) {
      where.OR = [
        { certificateNo: { contains: search, mode: 'insensitive' } },
        { tcNumber: { contains: search, mode: 'insensitive' } },
        { customer: { name: { contains: search, mode: 'insensitive' } } },
        { instrumentName: { contains: search, mode: 'insensitive' } },
      ];
    }

    const reports = await prisma.report.findMany({
      where,
      include: reportInclude,
      orderBy: { issueDate: 'desc' },
      take: limit,
    });

    res.json(await withResolvedStandardsBatch(reports));
  } catch (error) {
    logger.error('Get reports error:', error);
    res.status(500).json({ error: 'Failed to fetch reports' });
  }
};

export const getReportById = async (req, res) => {
  try {
    const { id } = req.params;

    const report = await prisma.report.findUnique({
      where: { id: parseInt(id) },
      include: reportInclude,
    });

    if (!report) {
      return res.status(404).json({ error: 'Report not found' });
    }

    res.json(await withResolvedStandards(report));
  } catch (error) {
    logger.error('Get report error:', error);
    res.status(500).json({ error: 'Failed to fetch report' });
  }
};

export const createReport = async (req, res) => {
  try {
    const { data, errors } = sanitizeReportData(req.validated ?? req.body);
    if (errors.length) return res.status(400).json({ errors });
    const reportData = await prepareReportData(data);

    const report = await prisma.report.create({
      data: reportData,
      include: reportInclude,
    });

    logger.info(`Report created: ${report.id}`);
    res.status(201).json(await withResolvedStandards(report));
  } catch (error) {
    logger.error('Create report error:', error);
    res.status(500).json({ error: 'Failed to create report' });
  }
};

export const updateReport = async (req, res) => {
  try {
    const { id } = req.params;
    const { data, errors } = sanitizeReportData(req.validated ?? req.body);
    if (errors.length) return res.status(400).json({ errors });
    const existingReport = await prisma.report.findUnique({
      where: { id: parseInt(id) },
      include: reportInclude,
    });

    if (!existingReport) {
      return res.status(404).json({ error: 'Report not found' });
    }

    const reportData = await prepareReportData(data, existingReport);

    const report = await prisma.report.update({
      where: { id: parseInt(id) },
      data: reportData,
      include: reportInclude,
    });

    logger.info(`Report updated: ${id}`);
    res.json(await withResolvedStandards(report));
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Report not found' });
    }
    logger.error('Update report error:', error);
    res.status(500).json({ error: 'Failed to update report' });
  }
};

export const deleteReport = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.report.delete({
      where: { id: parseInt(id) },
    });

    logger.info(`Report deleted: ${id}`);
    res.json({ message: 'Report deleted successfully' });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Report not found' });
    }
    logger.error('Delete report error:', error);
    res.status(500).json({ error: 'Failed to delete report' });
  }
};
