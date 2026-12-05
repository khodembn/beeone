
import { Router } from "express";

import { treatmentController } from "./treatment.controller.js";

import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";

import { createTreatmentSchema } from "./dto/create-treatment.dto.js";
import { updateTreatmentSchema } from "./dto/update-treatment.dto.js";

const router = Router();

// =====================================================
// DISEASE TREATMENTS
// =====================================================

// Create Treatment for a Disease
router.post(
  "/diseases/:diseaseId/treatments",
  authMiddleware,
  validate(createTreatmentSchema),
  treatmentController.createTreatment
);

// Get all Treatments of a Disease
router.get(
  "/diseases/:diseaseId/treatments",
  authMiddleware,
  treatmentController.getTreatmentsByDiseaseId
);

// =====================================================
// SINGLE TREATMENT
// =====================================================

// Get one Treatment
router.get(
  "/treatments/:id",
  authMiddleware,
  treatmentController.getTreatment
);

// Update Treatment
router.patch(
  "/treatments/:id",
  authMiddleware,
  validate(updateTreatmentSchema),
  treatmentController.updateTreatment
);

// Delete Treatment
router.delete(
  "/treatments/:id",
  authMiddleware,
  treatmentController.deleteTreatment
);

export default router;
