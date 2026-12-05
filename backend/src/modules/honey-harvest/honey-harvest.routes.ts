
import { Router } from "express";

import { honeyHarvestController } from "./honey-harvest.controller.js";

import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";

import { createHoneyHarvestSchema } from "./dto/create-honey-harvest.dto.js";
import { updateHoneyHarvestSchema } from "./dto/update-honey-harvest.dto.js";

const router = Router();

// =====================================================
// HIVE HONEY HARVESTS
// =====================================================

// Create Honey Harvest for a Hive
router.post(
  "/hives/:hiveId/harvests",
  authMiddleware,
  validate(createHoneyHarvestSchema),
  honeyHarvestController.createHoneyHarvest
);

// Get all Honey Harvests of a Hive
router.get(
  "/hives/:hiveId/harvests",
  authMiddleware,
  honeyHarvestController.getHoneyHarvestsByHiveId
);

// =====================================================
// SINGLE HONEY HARVEST
// =====================================================

// Get one Honey Harvest
router.get(
  "/honey-harvests/:id",
  authMiddleware,
  honeyHarvestController.getHoneyHarvest
);

// Update Honey Harvest
router.patch(
  "/honey-harvests/:id",
  authMiddleware,
  validate(updateHoneyHarvestSchema),
  honeyHarvestController.updateHoneyHarvest
);

// Delete Honey Harvest
router.delete(
  "/honey-harvests/:id",
  authMiddleware,
  honeyHarvestController.deleteHoneyHarvest
);

export default router;
