
import prisma from "../../lib/prisma.js";

import { Prisma } from "../../generated/prisma/client.js";

export const diseasePhotoRepository = {

  // =====================================================
  // CREATE DISEASE PHOTO
  // =====================================================

  async create(
    data: Prisma.DiseasePhotoUncheckedCreateInput
  ) {
    return prisma.diseasePhoto.create({
      data,
    });
  },

  // =====================================================
  // GET DISEASE PHOTOS
  // =====================================================

  async findAllByDiseaseId(diseaseId: string) {
    return prisma.diseasePhoto.findMany({
      where: {
        diseaseId,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  },

  // =====================================================
  // FIND DISEASE PHOTO
  // =====================================================

  async findById(id: string) {
    return prisma.diseasePhoto.findUnique({
      where: {
        id,
      },
    });
  },

  // =====================================================
  // UPDATE DISEASE PHOTO
  // =====================================================

  async update(
    id: string,
    data: Prisma.DiseasePhotoUpdateInput
  ) {
    return prisma.diseasePhoto.update({
      where: {
        id,
      },
      data,
    });
  },

  // =====================================================
  // DELETE DISEASE PHOTO
  // =====================================================

  async delete(id: string) {
    return prisma.diseasePhoto.delete({
      where: {
        id,
      },
    });
  },
};
