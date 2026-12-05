import { CreateFeedingDto } from "./dto/create-feeding.dto.js";
import { UpdateFeedingDto } from "./dto/update-feeding.dto.js";
import { feedingRepository } from "./feeding-repository.js";
import { hiveVisitRepository } from "../hive-visit/hive-visit.repository.js";
import { hiveRepository } from "../hive/hive.repository.js";
import { apiaryRepository } from "../apiary/apiary.repository.js";
import { AppError } from "../../utils/app-error.js";
import { Prisma } from "../../generated/prisma/client.js";
import prisma from "../../lib/prisma.js";

// Check Hive ownership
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

// Check Feeding ownership through its Hive
const getOwnedFeeding = async (
  feedingId: string,
  ownerId: string
) => {
  const feeding = await feedingRepository.findById(
    feedingId
  );

  if (!feeding) {
    throw new AppError("Feeding not found", 404);
  }

  await getOwnedHive(feeding.hiveId, ownerId);

  return feeding;
};

// Shared creation logic
const createFeedingRecord = async (
  hiveId: string,
  hiveVisitId: string | null,
  data: CreateFeedingDto
) => {
  try {
    return await prisma.$transaction(async (tx) => {
      const feeding = await feedingRepository.create(
        {
          ...data,
          amount: new Prisma.Decimal(data.amount),
          hiveId,
          hiveVisitId,
        },
        tx
      );

      // Update hasFeed only when Feeding belongs to a visit
      if (hiveVisitId) {
        await hiveVisitRepository.updateHasFeed(
          hiveVisitId,
          true,
          tx
        );
      }

      return feeding;
    });
  } catch (error) {
    if (
      hiveVisitId &&
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new AppError(
        "This feed type is already registered for this hive visit",
        409
      );
    }

    throw error;
  }
};

export const feedingService = {
  // Create Feeding directly for a Hive
  async createFeedingForHive(
    hiveId: string,
    ownerId: string,
    data: CreateFeedingDto
  ) {
    await getOwnedHive(hiveId, ownerId);

    return createFeedingRecord(
      hiveId,
      null,
      data
    );
  },

  // Create Feeding for a Hive Visit
  async createFeedingForVisit(
    hiveVisitId: string,
    ownerId: string,
    data: CreateFeedingDto
  ) {
    const visit = await getOwnedHiveVisit(
      hiveVisitId,
      ownerId
    );

    const existingFeeding =
      await feedingRepository.findByTypeAndHiveVisitId(
        hiveVisitId,
        data.feedType
      );

    if (existingFeeding) {
      throw new AppError(
        "This feed type is already registered for this hive visit",
        409
      );
    }

    return createFeedingRecord(
      visit.hiveId,
      hiveVisitId,
      data
    );
  },

  // Get all Feedings of a Hive
  async getMyFeedingsByHiveId(
    hiveId: string,
    ownerId: string
  ) {
    await getOwnedHive(hiveId, ownerId);

    return feedingRepository.findAllByHiveId(hiveId);
  },

  // Get all Feedings of a Hive Visit
  async getMyFeedingsByHiveVisitId(
    hiveVisitId: string,
    ownerId: string
  ) {
    await getOwnedHiveVisit(hiveVisitId, ownerId);

    return feedingRepository.findAllByHiveVisitId(
      hiveVisitId
    );
  },

  // Get one Feeding
  async getFeeding(
    feedingId: string,
    ownerId: string
  ) {
    return getOwnedFeeding(feedingId, ownerId);
  },

  // Update Feeding
  async updateFeeding(
    feedingId: string,
    ownerId: string,
    data: UpdateFeedingDto
  ) {
    const feeding = await getOwnedFeeding(
      feedingId,
      ownerId
    );

    const finalFeedType =
      data.feedType ?? feeding.feedType;

    const finalCustomFeedType =
      finalFeedType === "OTHER"
        ? data.customFeedType ?? feeding.customFeedType
        : undefined;

    // OTHER requires a custom feed type
    if (
      finalFeedType === "OTHER" &&
      !finalCustomFeedType
    ) {
      throw new AppError(
        "Custom feed type is required when feedType is OTHER",
        400
      );
    }

    // Custom feed type is only allowed for OTHER
    if (
      finalFeedType !== "OTHER" &&
      data.customFeedType !== undefined
    ) {
      throw new AppError(
        "Custom feed type is only allowed when feedType is OTHER",
        400
      );
    }

    // Prevent duplicate feed types only within the same visit
    if (feeding.hiveVisitId) {
      const existingFeeding =
        await feedingRepository.findByTypeAndHiveVisitId(
          feeding.hiveVisitId,
          finalFeedType
        );

      if (
        existingFeeding &&
        existingFeeding.id !== feedingId
      ) {
        throw new AppError(
          "This feed type is already registered for this hive visit",
          409
        );
      }
    }

    const updateData = {
      ...data,
      ...(data.amount !== undefined && {
        amount: new Prisma.Decimal(data.amount),
      }),
      ...(finalFeedType !== "OTHER" && {
        customFeedType: null,
      }),
    };

    try {
      return await feedingRepository.update(
        feedingId,
        updateData
      );
    } catch (error) {
      if (
        feeding.hiveVisitId &&
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        throw new AppError(
          "This feed type is already registered for this hive visit",
          409
        );
      }

      throw error;
    }
  },

  // Delete Feeding
  async deleteFeeding(
    feedingId: string,
    ownerId: string
  ) {
    const feeding = await getOwnedFeeding(
      feedingId,
      ownerId
    );

    // Independent Feeding: no HiveVisit relation to update
    if (!feeding.hiveVisitId) {
      await feedingRepository.delete(feedingId);

      return {
        message: "Feeding deleted successfully",
      };
    }

    // Visit-related Feeding
    await prisma.$transaction(async (tx) => {
      await feedingRepository.delete(feedingId, tx);

      const remainingFeedings =
        await feedingRepository.countByHiveVisitId(
          feeding.hiveVisitId!,
          tx
        );

      await hiveVisitRepository.updateHasFeed(
        feeding.hiveVisitId!,
        remainingFeedings > 0,
        tx
      );
    });

    return {
      message: "Feeding deleted successfully",
    };
  },
};