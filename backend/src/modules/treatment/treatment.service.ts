import { AppError } from "../../utils/app-error.js";

import { treatmentRepository } from "./treatment.repository.js";
import { diseaseRepository } from "../disease/disease.repository.js";
import { hiveRepository } from "../hive/hive.repository.js";
import { apiaryRepository } from "../apiary/apiary.repository.js";

import type { CreateTreatmentDto } from "./dto/create-treatment.dto.js";
import type { UpdateTreatmentDto } from "./dto/update-treatment.dto.js";

export const treatmentService = {

  async getOwnedDisease(diseaseId: string, ownerId: string) {
    const disease = await diseaseRepository.findById(diseaseId);

    if (!disease) {
      throw new AppError("Disease not found", 404);
    }

    const hive = await hiveRepository.findById(disease.hiveId);

    if (!hive) {
      throw new AppError("Hive not found", 404);
    }

    const apiary = await apiaryRepository.findById(hive.apiaryId);

    if (!apiary || apiary.ownerId !== ownerId) {
      throw new AppError("You do not have access to this disease", 403);
    }

    return disease;
  },


  async getOwnedTreatment(treatmentId: string, ownerId: string) {
    const treatment = await treatmentRepository.findById(treatmentId);

    if (!treatment) {
      throw new AppError("Treatment not found", 404);
    }

    await this.getOwnedDisease(treatment.diseaseId, ownerId);

    return treatment;
  },


  async create(
    diseaseId: string,
    ownerId: string,
    data: CreateTreatmentDto
  ) {
    await this.getOwnedDisease(diseaseId, ownerId);

    return treatmentRepository.create({
      ...data,
      diseaseId,
    });
  },


  async findAllByDiseaseId(diseaseId: string, ownerId: string) {
    await this.getOwnedDisease(diseaseId, ownerId);

    return treatmentRepository.findAllByDiseaseId(diseaseId);
  },

  async findById(treatmentId: string, ownerId: string) {
    return this.getOwnedTreatment(treatmentId, ownerId);
  },


  async update(
    treatmentId: string,
    ownerId: string,
    data: UpdateTreatmentDto
  ) {
    const treatment = await this.getOwnedTreatment(treatmentId, ownerId);

    const finalStartDate = data.startDate ?? treatment.startDate;
    const finalEndDate =
      data.endDate !== undefined ? data.endDate : treatment.endDate;

    if (finalEndDate && finalEndDate < finalStartDate) {
      throw new AppError(
        "End date cannot be before start date",
        400
      );
    }

    return treatmentRepository.update(treatmentId, data);
  },

  // حذف درمان
  async delete(treatmentId: string, ownerId: string) {
    await this.getOwnedTreatment(treatmentId, ownerId);

    return treatmentRepository.delete(treatmentId);
  },
};