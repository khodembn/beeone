
import type { Request, Response, NextFunction } from "express";

import { feedingService } from "./feeding-service.js";

export const feedingController = {
  // Create Feeding
  async createFeeding(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const hiveVisitId = req.params.hiveVisitId as string;

      const feeding = await feedingService.createFeeding(
        hiveVisitId,
        userId,
        req.body
      );

      return res.status(201).json({
        message: "Feeding created successfully",
        feeding,
      });
    } catch (error) {
      return next(error);
    }
  },

  // Get all Feedings of a Hive Visit
  async getMyFeedings(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const hiveVisitId = req.params.hiveVisitId as string;

      const feedings = await feedingService.getMyFeedings(
        hiveVisitId,
        userId
      );

      return res.status(200).json({ feedings });
    } catch (error) {
      return next(error);
    }
  },

  // Get one Feeding
  async getFeeding(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const feedingId = req.params.id as string;

      const feeding = await feedingService.getFeeding(
        feedingId,
        userId
      );

      return res.status(200).json({ feeding });
    } catch (error) {
      return next(error);
    }
  },

  // Update Feeding
  async updateFeeding(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const feedingId = req.params.id as string;

      const feeding = await feedingService.updateFeeding(
        feedingId,
        userId,
        req.body
      );

      return res.status(200).json({
        message: "Feeding updated successfully",
        feeding,
      });
    } catch (error) {
      return next(error);
    }
  },

  // Delete Feeding
  async deleteFeeding(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const feedingId = req.params.id as string;

      await feedingService.deleteFeeding(
        feedingId,
        userId
      );

      return res.status(200).json({
        message: "Feeding deleted successfully",
      });
    } catch (error) {
      return next(error);
    }
  },
};
