
import { Router } from "express";

import { diseaseController } from "./disease.controller.js";

import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";

import { createDiseaseSchema } from "./dto/create-disease.dto.js";
import { updateDiseaseSchema } from "./dto/update-disease.dto.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Diseases
 *   description: Hive disease management and diagnosis
 */

/**
 * @swagger
 * /api/hives/{hiveId}/diseases:
 *   post:
 *     summary: Create a disease for a hive
 *     description: Register a disease directly for a hive, independently of a hive visit.
 *     tags: [Diseases]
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
 *               - diseaseType
 *               - severity
 *               - diagnosisDate
 *             properties:
 *               diseaseType:
 *                 type: string
 *                 enum:
 *                   - AMERICAN_FOULBROOD
 *                   - EUROPEAN_FOULBROOD
 *                   - VARROA
 *                   - NOSEMA
 *                   - CHALKBROOD
 *                   - SACBROOD
 *                   - VIRAL_DISEASE
 *                   - TRACHEAL_MITE
 *                   - WAX_MOTH
 *                   - MALNUTRITION
 *                   - POISONING
 *                   - BEE_EATER
 *                   - OTHER
 *                 example: VARROA
 *               customDisease:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 100
 *                 description: Required only when diseaseType is OTHER
 *                 example: Unidentified parasite
 *               severity:
 *                 type: string
 *                 enum:
 *                   - MILD
 *                   - MODERATE
 *                   - SEVERE
 *                   - CRITICAL
 *                 example: MODERATE
 *               symptoms:
 *                 type: string
 *                 maxLength: 2000
 *                 example: "Reduced bee population and visible mites."
 *               notes:
 *                 type: string
 *                 maxLength: 1000
 *                 example: "Disease observed during hive inspection."
 *               diagnosisDate:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-12-06T00:00:00.000Z"
 *               isActive:
 *                 type: boolean
 *                 example: true
 *           example:
 *             diseaseType: VARROA
 *             severity: MODERATE
 *             symptoms: "Reduced bee population and visible mites."
 *             notes: "Disease observed during hive inspection."
 *             diagnosisDate: "2026-12-06T00:00:00.000Z"
 *             isActive: true
 *     responses:
 *       201:
 *         description: Disease created successfully
 *       400:
 *         description: Invalid request data
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive not found
 */

/**
 * @swagger
 * /api/hives/{hiveId}/diseases:
 *   get:
 *     summary: Get all diseases of a hive
 *     description: Retrieve diseases registered directly for a specific hive.
 *     tags: [Diseases]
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
 *         description: Hive diseases retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive not found
 */

/**
 * @swagger
 * /api/hive-visits/{hiveVisitId}/diseases:
 *   post:
 *     summary: Create a disease through a hive visit
 *     description: Register a disease associated with a specific periodic hive inspection.
 *     tags: [Diseases]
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
 *               - diseaseType
 *               - severity
 *               - diagnosisDate
 *             properties:
 *               diseaseType:
 *                 type: string
 *                 enum:
 *                   - AMERICAN_FOULBROOD
 *                   - EUROPEAN_FOULBROOD
 *                   - VARROA
 *                   - NOSEMA
 *                   - CHALKBROOD
 *                   - SACBROOD
 *                   - VIRAL_DISEASE
 *                   - TRACHEAL_MITE
 *                   - WAX_MOTH
 *                   - MALNUTRITION
 *                   - POISONING
 *                   - BEE_EATER
 *                   - OTHER
 *                 example: NOSEMA
 *               customDisease:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 100
 *                 description: Required only when diseaseType is OTHER
 *               severity:
 *                 type: string
 *                 enum:
 *                   - MILD
 *                   - MODERATE
 *                   - SEVERE
 *                   - CRITICAL
 *                 example: SEVERE
 *               symptoms:
 *                 type: string
 *                 maxLength: 2000
 *                 example: "Weak colony and digestive symptoms."
 *               notes:
 *                 type: string
 *                 maxLength: 1000
 *                 example: "Observed during periodic inspection."
 *               diagnosisDate:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-12-06T00:00:00.000Z"
 *               isActive:
 *                 type: boolean
 *                 example: true
 *           example:
 *             diseaseType: NOSEMA
 *             severity: SEVERE
 *             symptoms: "Weak colony and digestive symptoms."
 *             notes: "Observed during periodic inspection."
 *             diagnosisDate: "2026-12-06T00:00:00.000Z"
 *             isActive: true
 *     responses:
 *       201:
 *         description: Disease created for hive visit successfully
 *       400:
 *         description: Invalid request data
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive visit not found
 */

