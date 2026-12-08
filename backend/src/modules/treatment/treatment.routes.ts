
import { Router } from "express";

import { treatmentController } from "./treatment.controller.js";

import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";

import { createTreatmentSchema } from "./dto/create-treatment.dto.js";
import { updateTreatmentSchema } from "./dto/update-treatment.dto.js";

const router = Router();

// =====================================================
// SWAGGER TAG
// =====================================================

/**
 * @swagger
 * tags:
 *   name: Treatments
 *   description: Disease treatment and medication management
 */

// =====================================================
// DISEASE TREATMENTS
// =====================================================

/**
 * @swagger
 * /api/diseases/{diseaseId}/treatments:
 *   post:
 *     summary: Create a treatment for a disease
 *     description: Register a medication or treatment associated with a specific hive disease.
 *     tags: [Treatments]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: diseaseId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the disease
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - medicineName
 *               - dosage
 *               - dosageUnit
 *               - startDate
 *             properties:
 *               medicineName:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 150
 *                 example: Varroa treatment solution
 *               dosage:
 *                 type: number
 *                 exclusiveMinimum: 0
 *                 example: 10
 *               dosageUnit:
 *                 type: string
 *                 enum:
 *                   - MILLILITER
 *                   - LITER
 *                   - GRAM
 *                   - KILOGRAM
 *                   - TABLET
 *                   - CAPSULE
 *                   - DROP
 *                   - SPOON
 *                   - OTHER
 *                 example: MILLILITER
 *               startDate:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-12-06T00:00:00.000Z"
 *               endDate:
 *                 type: string
 *                 format: date-time
 *                 nullable: true
 *                 example: "2026-12-13T00:00:00.000Z"
 *               status:
 *                 type: string
 *                 enum:
 *                   - IN_PROGRESS
 *                   - COMPLETED
 *                   - STOPPED
 *                 default: IN_PROGRESS
 *                 example: IN_PROGRESS
 *               notes:
 *                 type: string
 *                 maxLength: 1000
 *                 example: Apply treatment according to the recommended schedule.
 *           example:
 *             medicineName: Varroa treatment solution
 *             dosage: 10
 *             dosageUnit: MILLILITER
 *             startDate: "2026-12-06T00:00:00.000Z"
 *             endDate: "2026-12-13T00:00:00.000Z"
 *             status: IN_PROGRESS
 *             notes: Apply treatment according to the recommended schedule.
 *     responses:
 *       201:
 *         description: Treatment created successfully
 *       400:
 *         description: Invalid request data or invalid date range
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Disease not found
 */

/**
 * @swagger
 * /api/diseases/{diseaseId}/treatments:
 *   get:
 *     summary: Get all treatments of a disease
 *     description: Retrieve all treatment records associated with a specific disease.
 *     tags: [Treatments]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: diseaseId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the disease
 *     responses:
 *       200:
 *         description: Disease treatments retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Disease not found
 */

// =====================================================
// SINGLE TREATMENT
// =====================================================

/**
 * @swagger
 * /api/treatments/{id}:
 *   get:
 *     summary: Get a single treatment
 *     tags: [Treatments]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the treatment
 *     responses:
 *       200:
 *         description: Treatment retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Treatment not found
 */

/**
 * @swagger
 * /api/treatments/{id}:
 *   patch:
 *     summary: Update a treatment
 *     description: Update one or more treatment fields. At least one field must be provided.
 *     tags: [Treatments]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the treatment
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             minProperties: 1
 *             additionalProperties: false
 *             properties:
 *               medicineName:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 150
 *               dosage:
 *                 type: number
 *                 exclusiveMinimum: 0
 *               dosageUnit:
 *                 type: string
 *                 enum:
 *                   - MILLILITER
 *                   - LITER
 *                   - GRAM
 *                   - KILOGRAM
 *                   - TABLET
 *                   - CAPSULE
 *                   - DROP
 *                   - SPOON
 *                   - OTHER
 *               startDate:
 *                 type: string
 *                 format: date-time
 *               endDate:
 *                 type: string
 *                 format: date-time
 *                 nullable: true
 *               status:
 *                 type: string
 *                 enum:
 *                   - IN_PROGRESS
 *                   - COMPLETED
 *                   - STOPPED
 *               notes:
 *                 type: string
 *                 maxLength: 1000
 *           example:
 *             status: COMPLETED
 *             endDate: "2026-12-13T00:00:00.000Z"
 *             notes: Treatment completed successfully.
 *     responses:
 *       200:
 *         description: Treatment updated successfully
 *       400:
 *         description: Invalid request data, empty update body, unknown fields, or invalid date range
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Treatment not found
 */

/**
 * @swagger
 * /api/treatments/{id}:
 *   delete:
 *     summary: Delete a treatment
 *     tags: [Treatments]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the treatment
 *     responses:
 *       200:
 *         description: Treatment deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Treatment not found
 */

// =====================================================
// ROUTES
// =====================================================

// DISEASE TREATMENTS

router.post(
  "/diseases/:diseaseId/treatments",
  authMiddleware,
  validate(createTreatmentSchema),
  treatmentController.createTreatment
);

router.get(
  "/diseases/:diseaseId/treatments",
  authMiddleware,
  treatmentController.getTreatmentsByDiseaseId
);

// SINGLE TREATMENT

router.get(
  "/treatments/:id",
  authMiddleware,
  treatmentController.getTreatment
);

router.patch(
  "/treatments/:id",
  authMiddleware,
  validate(updateTreatmentSchema),
  treatmentController.updateTreatment
);

router.delete(
  "/treatments/:id",
  authMiddleware,
  treatmentController.deleteTreatment
);

export default router;
