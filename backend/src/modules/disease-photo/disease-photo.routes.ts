import { Router } from "express";

import { diseasePhotoController } from "./disease-photo.controller.js";

import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { uploadDiseasePhoto } from "../../middlewares/upload.middleware.js";

import { createDiseasePhotoSchema } from "./dto/create-disease-photo.dto.js";
import { updateDiseasePhotoSchema } from "./dto/update-disease-photo.dto.js";

const router = Router();

// =====================================================
// DISEASE PHOTOS
// =====================================================

// Create Disease Photo
router.post(
  "/diseases/:diseaseId/photos",
  authMiddleware,
  uploadDiseasePhoto.single("image"),
  validate(createDiseasePhotoSchema),
  diseasePhotoController.createDiseasePhoto
);

// Get all Photos of a Disease
router.get(
  "/diseases/:diseaseId/photos",
  authMiddleware,
  diseasePhotoController.getMyDiseasePhotosByDiseaseId
);

// =====================================================
// SINGLE DISEASE PHOTO
// =====================================================

// Get one Disease Photo
router.get(
  "/disease-photos/:id",
  authMiddleware,
  diseasePhotoController.getDiseasePhoto
);

// Update Disease Photo
router.patch(
  "/disease-photos/:id",
  authMiddleware,
  uploadDiseasePhoto.single("image"),
  validate(updateDiseasePhotoSchema),
  diseasePhotoController.updateDiseasePhoto
);

// Delete Disease Photo
router.delete(
  "/disease-photos/:id",
  authMiddleware,
  diseasePhotoController.deleteDiseasePhoto
);

export default router;