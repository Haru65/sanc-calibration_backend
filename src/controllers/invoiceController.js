import pkg from '@prisma/client';
import logger from '../config/logger.js';

const { PrismaClient } = pkg;
const prisma = new PrismaClient();

const positiveInt = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

const invoiceListSelect = {
  id: true,
  invoiceNumber: true,
  issueDate: true,
  calibrationDate: true,
  dueDate: true,
  amount: true,
  status: true,
  customer: { select: { id: true, name: true } },
  _count: { select: { reports: true } },
};

const invoiceDetailInclude = {
  customer: true,
  reports: {
    include: {
      customer: true,
      instrument: { include: { standards: true } },
      invoice: true,
    },
    orderBy: { issueDate: 'asc' },
  },
};

const buildInvoiceWhere = ({ search, from, to, status }) => {
  const where = {};
  if (search) {
    where.OR = [
      { invoiceNumber: { contains: search, mode: 'insensitive' } },
      { customer: { name: { contains: search, mode: 'insensitive' } } },
    ];
  }
  if (status) where.status = { equals: status, mode: 'insensitive' };
  if (from || to) {
    where.issueDate = {};
    if (from) {
      const date = new Date(`${from}T00:00:00.000Z`);
      if (Number.isNaN(date.getTime())) throw Object.assign(new Error('Invalid from date'), { statusCode: 400 });
      where.issueDate.gte = date;
    }
    if (to) {
      const date = new Date(`${to}T23:59:59.999Z`);
      if (Number.isNaN(date.getTime())) throw Object.assign(new Error('Invalid to date'), { statusCode: 400 });
      where.issueDate.lte = date;
    }
  }
  return where;
};

export const getAllInvoices = async (req, res) => {
  const startedAt = Date.now();
  try {
    const requestedPage = Number.parseInt(req.query.page, 10);
    const requestedPageSize = Number.parseInt(req.query.pageSize, 10);
    const page = Number.isFinite(requestedPage) ? Math.max(requestedPage, 1) : 1;
    const maxPageSize = positiveInt(process.env.INVOICE_PAGE_SIZE_MAX, 100);
    const defaultPageSize = Math.min(positiveInt(process.env.INVOICE_PAGE_SIZE_DEFAULT, 25), maxPageSize);
    const pageSize = Number.isFinite(requestedPageSize)
      ? Math.min(Math.max(requestedPageSize, 1), maxPageSize)
      : defaultPageSize;
    const sortable = new Set(['issueDate', 'calibrationDate', 'dueDate', 'invoiceNumber', 'amount', 'status']);
    const sortBy = sortable.has(req.query.sortBy) ? req.query.sortBy : 'issueDate';
    const sortOrder = req.query.sortOrder === 'asc' ? 'asc' : 'desc';
    const where = buildInvoiceWhere(req.query);

    const [invoices, total] = await prisma.$transaction([
      prisma.invoice.findMany({
        where,
        select: invoiceListSelect,
        orderBy: { [sortBy]: sortOrder },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.invoice.count({ where }),
    ]);

    const body = JSON.stringify({
      data: invoices,
      pagination: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) },
    });
    const responseBytes = Buffer.byteLength(body);
    res.set('X-Response-Bytes', String(responseBytes));
    res.type('application/json').send(body);
    if (process.env.PERFORMANCE_LOGGING_ENABLED === 'true') {
      logger.info('Invoice list performance', {
        durationMs: Date.now() - startedAt,
        responseBytes,
        resultCount: invoices.length,
      });
    }
  } catch (error) {
    logger.error('Get invoices error:', error);
    res.status(error.statusCode || 500).json({ error: error.statusCode ? error.message : 'Failed to fetch invoices' });
  }
};

export const getInvoiceById = async (req, res) => {
  try {
    const id = Number.parseInt(req.params.id, 10);
    if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid invoice ID' });
    const invoice = await prisma.invoice.findUnique({ where: { id }, include: invoiceDetailInclude });
    if (!invoice) return res.status(404).json({ error: 'Invoice not found' });
    res.json(invoice);
  } catch (error) {
    logger.error('Get invoice error:', error);
    res.status(500).json({ error: 'Failed to fetch invoice' });
  }
};

export const exportToCSV = async (req, res) => {
  const startedAt = Date.now();
  const logContext = {
    userId: req.user?.userId || null,
    username: req.user?.username || 'unknown',
    hasSearch: Boolean(req.query.search),
    from: req.query.from || null,
    to: req.query.to || null,
  };

  logger.info('Invoice CSV download requested', logContext);

  try {
    const { from, to, search } = req.query;

    const where = buildInvoiceWhere({ from, to, search });

    const invoices = await prisma.invoice.findMany({
      where,
      select: {
        invoiceNumber: true,
        calibrationDate: true,
        issueDate: true,
        amount: true,
        status: true,
        customer: { select: { name: true } },
      },
      orderBy: { issueDate: 'desc' }
    });

    const csv = convertToCSV(invoices);
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="invoices.csv"');
    res.send(csv);

    logger.info('Invoice CSV download completed', {
      ...logContext,
      invoiceCount: invoices.length,
      responseBytes: Buffer.byteLength(csv, 'utf8'),
      durationMs: Date.now() - startedAt,
    });
  } catch (error) {
    logger.error('Invoice CSV download failed', {
      ...logContext,
      durationMs: Date.now() - startedAt,
      error: error.message,
      stack: error.stack,
    });
    res.status(500).json({ error: 'Failed to export invoices' });
  }
};

const convertToCSV = (invoices) => {
  const headers = ['Invoice Number', 'Customer', 'Calibration Date', 'Issue Date', 'Amount', 'Status'];
  const rows = invoices.map(inv => [
    inv.invoiceNumber,
    inv.customer.name,
    inv.calibrationDate,
    inv.issueDate,
    inv.amount || '',
    inv.status
  ]);

  const csv = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n');

  return csv;
};
