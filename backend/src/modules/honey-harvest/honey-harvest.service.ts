
import { AppError } from "../../utils/app-error.js";

import { honeyHarvestRepository } from "./honey-harvest.repository.js";
import { hiveRepository } from "../hive/hive.repository.js";
import { apiaryRepository } from "../apiary/apiary.repository.js";

import type { CreateHoneyHarvestDto } from "./dto/create-honey-harvest.dto.js";
import type { UpdateHoneyHarvestDto } from "./dto/update-honey-harvest.dto.js";

// =====================================================
// OWNERSHIP CHECKS
// =====================================================

// Check Hive ownership through Apiary
const getOwnedHive = async (
  hiveId: string,
  ownerId: string
) => {
  const hive = await hiveRepository.findById(
    hiveId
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
      "You do not have access to this hive",
      403
    );
  }

  return hive;
};

// Check Honey Harvest ownership through Hive
const getOwnedHoneyHarvest = async (
  harvestId: string,
  ownerId: string
) => {
  const harvest = await honeyHarvestRepository.findById(
    harvestId
  );

  if (!harvest) {
    throw new AppError("Honey harvest not found", 404);
  }

  await getOwnedHive(
    harvest.hiveId,
    ownerId
  );

  return harvest;
};

// =====================================================
// HONEY HARVEST SERVICE
// =====================================================

export const honeyHarvestService = {

  // ---------------------------------------------------
  // CREATE HONEY HARVEST
  // ---------------------------------------------------

  async create(
    hiveId: string,
    ownerId: string,
    data: CreateHoneyHarvestDto
  ) {
    await getOwnedHive(hiveId, ownerId);

    return honeyHarvestRepository.create({
      ...data,
      hiveId,
    });
  },

  // ---------------------------------------------------
  // GET HONEY HARVESTS
  // ---------------------------------------------------

  // Get all Honey Harvests of a Hive
  async findAllByHiveId(
    hiveId: string,
    ownerId: string
  ) {
    await getOwnedHive(hiveId, ownerId);

    return honeyHarvestRepository.findAllByHiveId(
      hiveId
    );
  },

  // Get one Honey Harvest
  async findById(
    harvestId: string,
    ownerId: string
  ) {
    return getOwnedHoneyHarvest(
      harvestId,
      ownerId
    );
  },

  // ---------------------------------------------------
  // UPDATE HONEY HARVEST
  // ---------------------------------------------------

  async update(
    harvestId: string,
    ownerId: string,
    data: UpdateHoneyHarvestDto
  ) {
    await getOwnedHoneyHarvest(
      harvestId,
      ownerId
    );

    return honeyHarvestRepository.update(
      harvestId,
      data
    );
  },

  // ---------------------------------------------------
  // DELETE HONEY HARVEST
  // ---------------------------------------------------

  async delete(
    harvestId: string,
    ownerId: string
  ) {
    await getOwnedHoneyHarvest(
      harvestId,
      ownerId
    );

    await honeyHarvestRepository.delete(
      harvestId
    );

    return {
      message: "Honey harvest deleted successfully",
    };
  },
};
