import  prisma from "../../lib/prisma.js";
import { Prisma } from "../../generated/prisma/client.js";

export const treatmentRepository = {
  create(data: Prisma.TreatmentUncheckedCreateInput) {
    return prisma.treatment.create({
      data,
    });
  },

  findAllByDiseaseId(diseaseId: string) {
    return prisma.treatment.findMany({
      where: {
        diseaseId,
      },
      orderBy: {
        startDate: "desc",
      },
    });
  },

  findById(id: string) {
    return prisma.treatment.findUnique({
      where: {
        id,
      },
    });
  },

  update(id: string, data: Prisma.TreatmentUpdateInput) {
    return prisma.treatment.update({
      where: {
        id,
      },
      data,
    });
  },

  delete(id: string) {
    return prisma.treatment.delete({
      where: {
        id,
      },
    });
  },
};