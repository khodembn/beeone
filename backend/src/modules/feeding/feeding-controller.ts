import type { Request, Response, NextFunction } from "express";
import { feedingService } from "./feeding-service.js";

export const feedingController = {
  // Create Feeding directly for a Hive
  async createFeedingForHive(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const hiveId = req.params.hiveId as string;

      const feeding = await feedingService.createFeedingForHive(
        hiveId,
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

  // Get all Feedings of a Hive
  async getMyFeedingsByHiveId(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const hiveId = req.params.hiveId as string;

      const feedings =
        await feedingService.getMyFeedingsByHiveId(
          hiveId,
          userId
        );

      return res.status(200).json({ feedings });
    } catch (error) {
      return next(error);
    }
  },

  // Create Feeding for a Hive Visit
  async createFeedingForVisit(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const hiveVisitId = req.params.hiveVisitId as string;

      const feeding = await feedingService.createFeedingForVisit(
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
  async getMyFeedingsByHiveVisitId(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const hiveVisitId = req.params.hiveVisitId as string;

      const feedings =
        await feedingService.getMyFeedingsByHiveVisitId(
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