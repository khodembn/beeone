
import type {
  Request,
  Response,
  NextFunction,
} from "express";

import { honeyHarvestService } from "./honey-harvest.service.js";

export const honeyHarvestController = {

  // =====================================================
  // CREATE HONEY HARVEST
  // =====================================================

  async createHoneyHarvest(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const hiveId = req.params.hiveId as string;

      const harvest = await honeyHarvestService.create(
        hiveId,
        userId,
        req.body
      );

      return res.status(201).json({
        message: "Honey harvest created successfully",
        harvest,
      });
    } catch (error) {
      next(error);
    }
  },

  // =====================================================
  // GET HONEY HARVESTS
  // =====================================================

  // Get all Honey Harvests of a Hive
  async getHoneyHarvestsByHiveId(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const hiveId = req.params.hiveId as string;

      const harvests =
        await honeyHarvestService.findAllByHiveId(
          hiveId,
          userId
        );

      return res.status(200).json({
        harvests,
      });
    } catch (error) {
      next(error);
    }
  },

  // =====================================================
  // GET ONE HONEY HARVEST
  // =====================================================

  async getHoneyHarvest(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const harvestId = req.params.id as string;

      const harvest = await honeyHarvestService.findById(
        harvestId,
        userId
      );

      return res.status(200).json({
        harvest,
      });
    } catch (error) {
      next(error);
    }
  },

  // =====================================================
  // UPDATE HONEY HARVEST
  // =====================================================

  async updateHoneyHarvest(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const harvestId = req.params.id as string;

      const harvest = await honeyHarvestService.update(
        harvestId,
        userId,
        req.body
      );

      return res.status(200).json({
        message: "Honey harvest updated successfully",
        harvest,
      });
    } catch (error) {
      next(error);
    }
  },

  // =====================================================
  // DELETE HONEY HARVEST
  // =====================================================

  async deleteHoneyHarvest(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const harvestId = req.params.id as string;

      await honeyHarvestService.delete(
        harvestId,
        userId
      );

      return res.status(200).json({
        message: "Honey harvest deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  },
};