/**
 * @swagger
 * /api/hive-visits/{hiveVisitId}/diseases:
 *   get:
 *     summary: Get all diseases of a hive visit
 *     description: Retrieve diseases associated with a specific hive inspection.
 *     tags: [Diseases]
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
 *         description: Hive visit diseases retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Hive visit not found
 */

/**
 * @swagger
 * /api/diseases/{id}:
 *   get:
 *     summary: Get a single disease
 *     tags: [Diseases]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the disease
 *     responses:
 *       200:
 *         description: Disease retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Disease not found
 */

/**
 * @swagger
 * /api/diseases/{id}:
 *   patch:
 *     summary: Update a disease
 *     description: Update one or more disease fields. At least one field must be provided.
 *     tags: [Diseases]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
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
 *             minProperties: 1
 *             properties:
 *               diseaseType:
 *                 type: string
 *                 enum:
 *                   - AMERICAN_FOULBROOD
 *                   - EUROPEAN_FOULBROOD
 *                   - VARROA
 *                   - NOSEMA
 *                   - CHALKBROOD
 *                   - SACBROOD
 *                   - VIRAL_DISEASE
 *                   - TRACHEAL_MITE
 *                   - WAX_MOTH
 *                   - MALNUTRITION
 *                   - POISONING
 *                   - BEE_EATER
 *                   - OTHER
 *               customDisease:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 100
 *               severity:
 *                 type: string
 *                 enum:
 *                   - MILD
 *                   - MODERATE
 *                   - SEVERE
 *                   - CRITICAL
 *               symptoms:
 *                 type: string
 *                 maxLength: 2000
 *               notes:
 *                 type: string
 *                 maxLength: 1000
 *               diagnosisDate:
 *                 type: string
 *                 format: date-time
 *               isActive:
 *                 type: boolean
 *           example:
 *             severity: SEVERE
 *             symptoms: "Increased number of mites."
 *             isActive: true
 *     responses:
 *       200:
 *         description: Disease updated successfully
 *       400:
 *         description: Invalid request data or empty update body
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Disease not found
 */

/**
 * @swagger
 * /api/diseases/{id}:
 *   delete:
 *     summary: Delete a disease
 *     tags: [Diseases]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the disease
 *     responses:
 *       200:
 *         description: Disease deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Disease not found
 */

// =====================================================
// HIVE DISEASES
// =====================================================

router.post(
  "/hives/:hiveId/diseases",
  authMiddleware,
  validate(createDiseaseSchema),
  diseaseController.createDisease
);

router.get(
  "/hives/:hiveId/diseases",
  authMiddleware,
  diseaseController.getMyDiseasesByHiveId
);

// =====================================================
// HIVE VISIT DISEASES
// =====================================================

router.post(
  "/hive-visits/:hiveVisitId/diseases",
  authMiddleware,
  validate(createDiseaseSchema),
  diseaseController.createDiseaseForVisit
);

router.get(
  "/hive-visits/:hiveVisitId/diseases",
  authMiddleware,
  diseaseController.getMyDiseasesByHiveVisitId
);

// =====================================================
// SINGLE DISEASE
// =====================================================

router.get(
  "/diseases/:id",
  authMiddleware,
  diseaseController.getDisease
);

router.patch(
  "/diseases/:id",
  authMiddleware,
  validate(updateDiseaseSchema),
  diseaseController.updateDisease
);

router.delete(
  "/diseases/:id",
  authMiddleware,
  diseaseController.deleteDisease
);

export default router;
