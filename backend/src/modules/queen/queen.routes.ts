
import { Router } from "express";

import { queenController } from "./queen.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";

import { createQueenSchema } from "./dto/create-queen.dto.js";
import { updateQueenSchema } from "./dto/update-queen.dto.js";

const router = Router();

// =====================================================
// QUEEN
// =====================================================

/**
 * @swagger
 * tags:
 *   name: Queens
 *   description: Queen bee management
 */

/**
 * @swagger
 * /api/hives/{hiveId}/queens:
 *   post:
 *     summary: Add a queen to a hive
 *     tags: [Queens]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: hiveId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Parent hive ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - breed
 *             properties:
 *               breed:
 *                 type: string
 *                 enum:
 *                   - CARNIOLAN
 *                   - ITALIAN
 *                   - CAUCASIAN
 *                   - BUCKFAST
 *                   - IRANIAN_NATIVE
 *                   - OTHER
 *                 example: IRANIAN_NATIVE
 *               customBreed:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 100
 *                 description: Required only when breed is OTHER
 *                 example: "Local hybrid queen"
 *               birthDate:
 *                 type: string
 *                 format: date-time
 *                 example: "2025-03-10T00:00:00.000Z"
 *               introducedAt:
 *                 type: string
 *                 format: date-time
 *                 example: "2025-04-01T00:00:00.000Z"
 *               endedAt:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-03-01T00:00:00.000Z"
 *               status:
 *                 type: string
 *                 enum:
 *                   - ACTIVE
 *                   - REPLACED
 *                   - LOST
 *                   - DEAD
 *                 example: ACTIVE
 *               notes:
 *                 type: string
 *                 maxLength: 1000
 *                 example: "Strong queen with good egg-laying performance"
 *     responses:
 *       201:
 *         description: Queen created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive not found
 */
router.post(
  "/hives/:hiveId/queens",
  authMiddleware,
  validate(createQueenSchema),
  queenController.createQueen
);

/**
 * @swagger
 * /api/hives/{hiveId}/queens:
 *   get:
 *     summary: Get all queens of a hive
 *     tags: [Queens]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: hiveId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Parent hive ID
 *     responses:
 *       200:
 *         description: Queens retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive not found
 */
router.get(
  "/hives/:hiveId/queens",
  authMiddleware,
  queenController.getMyQueens
);

/**
 * @swagger
 * /api/queens/{id}:
 *   get:
 *     summary: Get a queen by ID
 *     tags: [Queens]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Queen ID
 *     responses:
 *       200:
 *         description: Queen retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Queen not found
 */
router.get(
  "/queens/:id",
  authMiddleware,
  queenController.getQueen
);

/**
 * @swagger
 * /api/queens/{id}:
 *   patch:
 *     summary: Update queen information
 *     tags: [Queens]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Queen ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               breed:
 *                 type: string
 *                 enum:
 *                   - CARNIOLAN
 *                   - ITALIAN
 *                   - CAUCASIAN
 *                   - BUCKFAST
 *                   - IRANIAN_NATIVE
 *                   - OTHER
 *                 example: ITALIAN
 *               customBreed:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 100
 *                 example: "Local hybrid queen"
 *               birthDate:
 *                 type: string
 *                 format: date-time
 *                 example: "2025-03-10T00:00:00.000Z"
 *               introducedAt:
 *                 type: string
 *                 format: date-time
 *                 example: "2025-04-01T00:00:00.000Z"
 *               endedAt:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-03-01T00:00:00.000Z"
 *               status:
 *                 type: string
 *                 enum:
 *                   - ACTIVE
 *                   - REPLACED
 *                   - LOST
 *                   - DEAD
 *                 example: ACTIVE
 *               notes:
 *                 type: string
 *                 maxLength: 1000
 *                 example: "Updated queen information"
 *             minProperties: 1
 *     responses:
 *       200:
 *         description: Queen updated successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Queen not found
 */
router.patch(
  "/queens/:id",
  authMiddleware,
  validate(updateQueenSchema),
  queenController.updateQueen
);

/**
 * @swagger
 * /api/queens/{id}:
 *   delete:
 *     summary: Delete a queen
 *     tags: [Queens]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Queen ID
 *     responses:
 *       200:
 *         description: Queen deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Queen not found
 */
router.delete(
  "/queens/:id",
  authMiddleware,
  queenController.deleteQueen
);

export default router;
