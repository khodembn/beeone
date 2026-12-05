
import prisma from "../../lib/prisma.js";

import { Prisma } from "../../generated/prisma/client.js";
import type { DiseaseType } from "../../generated/prisma/client.js";

export const diseaseRepository = {

  // =====================================================
  // CREATE DISEASE
  // =====================================================

  async create(
    data: Prisma.DiseaseUncheckedCreateInput
  ) {
    return prisma.disease.create({
      data,
    });
  },

  // =====================================================
  // GET DISEASES
  // =====================================================

  // Get all Diseases of a Hive
  async findAllByHiveId(hiveId: string) {
    return prisma.disease.findMany({
      where: {
        hiveId,
      },
      orderBy: {
        diagnosisDate: "desc",
      },
    });
  },

  // Get all Diseases of a Hive Visit
  async findAllByHiveVisitId(
    hiveVisitId: string
  ) {
    return prisma.disease.findMany({
      where: {
        hiveVisitId,
      },
      orderBy: {
        diagnosisDate: "desc",
      },
    });
  },

  // =====================================================
  // FIND DISEASE
  // =====================================================

  // Find Disease by Type and Hive Visit
  async findByTypeAndHiveVisitId(
    hiveVisitId: string,
    diseaseType: DiseaseType
  ) {
    return prisma.disease.findUnique({
      where: {
        hiveVisitId_diseaseType: {
          hiveVisitId,
          diseaseType,
        },
      },
    });
  },

  // Get one Disease by ID
  async findById(id: string) {
    return prisma.disease.findUnique({
      where: {
        id,
      },
    });
  },

  // =====================================================
  // UPDATE DISEASE
  // =====================================================

  async update(
    id: string,
    data: Prisma.DiseaseUpdateInput
  ) {
    return prisma.disease.update({
      where: {
        id,
      },
      data,
    });
  },

  // =====================================================
  // DELETE DISEASE
  // =====================================================

  async delete(id: string) {
    return prisma.disease.delete({
      where: {
        id,
      },
    });
  },
};
