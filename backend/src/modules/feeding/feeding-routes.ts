
import { Router } from "express";

import { feedingController } from "./feeding-controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";

import { createFeedingSchema } from "./dto/create-feeding.dto.js";
import { updateFeedingSchema } from "./dto/update-feeding.dto.js";

const router = Router();

// Create Feeding
router.post(
  "/hive-visits/:hiveVisitId/feedings",
  authMiddleware,
  validate(createFeedingSchema),
  feedingController.createFeeding
);

// Get all Feedings of a Hive Visit
router.get(
  "/hive-visits/:hiveVisitId/feedings",
  authMiddleware,
  feedingController.getMyFeedings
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
