
import { Router } from "express";

import { hiveVisitController } from "./hive-visit.controller.js";

import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";

import { createHiveVisitSchema } from "./dto/create-hive-visit.dto.js";
import { updateHiveVisitSchema } from "./dto/update-hive-visit.dto.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Hive Visits
 *   description: Hive inspection and visit management
 */

/**
 * @swagger
 * /api/hives/{hiveId}/visits:
 *   post:
 *     summary: Create a hive visit
 *     description: Register a periodic inspection for a specific hive.
 *     tags: [Hive Visits]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: hiveId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the hive
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - visitDate
 *             properties:
 *               visitDate:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-12-06T00:00:00.000Z"
 *               visitedAt:
 *                 type: string
 *                 format: date-time
 *                 nullable: true
 *                 example: "2026-12-06T09:30:00.000Z"
 *               hasQueen:
 *                 type: boolean
 *                 example: true
 *               hasNectar:
 *                 type: boolean
 *                 example: true
 *               hasPollen:
 *                 type: boolean
 *                 example: true
 *               hasFeed:
 *                 type: boolean
 *                 example: false
 *               hasEggs:
 *                 type: boolean
 *                 example: true
 *               hasLarvae:
 *                 type: boolean
 *                 example: true
 *               hasPupae:
 *                 type: boolean
 *                 example: true
 *               populationStatus:
 *                 type: string
 *                 enum:
 *                   - WEAK
 *                   - MEDIUM
 *                   - STRONG
 *                   - VERY_STRONG
 *                 example: STRONG
 *               hasDisease:
 *                 type: boolean
 *                 example: false
 *               notes:
 *                 type: string
 *                 maxLength: 1000
 *                 example: "The hive is in good condition."
 *           example:
 *             visitDate: "2026-12-06T00:00:00.000Z"
 *             visitedAt: "2026-12-06T09:30:00.000Z"
 *             hasQueen: true
 *             hasNectar: true
 *             hasPollen: true
 *             hasFeed: false
 *             hasEggs: true
 *             hasLarvae: true
 *             hasPupae: true
 *             populationStatus: STRONG
 *             hasDisease: false
 *             notes: "The hive is in good condition."
 *     responses:
 *       201:
 *         description: Hive visit created successfully
 *       400:
 *         description: Invalid request data
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive not found
 */

/**
 * @swagger
 * /api/hives/{hiveId}/visits:
 *   get:
 *     summary: Get all visits of a hive
 *     tags: [Hive Visits]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: hiveId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the hive
 *     responses:
 *       200:
 *         description: Hive visits retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive not found
 */

/**
 * @swagger
 * /api/hive-visits/{id}:
 *   get:
 *     summary: Get a single hive visit
 *     tags: [Hive Visits]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the hive visit
 *     responses:
 *       200:
 *         description: Hive visit retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive visit not found
 */

/**
 * @swagger
 * /api/hive-visits/{id}:
 *   patch:
 *     summary: Update a hive visit
 *     description: Update one or more fields of an existing hive visit. At least one field must be provided.
 *     tags: [Hive Visits]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the hive visit
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             minProperties: 1
 *             properties:
 *               visitDate:
 *                 type: string
 *                 format: date-time
 *               visitedAt:
 *                 type: string
 *                 format: date-time
 *               hasQueen:
 *                 type: boolean
 *               hasNectar:
 *                 type: boolean
 *               hasPollen:
 *                 type: boolean
 *               hasFeed:
 *                 type: boolean
 *               hasEggs:
 *                 type: boolean
 *               hasLarvae:
 *                 type: boolean
 *               hasPupae:
 *                 type: boolean
 *               populationStatus:
 *                 type: string
 *                 enum:
 *                   - WEAK
 *                   - MEDIUM
 *                   - STRONG
 *                   - VERY_STRONG
 *               hasDisease:
 *                 type: boolean
 *               notes:
 *                 type: string
 *                 maxLength: 1000
 *           example:
 *             populationStatus: VERY_STRONG
 *             hasNectar: true
 *             hasDisease: false
 *             notes: "Updated inspection information."
 *     responses:
 *       200:
 *         description: Hive visit updated successfully
 *       400:
 *         description: Invalid request data or empty update body
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive visit not found
 */

/**
 * @swagger
 * /api/hive-visits/{id}:
 *   delete:
 *     summary: Delete a hive visit
 *     tags: [Hive Visits]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the hive visit
 *     responses:
 *       200:
 *         description: Hive visit deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive visit not found
 */

router.post(
  "/hives/:hiveId/visits",
  authMiddleware,
  validate(createHiveVisitSchema),
  hiveVisitController.createHiveVisit
);

router.get(
  "/hives/:hiveId/visits",
  authMiddleware,
  hiveVisitController.getMyHiveVisits
);

router.get(
  "/hive-visits/:id",
  authMiddleware,
  hiveVisitController.getHiveVisit
);

router.patch(
  "/hive-visits/:id",
  authMiddleware,
  validate(updateHiveVisitSchema),
  hiveVisitController.updateHiveVisit
);

router.delete(
  "/hive-visits/:id",
  authMiddleware,
  hiveVisitController.deleteHiveVisit
);

export default router;
