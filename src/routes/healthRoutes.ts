import { Router } from 'express';

const router = Router();

/**
 * @openapi
 * /health:
 *   get:
 *     summary: Health Check
 *     description: Returns the status of the API to monitor its availability.
 *     tags: [Monitoring]
 *     responses:
 *       200:
 *         description: API is online and functioning correctly.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "OK"
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                   example: "2026-03-19T15:00:00Z"
 */
router.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

/**
 * @openapi
 * /status:
 *   get:
 *     summary: Status Check (Alias for /health)
 *     tags: [Monitoring]
 *     responses:
 *       200:
 *         description: API is online.
 */
router.get('/status', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'API is running' });
});

export default router;
