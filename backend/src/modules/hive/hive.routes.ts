
import { Router } from "express";

import { hiveController } from "./hive.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";

import { createHiveSchema } from "./dto/create-hive.dto.js";
import { updateHiveSchema } from "./dto/update-hive.dto.js";

const router = Router();

// =====================================================
// HIVE
// =====================================================

/**
 * @swagger
 * tags:
 *   name: Hives
 *   description: Hive management and operations
 */

/**
 * @swagger
 * /api/apiaries/{apiaryId}/hives:
 *   post:
 *     summary: Create a new hive in an apiary
 *     tags: [Hives]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: apiaryId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Parent apiary ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - hiveNumber
 *               - hiveType
 *             properties:
 *               hiveNumber:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 50
 *                 example: "HIVE-001"
 *               hiveType:
 *                 type: string
 *                 enum:
 *                   - LANGSTROTH
 *                   - NAJAFABADI
 *                   - DADANT
 *                   - TRADITIONAL
 *                   - FOAM
 *                   - OTHER
 *                 example: LANGSTROTH
 *               hiveStatus:
 *                 type: string
 *                 enum:
 *                   - ACTIVE
 *                   - INACTIVE
 *                   - MOVED
 *                   - MERGED
 *                   - DESTROYED
 *                 example: ACTIVE
 *               installationDate:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-01-15T00:00:00.000Z"
 *               notes:
 *                 type: string
 *                 maxLength: 1000
 *                 example: "Healthy hive with strong colony"
 *     responses:
 *       201:
 *         description: Hive created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Apiary not found
 *       409:
 *         description: Hive number already exists in this apiary
 */
router.post(
  "/apiaries/:apiaryId/hives",
  authMiddleware,
  validate(createHiveSchema),
  hiveController.createHive
);

/**
 * @swagger
 * /api/apiaries/{apiaryId}/hives:
 *   get:
 *     summary: Get all hives belonging to an apiary
 *     tags: [Hives]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: apiaryId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Parent apiary ID
 *     responses:
 *       200:
 *         description: Hives retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Apiary not found
 */
router.get(
  "/apiaries/:apiaryId/hives",
  authMiddleware,
  hiveController.getMyHives
);

/**
 * @swagger
 * /api/hives/{id}:
 *   get:
 *     summary: Get a hive by ID
 *     tags: [Hives]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Hive ID
 *     responses:
 *       200:
 *         description: Hive retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive not found
 */
router.get(
  "/hives/:id",
  authMiddleware,
  hiveController.getHive
);

/**
 * @swagger
 * /api/hives/{id}:
 *   patch:
 *     summary: Update a hive
 *     tags: [Hives]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Hive ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               hiveNumber:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 50
 *                 example: "HIVE-002"
 *               hiveType:
 *                 type: string
 *                 enum:
 *                   - LANGSTROTH
 *                   - NAJAFABADI
 *                   - DADANT
 *                   - TRADITIONAL
 *                   - FOAM
 *                   - OTHER
 *                 example: DADANT
 *               hiveStatus:
 *                 type: string
 *                 enum:
 *                   - ACTIVE
 *                   - INACTIVE
 *                   - MOVED
 *                   - MERGED
 *                   - DESTROYED
 *                 example: ACTIVE
 *               installationDate:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-02-01T00:00:00.000Z"
 *               notes:
 *                 type: string
 *                 maxLength: 1000
 *                 example: "Updated hive information"
 *     responses:
 *       200:
 *         description: Hive updated successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive not found
 *       409:
 *         description: Hive number already exists in this apiary
 */
router.patch(
  "/hives/:id",
  authMiddleware,
  validate(updateHiveSchema),
  hiveController.updateHive
);

/**
 * @swagger
 * /api/hives/{id}:
 *   delete:
 *     summary: Delete a hive
 *     tags: [Hives]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Hive ID
 *     responses:
 *       200:
 *         description: Hive deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive not found
 */
router.delete(
  "/hives/:id",
  authMiddleware,
  hiveController.deleteHive
);

export default router;
