
import { Router } from "express";

import { dashboardController } from "./dashboard.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";

const router = Router();

// =====================================================
// DASHBOARD
// =====================================================

router.use(authMiddleware);

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Dashboard management endpoints
 */

// =====================================================
// DASHBOARD SUMMARY
// =====================================================

/**
 * @swagger
 * /api/dashboard/summary:
 *   get:
 *     summary: Get dashboard summary
 *     description: Retrieve general statistics about apiaries, hives, diseases, treatments, visits, and honey harvest.
 *     tags: [Dashboard]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard summary retrieved successfully
 *       401:
 *         description: Unauthorized - Authentication token is missing or invalid
 */
router.get(
  "/summary",
  dashboardController.getDashboardSummary
);

// =====================================================
// DASHBOARD ACTIVITIES
// =====================================================

/**
 * @swagger
 * /api/dashboard/activities:
 *   get:
 *     summary: Get recent dashboard activities
 *     description: Retrieve recent visits, diseases, treatments, and feedings.
 *     tags: [Dashboard]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard activities retrieved successfully
 *       401:
 *         description: Unauthorized - Authentication token is missing or invalid
 */
router.get(
  "/activities",
  dashboardController.getDashboardActivities
);

// =====================================================
// DASHBOARD ALERTS
// =====================================================

/**
 * @swagger
 * /api/dashboard/alerts:
 *   get:
 *     summary: Get dashboard alerts
 *     description: Retrieve active disease and ongoing treatment alerts.
 *     tags: [Dashboard]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard alerts retrieved successfully
 *       401:
 *         description: Unauthorized - Authentication token is missing or invalid
 */
router.get(
  "/alerts",
  dashboardController.getDashboardAlerts
);

// =====================================================
// DASHBOARD CHARTS
// =====================================================

/**
 * @swagger
 * /api/dashboard/charts:
 *   get:
 *     summary: Get dashboard charts
 *     description: Retrieve monthly visit statistics, honey harvest statistics, and disease distribution.
 *     tags: [Dashboard]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard charts retrieved successfully
 *       401:
 *         description: Unauthorized - Authentication token is missing or invalid
 */
router.get(
  "/charts",
  dashboardController.getDashboardCharts
);

export default router;
