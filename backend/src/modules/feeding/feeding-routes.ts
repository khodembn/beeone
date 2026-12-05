import { Router } from "express";

import { feedingController } from "./feeding-controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";

import { createFeedingSchema } from "./dto/create-feeding.dto.js";
import { updateFeedingSchema } from "./dto/update-feeding.dto.js";

const router = Router();

// Create Feeding directly for a Hive
router.post(
  "/hives/:hiveId/feedings",
  authMiddleware,
  validate(createFeedingSchema),
  feedingController.createFeedingForHive
);

// Get all Feedings of a Hive
router.get(
  "/hives/:hiveId/feedings",
  authMiddleware,
  feedingController.getMyFeedingsByHiveId
);

// Create Feeding for a Hive Visit
router.post(
  "/hive-visits/:hiveVisitId/feedings",
  authMiddleware,
  validate(createFeedingSchema),
  feedingController.createFeedingForVisit
);

// Get all Feedings of a Hive Visit
router.get(
  "/hive-visits/:hiveVisitId/feedings",
  authMiddleware,
  feedingController.getMyFeedingsByHiveVisitId
);

// Get one Feeding
router.get(
  "/feedings/:id",
  authMiddleware,
  feedingController.getFeeding
);

// Update Feeding
router.patch(
  "/feedings/:id",
  authMiddleware,
  validate(updateFeedingSchema),
  feedingController.updateFeeding
);

// Delete Feeding
router.delete(
  "/feedings/:id",
  authMiddleware,
  feedingController.deleteFeeding
);

export default router;