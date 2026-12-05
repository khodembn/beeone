
import prisma from "../../lib/prisma.js";

import { Prisma } from "../../generated/prisma/client.js";

export const honeyHarvestRepository = {

  // =====================================================
  // CREATE HONEY HARVEST
  // =====================================================

  async create(
    data: Prisma.HoneyHarvestUncheckedCreateInput
  ) {
    return prisma.honeyHarvest.create({
      data,
    });
  },

  // =====================================================
  // GET HONEY HARVESTS
  // =====================================================

  // Get all Honey Harvests of a Hive
  async findAllByHiveId(hiveId: string) {
    return prisma.honeyHarvest.findMany({
      where: {
        hiveId,
      },
      orderBy: {
        harvestDate: "desc",
      },
    });
  },

  // =====================================================
  // FIND HONEY HARVEST
  // =====================================================

  // Get one Honey Harvest by ID
  async findById(id: string) {
    return prisma.honeyHarvest.findUnique({
      where: {
        id,
      },
    });
  },

  // =====================================================
  // UPDATE HONEY HARVEST
  // =====================================================

  async update(
    id: string,
    data: Prisma.HoneyHarvestUpdateInput
  ) {
    return prisma.honeyHarvest.update({
      where: {
        id,
      },
      data,
    });
  },

  // =====================================================
  // DELETE HONEY HARVEST
  // =====================================================

  async delete(id: string) {
    return prisma.honeyHarvest.delete({
      where: {
        id,
      },
    });
  },
};
