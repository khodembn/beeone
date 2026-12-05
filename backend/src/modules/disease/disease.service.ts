
import { CreateDiseaseDto } from "./dto/create-disease.dto.js";
import { UpdateDiseaseDto } from "./dto/update-disease.dto.js";

import { diseaseRepository } from "./disease.repository.js";
import { hiveVisitRepository } from "../hive-visit/hive-visit.repository.js";
import { hiveRepository } from "../hive/hive.repository.js";
import { apiaryRepository } from "../apiary/apiary.repository.js";

import { AppError } from "../../utils/app-error.js";
import { Prisma } from "../../generated/prisma/client.js";

// =====================================================
// OWNERSHIP CHECKS
// =====================================================

// Check Hive ownership through Apiary
const getOwnedHive = async (
  hiveId: string,
  ownerId: string
) => {
  const hive = await hiveRepository.findById(hiveId);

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
      "You do not have access to this hive",
      403
    );
  }

  return hive;
};

// Check Hive Visit ownership
const getOwnedHiveVisit = async (
  hiveVisitId: string,
  ownerId: string
) => {
  const visit = await hiveVisitRepository.findById(
    hiveVisitId
  );

  if (!visit) {
    throw new AppError("Hive visit not found", 404);
  }

  await getOwnedHive(visit.hiveId, ownerId);

  return visit;
};

// Check Disease ownership through Hive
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

  await getOwnedHive(disease.hiveId, ownerId);

  return disease;
};

// =====================================================
// DISEASE SERVICE
// =====================================================

export const diseaseService = {

  // ---------------------------------------------------
  // CREATE DISEASE
  // ---------------------------------------------------

  // Create Disease independently for a Hive
  async createDisease(
    hiveId: string,
    ownerId: string,
    data: CreateDiseaseDto
  ) {
    await getOwnedHive(hiveId, ownerId);

    return this.createDiseaseRecord({
      ...data,
      hiveId,
      hiveVisitId: null,
    });
  },

  // Create Disease through a Hive Visit
  async createDiseaseForVisit(
    hiveVisitId: string,
    ownerId: string,
    data: CreateDiseaseDto
  ) {
    const visit = await getOwnedHiveVisit(
      hiveVisitId,
      ownerId
    );

    return this.createDiseaseRecord({
      ...data,
      hiveId: visit.hiveId,
      hiveVisitId,
    });
  },

  // Shared Disease creation logic
  async createDiseaseRecord(
    data: Prisma.DiseaseUncheckedCreateInput
  ) {
    try {
      return await diseaseRepository.create(data);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        if (data.hiveVisitId) {
          throw new AppError(
            "This disease type is already registered for this hive visit",
            409
          );
        }

        throw new AppError(
          "This disease could not be registered because it conflicts with an existing record",
          409
        );
      }

      throw error;
    }
  },


  // ---------------------------------------------------
  // GET DISEASES
  // ---------------------------------------------------

  // Get all Diseases of a Hive
  async getMyDiseasesByHiveId(
    hiveId: string,
    ownerId: string
  ) {
    await getOwnedHive(hiveId, ownerId);

    return diseaseRepository.findAllByHiveId(hiveId);
  },

  // Get all Diseases of a Hive Visit
  async getMyDiseasesByHiveVisitId(
    hiveVisitId: string,
    ownerId: string
  ) {
    await getOwnedHiveVisit(hiveVisitId, ownerId);

    return diseaseRepository.findAllByHiveVisitId(
      hiveVisitId
    );
  },

  // Get one Disease
  async getDisease(
    diseaseId: string,
    ownerId: string
  ) {
    return getOwnedDisease(diseaseId, ownerId);
  },

  // ---------------------------------------------------
  // UPDATE DISEASE
  // ---------------------------------------------------

  async updateDisease(
    diseaseId: string,
    ownerId: string,
    data: UpdateDiseaseDto
  ) {
    const disease = await getOwnedDisease(
      diseaseId,
      ownerId
    );

    const finalDiseaseType =
      data.diseaseType ?? disease.diseaseType;

    const finalCustomDisease =
      finalDiseaseType === "OTHER"
        ? data.customDisease ?? disease.customDisease
        : undefined;

    // OTHER requires a custom disease name
    if (
      finalDiseaseType === "OTHER" &&
      !finalCustomDisease
    ) {
      throw new AppError(
        "Custom disease is required when diseaseType is OTHER",
        400
      );
    }

    // Custom disease is only allowed for OTHER
    if (
      finalDiseaseType !== "OTHER" &&
      data.customDisease !== undefined
    ) {
      throw new AppError(
        "Custom disease is only allowed when diseaseType is OTHER",
        400
      );
    }

    const updateData = {
      ...data,
      ...(finalDiseaseType !== "OTHER" && {
        customDisease: null,
      }),
    };

    try {
      return await diseaseRepository.update(
        diseaseId,
        updateData
      );
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        throw new AppError(
          "This disease type is already registered for this hive visit",
          409
        );
      }

      throw error;
    }
  },

  // ---------------------------------------------------
  // DELETE DISEASE
  // ---------------------------------------------------

  async deleteDisease(
    diseaseId: string,
    ownerId: string
  ) {
    await getOwnedDisease(diseaseId, ownerId);

    await diseaseRepository.delete(diseaseId);

    return {
      message: "Disease deleted successfully",
    };
  },
};
