
import { Router } from "express";

import { feedingController } from "./feeding-controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";

import { createFeedingSchema } from "./dto/create-feeding.dto.js";
import { updateFeedingSchema } from "./dto/update-feeding.dto.js";

const router = Router();

// =====================================================
// SWAGGER TAG
// =====================================================

/**
 * @swagger
 * tags:
 *   name: Feedings
 *   description: Hive feeding management
 */

// =====================================================
// HIVE FEEDINGS
// =====================================================

/**
 * @swagger
 * /api/hives/{hiveId}/feedings:
 *   post:
 *     summary: Create a feeding for a hive
 *     description: Register feeding directly for a hive, independently of a hive visit.
 *     tags: [Feedings]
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
 *               - feedType
 *               - amount
 *               - unit
 *             properties:
 *               feedType:
 *                 type: string
 *                 enum:
 *                   - SUGAR_SYRUP
 *                   - HONEY
 *                   - SWEET_DOUGH
 *                   - PROTEIN_PATTY
 *                   - POLLEN
 *                   - WATER
 *                   - SUPPLEMENT
 *                   - OTHER
 *                 example: SUGAR_SYRUP
 *               customFeedType:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 100
 *                 description: Required only when feedType is OTHER
 *                 example: Herbal supplement
 *               amount:
 *                 type: number
 *                 exclusiveMinimum: 0
 *                 maximum: 99999999.99
 *                 multipleOf: 0.01
 *                 example: 2.5
 *               unit:
 *                 type: string
 *                 enum:
 *                   - LITER
 *                   - MILLILITER
 *                   - KILOGRAM
 *                   - GRAM
 *                 example: LITER
 *               notes:
 *                 type: string
 *                 maxLength: 1000
 *                 example: Feeding before winter
 *           example:
 *             feedType: SUGAR_SYRUP
 *             amount: 2.5
 *             unit: LITER
 *             notes: Feeding before winter
 *     responses:
 *       201:
 *         description: Feeding created successfully
 *       400:
 *         description: Invalid request data
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive not found
 */

/**
 * @swagger
 * /api/hives/{hiveId}/feedings:
 *   get:
 *     summary: Get all feedings of a hive
 *     description: Retrieve all feeding records registered directly for a specific hive.
 *     tags: [Feedings]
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
 *         description: Hive feedings retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive not found
 */

// =====================================================
// HIVE VISIT FEEDINGS
// =====================================================

/**
 * @swagger
 * /api/hive-visits/{hiveVisitId}/feedings:
 *   post:
 *     summary: Create a feeding through a hive visit
 *     description: Register a feeding associated with a specific periodic hive inspection.
 *     tags: [Feedings]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: hiveVisitId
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
 *             required:
 *               - feedType
 *               - amount
 *               - unit
 *             properties:
 *               feedType:
 *                 type: string
 *                 enum:
 *                   - SUGAR_SYRUP
 *                   - HONEY
 *                   - SWEET_DOUGH
 *                   - PROTEIN_PATTY
 *                   - POLLEN
 *                   - WATER
 *                   - SUPPLEMENT
 *                   - OTHER
 *                 example: PROTEIN_PATTY
 *               customFeedType:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 100
 *                 description: Required only when feedType is OTHER
 *               amount:
 *                 type: number
 *                 exclusiveMinimum: 0
 *                 maximum: 99999999.99
 *                 multipleOf: 0.01
 *                 example: 500
 *               unit:
 *                 type: string
 *                 enum:
 *                   - LITER
 *                   - MILLILITER
 *                   - KILOGRAM
 *                   - GRAM
 *                 example: GRAM
 *               notes:
 *                 type: string
 *                 maxLength: 1000
 *                 example: Protein feeding during inspection
 *           example:
 *             feedType: PROTEIN_PATTY
 *             amount: 500
 *             unit: GRAM
 *             notes: Protein feeding during inspection
 *     responses:
 *       201:
 *         description: Feeding created for hive visit successfully
 *       400:
 *         description: Invalid request data
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive visit not found
 */

/**
 * @swagger
 * /api/hive-visits/{hiveVisitId}/feedings:
 *   get:
 *     summary: Get all feedings of a hive visit
 *     description: Retrieve all feeding records associated with a specific hive inspection.
 *     tags: [Feedings]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: hiveVisitId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the hive visit
 *     responses:
 *       200:
 *         description: Hive visit feedings retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive visit not found
 */

// =====================================================
// SINGLE FEEDING
// =====================================================

/**
 * @swagger
 * /api/feedings/{id}:
 *   get:
 *     summary: Get a single feeding
 *     tags: [Feedings]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the feeding
 *     responses:
 *       200:
 *         description: Feeding retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Feeding not found
 */

/**
 * @swagger
 * /api/feedings/{id}:
 *   patch:
 *     summary: Update a feeding
 *     description: Update one or more feeding fields. At least one field must be provided.
 *     tags: [Feedings]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the feeding
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             minProperties: 1
 *             properties:
 *               feedType:
 *                 type: string
 *                 enum:
 *                   - SUGAR_SYRUP
 *                   - HONEY
 *                   - SWEET_DOUGH
 *                   - PROTEIN_PATTY
 *                   - POLLEN
 *                   - WATER
 *                   - SUPPLEMENT
 *                   - OTHER
 *               customFeedType:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 100
 *               amount:
 *                 type: number
 *                 exclusiveMinimum: 0
 *                 maximum: 99999999.99
 *                 multipleOf: 0.01
 *               unit:
 *                 type: string
 *                 enum:
 *                   - LITER
 *                   - MILLILITER
 *                   - KILOGRAM
 *                   - GRAM
 *               notes:
 *                 type: string
 *                 maxLength: 1000
 *           example:
 *             amount: 3
 *             unit: LITER
 *             notes: Increased feeding amount
 *     responses:
 *       200:
 *         description: Feeding updated successfully
 *       400:
 *         description: Invalid request data or empty update body
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Feeding not found
 */

/**
 * @swagger
 * /api/feedings/{id}:
 *   delete:
 *     summary: Delete a feeding
 *     tags: [Feedings]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the feeding
 *     responses:
 *       200:
 *         description: Feeding deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Feeding not found
 */

// =====================================================
// ROUTES
// =====================================================

// HIVE FEEDINGS

router.post(
  "/hives/:hiveId/feedings",
  authMiddleware,
  validate(createFeedingSchema),
  feedingController.createFeedingForHive
);

router.get(
  "/hives/:hiveId/feedings",
  authMiddleware,
  feedingController.getMyFeedingsByHiveId
);

// HIVE VISIT FEEDINGS

router.post(
  "/hive-visits/:hiveVisitId/feedings",
  authMiddleware,
  validate(createFeedingSchema),
  feedingController.createFeedingForVisit
);

router.get(
  "/hive-visits/:hiveVisitId/feedings",
  authMiddleware,
  feedingController.getMyFeedingsByHiveVisitId
);

// SINGLE FEEDING

router.get(
  "/feedings/:id",
  authMiddleware,
  feedingController.getFeeding
);

router.patch(
  "/feedings/:id",
  authMiddleware,
  validate(updateFeedingSchema),
  feedingController.updateFeeding
);

router.delete(
  "/feedings/:id",
  authMiddleware,
  feedingController.deleteFeeding
);

export default router;
