
import { CreateDiseasePhotoDto } from "./dto/create-disease-photo.dto.js";
import { UpdateDiseasePhotoDto } from "./dto/update-disease-photo.dto.js";

import { diseasePhotoRepository } from "./disease-photo.repository.js";
import { diseaseRepository } from "../disease/disease.repository.js";
import { hiveRepository } from "../hive/hive.repository.js";
import { apiaryRepository } from "../apiary/apiary.repository.js";

import { AppError } from "../../utils/app-error.js";

import fs from "node:fs/promises";
import path from "node:path";

// =====================================================
// UPLOAD CONFIGURATION
// =====================================================

const uploadDirectory = path.resolve(
  process.cwd(),
  "uploads",
  "disease-photos"
);

const getImageUrl = (filename: string) => {
  return `/uploads/disease-photos/${filename}`;
};

// =====================================================
// FILE MANAGEMENT
// =====================================================

// Delete uploaded file safely
const deletePhysicalFile = async (
  imageUrl: string
) => {
  try {
    const filename = path.basename(imageUrl);

    const filePath = path.join(
      uploadDirectory,
      filename
    );

    await fs.unlink(filePath);

  } catch (error) {

    // File may already be deleted or unavailable.
    // Do not fail the database operation.

    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      return;
    }

    console.error(
      "Failed to delete disease photo file:",
      error
    );
  }
};

// Delete a newly uploaded file if database operation fails
const cleanupUploadedFile = async (
  filename?: string
) => {
  if (!filename) return;

  await deletePhysicalFile(
    getImageUrl(filename)
  );
};

// =====================================================
// OWNERSHIP CHECKS
// =====================================================

// Check Disease ownership through Hive and Apiary
const getOwnedDisease = async (
  diseaseId: string,
  ownerId: string
) => {
  const disease = await diseaseRepository.findById(
    diseaseId
  );

  if (!disease) {
    throw new AppError("Disease not found", 404);
  }

  const hive = await hiveRepository.findById(
    disease.hiveId
  );

  if (!hive) {
    throw new AppError("Hive not found", 404);
  }

  const apiary = await apiaryRepository.findById(
    hive.apiaryId
  );

  if (!apiary) {
    throw new AppError("Apiary not found", 404);
  }

  if (apiary.ownerId !== ownerId) {
    throw new AppError(
      "You do not have access to this disease",
      403
    );
  }

  return disease;
};

// Check Disease Photo ownership through Disease
const getOwnedDiseasePhoto = async (
  photoId: string,
  ownerId: string
) => {
  const photo = await diseasePhotoRepository.findById(
    photoId
  );

  if (!photo) {
    throw new AppError(
      "Disease photo not found",
      404
    );
  }

  await getOwnedDisease(photo.diseaseId, ownerId);

  return photo;
};

// =====================================================
// DISEASE PHOTO SERVICE
// =====================================================

export const diseasePhotoService = {

  // ---------------------------------------------------
  // CREATE DISEASE PHOTO
  // ---------------------------------------------------

  async createDiseasePhoto(
    diseaseId: string,
    ownerId: string,
    data: CreateDiseasePhotoDto,
    file: Express.Multer.File
  ) {

    try {

      await getOwnedDisease(
        diseaseId,
        ownerId
      );

      return await diseasePhotoRepository.create({

        imageUrl: getImageUrl(file.filename),

        caption: data.caption,

        diseaseId,

      });

    } catch (error) {

      await cleanupUploadedFile(file.filename);

      throw error;
    }
  },

  // ---------------------------------------------------
  // GET DISEASE PHOTOS
  // ---------------------------------------------------

  async getMyDiseasePhotosByDiseaseId(
    diseaseId: string,
    ownerId: string
  ) {

    await getOwnedDisease(
      diseaseId,
      ownerId
    );

    return diseasePhotoRepository.findAllByDiseaseId(
      diseaseId
    );
  },

  // ---------------------------------------------------
  // GET ONE DISEASE PHOTO
  // ---------------------------------------------------

  async getDiseasePhoto(
    photoId: string,
    ownerId: string
  ) {

    return getOwnedDiseasePhoto(
      photoId,
      ownerId
    );
  },

  // ---------------------------------------------------
  // UPDATE DISEASE PHOTO
  // ---------------------------------------------------

 
async updateDiseasePhoto(
  photoId: string,
  ownerId: string,
  data: UpdateDiseasePhotoDto,
  file?: Express.Multer.File
) {
  let oldPhoto;

  try {
    oldPhoto = await getOwnedDiseasePhoto(
      photoId,
      ownerId
    );

    if (
      !file &&
      data.caption === undefined
    ) {
      throw new AppError(
        "At least one field or a new image must be provided",
        400
      );
    }

    const updateData = {
      ...data,
      ...(file
        ? {
            imageUrl: getImageUrl(file.filename),
          }
        : {}),
    };

    const updatedPhoto =
      await diseasePhotoRepository.update(
        photoId,
        updateData
      );

    // Delete old image only after successful DB update
    if (
      file &&
      oldPhoto.imageUrl !== updateData.imageUrl
    ) {
      await deletePhysicalFile(
        oldPhoto.imageUrl
      );
    }

    return updatedPhoto;

  } catch (error) {
    // Cleanup new uploaded image if update fails
    await cleanupUploadedFile(file?.filename);

    throw error;
  }
},


  // ---------------------------------------------------
  // DELETE DISEASE PHOTO
  // ---------------------------------------------------

  async deleteDiseasePhoto(
    photoId: string,
    ownerId: string
  ) {

    const photo = await getOwnedDiseasePhoto(
      photoId,
      ownerId
    );

    // Delete database record first
    await diseasePhotoRepository.delete(
      photoId
    );

    // Delete physical file after successful DB deletion
    await deletePhysicalFile(
      photo.imageUrl
    );

    return {
      message: "Disease photo deleted successfully",
    };
  },

};
