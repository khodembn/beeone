import prisma from "../../lib/prisma.js";
import { Prisma } from "../../generated/prisma/client.js";
import type { FeedType } from "../../generated/prisma/client.js";

export const feedingRepository = {
  // Create Feeding
  async create(
    data: Prisma.FeedingUncheckedCreateInput,
    tx?: Prisma.TransactionClient
  ) {
    if (tx) {
      return tx.feeding.create({ data });
    }

    return prisma.feeding.create({ data });
  },

  // Get all Feedings of a Hive Visit
  async findAllByHiveVisitId(hiveVisitId: string) {
    return prisma.feeding.findMany({
      where: { hiveVisitId },
      orderBy: { createdAt: "desc" },
    });
  },

  // Get all Feedings of a Hive
  async findAllByHiveId(hiveId: string) {
    return prisma.feeding.findMany({
      where: { hiveId },
      orderBy: { createdAt: "desc" },
    });
  },

  // Find Feeding by Type and Hive Visit
  async findByTypeAndHiveVisitId(
    hiveVisitId: string,
    feedType: FeedType
  ) {
    return prisma.feeding.findUnique({
      where: {
        hiveVisitId_feedType: {
          hiveVisitId,
          feedType,
        },
      },
    });
  },

  // Get one Feeding
  async findById(id: string) {
    return prisma.feeding.findUnique({
      where: { id },
    });
  },

  // Count Feedings of a Hive Visit
  async countByHiveVisitId(
    hiveVisitId: string,
    tx?: Prisma.TransactionClient
  ) {
    if (tx) {
      return tx.feeding.count({
        where: { hiveVisitId },
      });
    }

    return prisma.feeding.count({
      where: { hiveVisitId },
    });
  },

  // Update Feeding
  async update(
    id: string,
    data: Prisma.FeedingUpdateInput
  ) {
    return prisma.feeding.update({
      where: { id },
      data,
    });
  },

  // Delete Feeding
  async delete(
    id: string,
    tx?: Prisma.TransactionClient
  ) {
    if (tx) {
      return tx.feeding.delete({
        where: { id },
      });
    }

    return prisma.feeding.delete({
      where: { id },
    });
  },
};