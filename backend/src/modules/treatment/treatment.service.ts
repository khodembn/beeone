
import { AppError } from "../../utils/app-error.js";

import { treatmentRepository } from "./treatment.repository.js";
import { diseaseRepository } from "../disease/disease.repository.js";
import { hiveRepository } from "../hive/hive.repository.js";
import { apiaryRepository } from "../apiary/apiary.repository.js";

import type { CreateTreatmentDto } from "./dto/create-treatment.dto.js";
import type { UpdateTreatmentDto } from "./dto/update-treatment.dto.js";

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

// Check Treatment ownership through Disease
const getOwnedTreatment = async (
  treatmentId: string,
  ownerId: string
) => {
  const treatment = await treatmentRepository.findById(
    treatmentId
  );

  if (!treatment) {
    throw new AppError("Treatment not found", 404);
  }

  await getOwnedDisease(
    treatment.diseaseId,
    ownerId
  );

  return treatment;
};

// =====================================================
// TREATMENT SERVICE
// =====================================================

export const treatmentService = {

  // ---------------------------------------------------
  // CREATE TREATMENT
  // ---------------------------------------------------

  async create(
    diseaseId: string,
    ownerId: string,
    data: CreateTreatmentDto
  ) {
    await getOwnedDisease(diseaseId, ownerId);

    return treatmentRepository.create({
      ...data,
      diseaseId,
    });
  },

  // ---------------------------------------------------
  // GET TREATMENTS
  // ---------------------------------------------------

  // Get all Treatments of a Disease
  async findAllByDiseaseId(
    diseaseId: string,
    ownerId: string
  ) {
    await getOwnedDisease(diseaseId, ownerId);

    return treatmentRepository.findAllByDiseaseId(
      diseaseId
    );
  },

  // Get one Treatment
  async findById(
    treatmentId: string,
    ownerId: string
  ) {
    return getOwnedTreatment(
      treatmentId,
      ownerId
    );
  },

  // ---------------------------------------------------
  // UPDATE TREATMENT
  // ---------------------------------------------------

  async update(
    treatmentId: string,
    ownerId: string,
    data: UpdateTreatmentDto
  ) {
    const treatment = await getOwnedTreatment(
      treatmentId,
      ownerId
    );

    // Calculate final dates using existing values
    const finalStartDate =
      data.startDate ?? treatment.startDate;

    const finalEndDate =
      data.endDate !== undefined
        ? data.endDate
        : treatment.endDate;

    // Validate final date combination
    if (
      finalEndDate &&
      finalEndDate < finalStartDate
    ) {
      throw new AppError(
        "End date cannot be before start date",
        400
      );
    }

    return treatmentRepository.update(
      treatmentId,
      data
    );
  },

  // ---------------------------------------------------
  // DELETE TREATMENT
  // ---------------------------------------------------

  async delete(
    treatmentId: string,
    ownerId: string
  ) {
    await getOwnedTreatment(
      treatmentId,
      ownerId
    );

    await treatmentRepository.delete(
      treatmentId
    );

    return {
      message: "Treatment deleted successfully",
    };
  },
};
