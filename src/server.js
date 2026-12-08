import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import rateLimit from 'express-rate-limit';
import logger from './config/logger.js';
import swaggerSpec from './config/swagger.js';
import { handleErrors } from './middleware/validation.js';
import { authenticate } from './middleware/auth.js';
import { startErpNextAutoSync } from './services/erpnextScheduler.js';
import { closePdfRenderer } from './services/pdfRenderer.js';
import { getPerformanceSnapshot } from './services/performanceMetrics.js';

import authRoutes from './routes/auth.js';
import customerRoutes from './routes/customers.js';
import instrumentRoutes from './routes/instruments.js';
import standardRoutes from './routes/standards.js';
import invoiceRoutes from './routes/invoices.js';
import reportRoutes from './routes/reports.js';
import dashboardRoutes from './routes/dashboard.js';
import erpnextRoutes from './routes/erpnext.js';
import certificateSettingsRoutes from './routes/certificateSettings.js';

const app = express();
const PORT = process.env.PORT || 5000;
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error('Origin not allowed by CORS'));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 200,
};

// Middleware
app.use(cors(corsOptions));

// Handle preflight requests
app.options('*', cors(corsOptions));

// PDF HTML can contain base64 signatures and multi-page certificates. Authenticate
// before accepting its larger body; all other API requests retain the lower limit.
app.use(
  ['/reports/render-pdf', '/reports/render-archive'],
  authenticate,
  express.json({ limit: process.env.PDF_REQUEST_LIMIT || '30mb' })
);
app.use(express.json({ limit: '10mb' }));

// The production Node process is directly behind one reverse proxy (Nginx).
app.set('trust proxy', 1);

const rateLimitWindowMs = Number.parseInt(process.env.RATE_LIMIT_WINDOW_MS || '', 10) || 15 * 60 * 1000;
const rateLimitMax = Number.parseInt(process.env.RATE_LIMIT_MAX || '', 10) || 1000;

// General API protection. Health checks are excluded so monitoring stays available.
const limiter = rateLimit({
  windowMs: rateLimitWindowMs,
  max: rateLimitMax,
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.path === '/health',
});
app.use(limiter);

// Swagger documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use('/auth', authRoutes);
app.use('/customers', customerRoutes);
app.use('/instruments', instrumentRoutes);
app.use('/standards', standardRoutes);
app.use('/invoices', invoiceRoutes);
app.use('/reports', reportRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/erpnext', erpnextRoutes);
app.use('/certificate-settings', certificateSettingsRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', ...(process.env.PERFORMANCE_METRICS_ENABLED === 'true' ? getPerformanceSnapshot() : {}) });
});

// Error handling middleware
app.use(handleErrors);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
const server = app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
  logger.info(`API Docs available at http://localhost:${PORT}/api-docs`);
  startErpNextAutoSync();
});

let stopping = false;
const shutdown = async (signal) => {
  if (stopping) return;
  stopping = true;
  logger.info('Graceful shutdown started', { signal });
  server.close(() => process.exit(0));
  await closePdfRenderer();
  setTimeout(() => process.exit(1), 15000).unref();
};

process.once('SIGTERM', () => shutdown('SIGTERM'));
process.once('SIGINT', () => shutdown('SIGINT'));
