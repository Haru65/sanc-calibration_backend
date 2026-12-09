import express from 'express';
import { authenticate } from '../middleware/auth.js';
import {
  getAllReports,
  getReportById,
  renderReportPdf,
  renderReportArchive,
  calculateReportReadings,
  createReport,
  updateReport,
  deleteReport
} from '../controllers/reportController.js';
import {
  cancelExport,
  createExport,
  downloadExport,
  getExportStatus,
  listExports,
  retryExport,
} from '../controllers/exportController.js';

const router = express.Router();
const asyncRoute = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

/**
 * @swagger
 * /reports:
 *   get:
 *     security:
 *       - bearerAuth: []
 *     summary: Get all reports
 *     parameters:
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [calibration, test]
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of reports
 */
router.get('/', authenticate, getAllReports);

// Authentication and the route-specific JSON limit are applied in server.js
// before the general 10 MB JSON parser.
router.post('/render-pdf', renderReportPdf);
router.post('/render-archive', renderReportArchive);
router.post('/exports', authenticate, asyncRoute(createExport));
router.get('/exports', authenticate, asyncRoute(listExports));
router.get('/exports/:jobId/status', authenticate, asyncRoute(getExportStatus));
router.get('/exports/:jobId/download', authenticate, asyncRoute(downloadExport));
router.post('/exports/:jobId/retry', authenticate, asyncRoute(retryExport));
router.post('/exports/:jobId/cancel', authenticate, asyncRoute(cancelExport));
router.post('/calculate-readings', authenticate, calculateReportReadings);

/**
 * @swagger
 * /reports/{id}:
 *   get:
 *     security:
 *       - bearerAuth: []
 *     summary: Get a report by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Report details
 */
router.get('/:id', authenticate, getReportById);

/**
 * @swagger
 * /reports:
 *   post:
 *     security:
 *       - bearerAuth: []
 *     summary: Create a new report
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               type:
 *                 type: string
 *               certificateNo:
 *                 type: string
 *               customerId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Report created
 */
router.post('/', authenticate, createReport);

/**
 * @swagger
 * /reports/{id}:
 *   put:
 *     security:
 *       - bearerAuth: []
 *     summary: Update a report
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Report updated
 */
router.put('/:id', authenticate, updateReport);

/**
 * @swagger
 * /reports/{id}:
 *   delete:
 *     security:
 *       - bearerAuth: []
 *     summary: Delete a report
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Report deleted
 */
router.delete('/:id', authenticate, deleteReport);

export default router;
