import type {
  Request,
  Response,
  NextFunction,
} from "express";

import { diseasePhotoService } from "./disease-photo.service.js";
import { AppError } from "../../utils/app-error.js";

export const diseasePhotoController = {

  // =====================================================
  // CREATE DISEASE PHOTO
  // =====================================================

  async createDiseasePhoto(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const diseaseId = req.params.diseaseId as string;

      if (!req.file) {
        throw new AppError("Disease photo file is required", 400);
      }

      const photo = await diseasePhotoService.createDiseasePhoto(
        diseaseId,
        userId,
        req.body,
        req.file
      );

      return res.status(201).json({
        message: "Disease photo created successfully",
        photo,
      });
    } catch (error) {
      next(error);
    }
  },

  // =====================================================
  // GET DISEASE PHOTOS
  // =====================================================

  async getMyDiseasePhotosByDiseaseId(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const diseaseId = req.params.diseaseId as string;

      const photos =
        await diseasePhotoService.getMyDiseasePhotosByDiseaseId(
          diseaseId,
          userId
        );

      return res.status(200).json({
        photos,
      });
    } catch (error) {
      next(error);
    }
  },

  // =====================================================
  // GET ONE DISEASE PHOTO
  // =====================================================

  async getDiseasePhoto(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const photoId = req.params.id as string;

      const photo = await diseasePhotoService.getDiseasePhoto(
        photoId,
        userId
      );

      return res.status(200).json({
        photo,
      });
    } catch (error) {
      next(error);
    }
  },

  // =====================================================
  // UPDATE DISEASE PHOTO
  // =====================================================

  async updateDiseasePhoto(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const photoId = req.params.id as string;

      const photo = await diseasePhotoService.updateDiseasePhoto(
        photoId,
        userId,
        req.body,
        req.file
      );

      return res.status(200).json({
        message: "Disease photo updated successfully",
        photo,
      });
    } catch (error) {
      next(error);
    }
  },

  // =====================================================
  // DELETE DISEASE PHOTO
  // =====================================================

  async deleteDiseasePhoto(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;
      const photoId = req.params.id as string;

      await diseasePhotoService.deleteDiseasePhoto(
        photoId,
        userId
      );

      return res.status(200).json({
        message: "Disease photo deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  },
};