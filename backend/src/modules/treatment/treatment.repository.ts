
import prisma from "../../lib/prisma.js";

import { Prisma } from "../../generated/prisma/client.js";

export const treatmentRepository = {

  // =====================================================
  // CREATE TREATMENT
  // =====================================================

  async create(
    data: Prisma.TreatmentUncheckedCreateInput
  ) {
    return prisma.treatment.create({
      data,
    });
  },

  // =====================================================
  // GET TREATMENTS
  // =====================================================

  // Get all Treatments of a Disease
  async findAllByDiseaseId(diseaseId: string) {
    return prisma.treatment.findMany({
      where: {
        diseaseId,
      },
      orderBy: {
        startDate: "desc",
      },
    });
  },

  // =====================================================
  // FIND TREATMENT
  // =====================================================

  // Get one Treatment by ID
  async findById(id: string) {
    return prisma.treatment.findUnique({
      where: {
        id,
      },
    });
  },

  // =====================================================
  // UPDATE TREATMENT
  // =====================================================

  async update(
    id: string,
    data: Prisma.TreatmentUpdateInput
  ) {
    return prisma.treatment.update({
      where: {
        id,
      },
      data,
    });
  },

  // =====================================================
  // DELETE TREATMENT
  // =====================================================

  async delete(id: string) {
    return prisma.treatment.delete({
      where: {
        id,
      },
    });
  },
};
