import { Router } from "express";

import { diseasePhotoController } from "./disease-photo.controller.js";

import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { uploadDiseasePhoto } from "../../middlewares/upload.middleware.js";

import { createDiseasePhotoSchema } from "./dto/create-disease-photo.dto.js";
import { updateDiseasePhotoSchema } from "./dto/update-disease-photo.dto.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Disease Photos
 *   description: Disease photo management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     CreateDiseasePhoto:
 *       type: object
 *       properties:
 *         caption:
 *           type: string
 *           maxLength: 500
 *           example: "علامت بیماری روی قاب"
 *
 *     UpdateDiseasePhoto:
 *       type: object
 *       properties:
 *         caption:
 *           type: string
 *           nullable: true
 *           maxLength: 500
 *           example: "تصویر جدید از علائم بیماری"
 *
 *     DiseasePhoto:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *         diseaseId:
 *           type: string
 *           format: uuid
 *         imageUrl:
 *           type: string
 *           format: uri
 *         caption:
 *           type: string
 *           nullable: true
 */

// =====================================================
// DISEASE PHOTOS
// =====================================================

/**
 * @swagger
 * /diseases/{diseaseId}/photos:
 *   post:
 *     summary: Upload a disease photo
 *     tags: [Disease Photos]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: diseaseId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - image
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *               caption:
 *                 type: string
 *                 maxLength: 500
 *     responses:
 *       201:
 *         description: Disease photo uploaded successfully
 *       400:
 *         description: Invalid input or image upload error
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Disease not found
 */
router.post(
  "/diseases/:diseaseId/photos",
  authMiddleware,
  uploadDiseasePhoto.single("image"),
  validate(createDiseasePhotoSchema),
  diseasePhotoController.createDiseasePhoto
);

/**
 * @swagger
 * /diseases/{diseaseId}/photos:
 *   get:
 *     summary: Get all photos of a disease
 *     tags: [Disease Photos]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: diseaseId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Disease photos retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Disease not found
 */
router.get(
  "/diseases/:diseaseId/photos",
  authMiddleware,
  diseasePhotoController.getMyDiseasePhotosByDiseaseId
);

// =====================================================
// SINGLE DISEASE PHOTO
// =====================================================

/**
 * @swagger
 * /disease-photos/{id}:
 *   get:
 *     summary: Get one disease photo
 *     tags: [Disease Photos]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Disease photo retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Disease photo not found
 */
router.get(
  "/disease-photos/:id",
  authMiddleware,
  diseasePhotoController.getDiseasePhoto
);

/**
 * @swagger
 * /disease-photos/{id}:
 *   patch:
 *     summary: Update a disease photo
 *     tags: [Disease Photos]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *               caption:
 *                 type: string
 *                 nullable: true
 *                 maxLength: 500
 *     responses:
 *       200:
 *         description: Disease photo updated successfully
 *       400:
 *         description: Invalid input or image upload error
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Disease photo not found
 */
router.patch(
  "/disease-photos/:id",
  authMiddleware,
  uploadDiseasePhoto.single("image"),
  validate(updateDiseasePhotoSchema),
  diseasePhotoController.updateDiseasePhoto
);

/**
 * @swagger
 * /disease-photos/{id}:
 *   delete:
 *     summary: Delete a disease photo
 *     tags: [Disease Photos]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Disease photo deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Disease photo not found
 */
router.delete(
  "/disease-photos/:id",
  authMiddleware,
  diseasePhotoController.deleteDiseasePhoto
);

export default router;