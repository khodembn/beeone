
import { Router } from "express";

import { hiveFrameController } from "./hive-frame.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";

import { createHiveFrameSchema } from "./dto/create-hive-frame.dto.js";
import { updateHiveFrameSchema } from "./dto/update-hive-frame.dto.js";

const router = Router();

// =====================================================
// HIVE FRAMES
// =====================================================

/**
 * @swagger
 * tags:
 *   name: Hive Frames
 *   description: Hive frame management
 */

/**
 * @swagger
 * /api/hives/{hiveId}/frames:
 *   post:
 *     summary: Create frames for a hive
 *     tags: [Hive Frames]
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
 *               - frameType
 *               - count
 *             properties:
 *               frameType:
 *                 type: string
 *                 enum:
 *                   - BROOD
 *                   - HONEY
 *                   - POLLEN
 *                   - EMPTY
 *                   - DRAWN_COMB
 *                   - FOUNDATION
 *                   - OTHER
 *                 example: BROOD
 *               customFrame:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 100
 *                 description: Required only when frameType is OTHER
 *                 example: "Special wooden frame"
 *               count:
 *                 type: integer
 *                 minimum: 1
 *                 example: 5
 *     responses:
 *       201:
 *         description: Hive frames created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive not found
 */
router.post(
  "/hives/:hiveId/frames",
  authMiddleware,
  validate(createHiveFrameSchema),
  hiveFrameController.createHiveFrame
);

/**
 * @swagger
 * /api/hives/{hiveId}/frames:
 *   get:
 *     summary: Get all frames of a hive
 *     tags: [Hive Frames]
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
 *         description: Hive frames retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive not found
 */
router.get(
  "/hives/:hiveId/frames",
  authMiddleware,
  hiveFrameController.getMyHiveFrames
);

/**
 * @swagger
 * /api/hive-frames/{id}:
 *   get:
 *     summary: Get a hive frame by ID
 *     tags: [Hive Frames]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Hive frame ID
 *     responses:
 *       200:
 *         description: Hive frame retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive frame not found
 */
router.get(
  "/hive-frames/:id",
  authMiddleware,
  hiveFrameController.getHiveFrame
);

/**
 * @swagger
 * /api/hive-frames/{id}:
 *   patch:
 *     summary: Update a hive frame
 *     tags: [Hive Frames]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Hive frame ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               frameType:
 *                 type: string
 *                 enum:
 *                   - BROOD
 *                   - HONEY
 *                   - POLLEN
 *                   - EMPTY
 *                   - DRAWN_COMB
 *                   - FOUNDATION
 *                   - OTHER
 *                 example: OTHER
 *               customFrame:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 100
 *                 description: Required when changing frameType to OTHER. Only allowed with OTHER.
 *                 example: "Special wooden frame"
 *               count:
 *                 type: integer
 *                 minimum: 1
 *                 example: 3
 *     responses:
 *       200:
 *         description: Hive frame updated successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive frame not found
 */
router.patch(
  "/hive-frames/:id",
  authMiddleware,
  validate(updateHiveFrameSchema),
  hiveFrameController.updateHiveFrame
);

/**
 * @swagger
 * /api/hive-frames/{id}:
 *   delete:
 *     summary: Delete a hive frame
 *     tags: [Hive Frames]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Hive frame ID
 *     responses:
 *       200:
 *         description: Hive frame deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive frame not found
 */
router.delete(
  "/hive-frames/:id",
  authMiddleware,
  hiveFrameController.deleteHiveFrame
);

export default router;
