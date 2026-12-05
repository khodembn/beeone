
import type {
  Request,
  Response,
  NextFunction,
} from "express";

import { treatmentService } from "./treatment.service.js";

export const treatmentController = {

  // =====================================================
  // CREATE TREATMENT
  // =====================================================

  async createTreatment(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const diseaseId = req.params.diseaseId as string;

      const treatment = await treatmentService.create(
        diseaseId,
        userId,
        req.body
      );

      return res.status(201).json({
        message: "Treatment created successfully",
        treatment,
      });
    } catch (error) {
      next(error);
    }
  },

  // =====================================================
  // GET TREATMENTS
  // =====================================================

  // Get all Treatments of a Disease
  async getTreatmentsByDiseaseId(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const diseaseId = req.params.diseaseId as string;

      const treatments =
        await treatmentService.findAllByDiseaseId(
          diseaseId,
          userId
        );

      return res.status(200).json({
        treatments,
      });
    } catch (error) {
      next(error);
    }
  },

  // =====================================================
  // GET ONE TREATMENT
  // =====================================================

  async getTreatment(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const treatmentId = req.params.id as string;

      const treatment = await treatmentService.findById(
        treatmentId,
        userId
      );

      return res.status(200).json({
        treatment,
      });
    } catch (error) {
      next(error);
    }
  },

  // =====================================================
  // UPDATE TREATMENT
  // =====================================================

  async updateTreatment(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const treatmentId = req.params.id as string;

      const treatment = await treatmentService.update(
        treatmentId,
        userId,
        req.body
      );

      return res.status(200).json({
        message: "Treatment updated successfully",
        treatment,
      });
    } catch (error) {
      next(error);
    }
  },

  // =====================================================
  // DELETE TREATMENT
  // =====================================================

  async deleteTreatment(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const treatmentId = req.params.id as string;

      await treatmentService.delete(
        treatmentId,
        userId
      );

      return res.status(200).json({
        message: "Treatment deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  },
};
