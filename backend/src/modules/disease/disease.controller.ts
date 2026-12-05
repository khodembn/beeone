
import type {
  Request,
  Response,
  NextFunction,
} from "express";

import { diseaseService } from "./disease.service.js";

export const diseaseController = {

  // =====================================================
  // CREATE DISEASE
  // =====================================================

  // Create Disease independently for a Hive
  async createDisease(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const hiveId = req.params.hiveId as string;

      const disease = await diseaseService.createDisease(
        hiveId,
        userId,
        req.body
      );

      return res.status(201).json({
        message: "Disease created successfully",
        disease,
      });
    } catch (error) {
      next(error);
    }
  },

  // Create Disease through a Hive Visit
  async createDiseaseForVisit(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const hiveVisitId = req.params.hiveVisitId as string;

      const disease = await diseaseService.createDiseaseForVisit(
        hiveVisitId,
        userId,
        req.body
      );

      return res.status(201).json({
        message: "Disease created successfully",
        disease,
      });
    } catch (error) {
      next(error);
    }
  },

  // =====================================================
  // GET DISEASES
  // =====================================================

  // Get all Diseases of a Hive
  async getMyDiseasesByHiveId(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const hiveId = req.params.hiveId as string;

      const diseases =
        await diseaseService.getMyDiseasesByHiveId(
          hiveId,
          userId
        );

      return res.status(200).json({
        diseases,
      });
    } catch (error) {
      next(error);
    }
  },

  // Get all Diseases of a Hive Visit
  async getMyDiseasesByHiveVisitId(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const hiveVisitId = req.params.hiveVisitId as string;

      const diseases =
        await diseaseService.getMyDiseasesByHiveVisitId(
          hiveVisitId,
          userId
        );

      return res.status(200).json({
        diseases,
      });
    } catch (error) {
      next(error);
    }
  },

  // =====================================================
  // GET ONE DISEASE
  // =====================================================

  async getDisease(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const diseaseId = req.params.id as string;

      const disease = await diseaseService.getDisease(
        diseaseId,
        userId
      );

      return res.status(200).json({
        disease,
      });
    } catch (error) {
      next(error);
    }
  },

  // =====================================================
  // UPDATE DISEASE
  // =====================================================

  async updateDisease(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const diseaseId = req.params.id as string;

      const disease = await diseaseService.updateDisease(
        diseaseId,
        userId,
        req.body
      );

      return res.status(200).json({
        message: "Disease updated successfully",
        disease,
      });
    } catch (error) {
      next(error);
    }
  },

  // =====================================================
  // DELETE DISEASE
  // =====================================================

  async deleteDisease(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const diseaseId = req.params.id as string;

      await diseaseService.deleteDisease(
        diseaseId,
        userId
      );

      return res.status(200).json({
        message: "Disease deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  },
};
