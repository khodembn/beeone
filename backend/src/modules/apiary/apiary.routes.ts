
import { Router } from "express";

import { apiaryController } from "./apiary.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";

import { createApiarySchema } from "./dto/create-apiary.dto.js";
import { updateApiarySchema } from "./dto/update-apiary.dto.js";

const router = Router();

// =====================================================
// APIARY
// =====================================================

/**
 * @swagger
 * tags:
 *   name: Apiaries
 *   description: Apiary management
 */

/**
 * @swagger
 * /api/apiaries:
 *   post:
 *     summary: Create a new apiary
 *     tags: [Apiaries]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - location
 *               - latitude
 *               - longitude
 *             properties:
 *               name:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 100
 *                 example: "My First Apiary"
 *               location:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 255
 *                 example: "Isfahan, Iran"
 *               latitude:
 *                 type: number
 *                 minimum: 25
 *                 maximum: 40
 *                 example: 32.6546
 *               longitude:
 *                 type: number
 *                 minimum: 44
 *                 maximum: 64
 *                 example: 51.6680
 *               description:
 *                 type: string
 *                 maxLength: 1000
 *                 example: "Main apiary"
 *     responses:
 *       201:
 *         description: Apiary created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 */
router.post(
  "/",
  authMiddleware,
  validate(createApiarySchema),
  apiaryController.createApiary
);

/**
 * @swagger
 * /api/apiaries:
 *   get:
 *     summary: Get all apiaries belonging to the authenticated user
 *     tags: [Apiaries]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Apiaries retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get(
  "/",
  authMiddleware,
  apiaryController.getMyApiaries
);

/**
 * @swagger
 * /api/apiaries/{id}:
 *   get:
 *     summary: Get one apiary by ID
 *     tags: [Apiaries]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Apiary ID
 *     responses:
 *       200:
 *         description: Apiary retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Apiary not found
 */
router.get(
  "/:id",
  authMiddleware,
  apiaryController.getApiary
);

/**
 * @swagger
 * /api/apiaries/{id}:
 *   patch:
 *     summary: Update an apiary
 *     tags: [Apiaries]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Apiary ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 100
 *                 example: "Updated Apiary"
 *               location:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 255
 *                 example: "Shiraz, Iran"
 *               latitude:
 *                 type: number
 *                 minimum: 25
 *                 maximum: 40
 *                 example: 29.5918
 *               longitude:
 *                 type: number
 *                 minimum: 44
 *                 maximum: 64
 *                 example: 52.5837
 *               description:
 *                 type: string
 *                 maxLength: 1000
 *                 example: "Updated description"
 *             description: At least one field must be provided. Latitude and longitude must be provided together.
 *     responses:
 *       200:
 *         description: Apiary updated successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Apiary not found
 */
router.patch(
  "/:id",
  authMiddleware,
  validate(updateApiarySchema),
  apiaryController.updateApiary
);

/**
 * @swagger
 * /api/apiaries/{id}:
 *   delete:
 *     summary: Delete an apiary
 *     tags: [Apiaries]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Apiary ID
 *     responses:
 *       200:
 *         description: Apiary deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Apiary not found
 */
router.delete(
  "/:id",
  authMiddleware,
  apiaryController.deleteApiary
);

export default router;
