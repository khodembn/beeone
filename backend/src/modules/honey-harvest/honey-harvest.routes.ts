
import { Router } from "express";

import { honeyHarvestController } from "./honey-harvest.controller.js";

import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";

import { createHoneyHarvestSchema } from "./dto/create-honey-harvest.dto.js";
import { updateHoneyHarvestSchema } from "./dto/update-honey-harvest.dto.js";

const router = Router();

// =====================================================
// SWAGGER TAG
// =====================================================

/**
 * @swagger
 * tags:
 *   name: HoneyHarvests
 *   description: Hive honey harvest management
 */

// =====================================================
// HIVE HONEY HARVESTS
// =====================================================

/**
 * @swagger
 * /api/hives/{hiveId}/harvests:
 *   post:
 *     summary: Create a honey harvest for a hive
 *     description: Register a honey harvest record for a specific hive.
 *     tags: [HoneyHarvests]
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
 *               - amount
 *               - unit
 *               - harvestDate
 *             properties:
 *               amount:
 *                 type: number
 *                 exclusiveMinimum: 0
 *                 example: 15.5
 *               unit:
 *                 type: string
 *                 enum:
 *                   - KILOGRAM
 *                   - GRAM
 *                 example: KILOGRAM
 *               harvestDate:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-12-06T00:00:00.000Z"
 *               notes:
 *                 type: string
 *                 maxLength: 1000
 *                 example: Harvested during the autumn season.
 *           example:
 *             amount: 15.5
 *             unit: KILOGRAM
 *             harvestDate: "2026-12-06T00:00:00.000Z"
 *             notes: Harvested during the autumn season.
 *     responses:
 *       201:
 *         description: Honey harvest created successfully
 *       400:
 *         description: Invalid request data
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive not found
 */

/**
 * @swagger
 * /api/hives/{hiveId}/harvests:
 *   get:
 *     summary: Get all honey harvests of a hive
 *     description: Retrieve all honey harvest records associated with a specific hive.
 *     tags: [HoneyHarvests]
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
 *         description: Hive honey harvests retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive not found
 */

// =====================================================
// SINGLE HONEY HARVEST
// =====================================================

/**
 * @swagger
 * /api/honey-harvests/{id}:
 *   get:
 *     summary: Get a single honey harvest
 *     tags: [HoneyHarvests]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the honey harvest
 *     responses:
 *       200:
 *         description: Honey harvest retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Honey harvest not found
 */

/**
 * @swagger
 * /api/honey-harvests/{id}:
 *   patch:
 *     summary: Update a honey harvest
 *     description: Update one or more honey harvest fields. At least one field must be provided.
 *     tags: [HoneyHarvests]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the honey harvest
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             minProperties: 1
 *             additionalProperties: false
 *             properties:
 *               amount:
 *                 type: number
 *                 exclusiveMinimum: 0
 *                 example: 20
 *               unit:
 *                 type: string
 *                 enum:
 *                   - KILOGRAM
 *                   - GRAM
 *               harvestDate:
 *                 type: string
 *                 format: date-time
 *               notes:
 *                 type: string
 *                 maxLength: 1000
 *           example:
 *             amount: 20
 *             unit: KILOGRAM
 *             notes: Updated harvest quantity.
 *     responses:
 *       200:
 *         description: Honey harvest updated successfully
 *       400:
 *         description: Invalid request data, empty update body, or unknown fields
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Honey harvest not found
 */

/**
 * @swagger
 * /api/honey-harvests/{id}:
 *   delete:
 *     summary: Delete a honey harvest
 *     tags: [HoneyHarvests]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the honey harvest
 *     responses:
 *       200:
 *         description: Honey harvest deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Honey harvest not found
 */

// =====================================================
// ROUTES
// =====================================================

// HIVE HONEY HARVESTS

router.post(
  "/hives/:hiveId/harvests",
  authMiddleware,
  validate(createHoneyHarvestSchema),
  honeyHarvestController.createHoneyHarvest
);

router.get(
  "/hives/:hiveId/harvests",
  authMiddleware,
  honeyHarvestController.getHoneyHarvestsByHiveId
);

// SINGLE HONEY HARVEST

router.get(
  "/honey-harvests/:id",
  authMiddleware,
  honeyHarvestController.getHoneyHarvest
);

router.patch(
  "/honey-harvests/:id",
  authMiddleware,
  validate(updateHoneyHarvestSchema),
  honeyHarvestController.updateHoneyHarvest
);

router.delete(
  "/honey-harvests/:id",
  authMiddleware,
  honeyHarvestController.deleteHoneyHarvest
);

export default router;
