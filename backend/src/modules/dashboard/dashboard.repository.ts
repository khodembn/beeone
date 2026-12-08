
import prisma from "../../lib/prisma.js";

import { Prisma } from "../../generated/prisma/client.js";
import type {
  DiseaseType,
} from "../../generated/prisma/client.js";

export const dashboardRepository = {

  // =====================================================
  // DASHBOARD STATISTICS
  // =====================================================

  // Get Apiary Count
  async countApiaries(ownerId: string) {
    return prisma.apiary.count({
      where: {
        ownerId,
      },
    });
  },

  // Get Total Hive Count
  async countHives(ownerId: string) {
    return prisma.hive.count({
      where: {
        apiary: {
          ownerId,
        },
      },
    });
  },

  // Get Active Hive Count
  async countActiveHives(ownerId: string) {
    return prisma.hive.count({
      where: {
        apiary: {
          ownerId,
        },
        hiveStatus: "ACTIVE",
      },
    });
  },

  // Get Inactive Hive Count
  async countInactiveHives(ownerId: string) {
    return prisma.hive.count({
      where: {
        apiary: {
          ownerId,
        },
        hiveStatus: "INACTIVE",
      },
    });
  },

  // Get Active Disease Count
  async countActiveDiseases(ownerId: string) {
    return prisma.disease.count({
      where: {
        hive: {
          apiary: {
            ownerId,
          },
        },
        isActive: true,
      },
    });
  },

  // Get Ongoing Treatment Count
  async countOngoingTreatments(ownerId: string) {
    return prisma.treatment.count({
      where: {
        status: "IN_PROGRESS",
        disease: {
          hive: {
            apiary: {
              ownerId,
            },
          },
        },
      },
    });
  },

  // Get Monthly Visit Count
  async countMonthlyVisits(ownerId: string) {
    const now = new Date();

    const startOfMonth = new Date(
      now.getFullYear(),
      now.getMonth(),
      1
    );

    return prisma.hiveVisit.count({
      where: {
        hive: {
          apiary: {
            ownerId,
          },
        },
        visitDate: {
          gte: startOfMonth,
        },
      },
    });
  },

  // =====================================================
  // HONEY HARVEST
  // =====================================================

  // Get All Honey Harvests
  async findAllHarvests(ownerId: string) {
    return prisma.honeyHarvest.findMany({
      where: {
        hive: {
          apiary: {
            ownerId,
          },
        },
      },
      select: {
        amount: true,
        unit: true,
        harvestDate: true,
      },
      orderBy: {
        harvestDate: "desc",
      },
    });
  },

  // Get Recent Honey Harvests
  async findRecentHarvests(
    ownerId: string,
    startDate: Date
  ) {
    return prisma.honeyHarvest.findMany({
      where: {
        hive: {
          apiary: {
            ownerId,
          },
        },
        harvestDate: {
          gte: startDate,
        },
      },
      select: {
        amount: true,
        unit: true,
        harvestDate: true,
      },
      orderBy: {
        harvestDate: "asc",
      },
    });
  },

  // =====================================================
  // RECENT ACTIVITIES
  // =====================================================

  // Get Recent Hive Visits
  async findRecentVisits(ownerId: string) {
    return prisma.hiveVisit.findMany({
      where: {
        hive: {
          apiary: {
            ownerId,
          },
        },
      },
      orderBy: {
        visitedAt: "desc",
      },
      take: 5,
      include: {
        hive: {
          select: {
            hiveNumber: true,
            apiary: {
              select: {
                name: true,
              },
            },
          },
        },
      },
    });
  },

  // Get Recent Diseases
  async findRecentDiseases(ownerId: string) {
    return prisma.disease.findMany({
      where: {
        hive: {
          apiary: {
            ownerId,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 5,
      include: {
        hive: {
          select: {
            hiveNumber: true,
            apiary: {
              select: {
                name: true,
              },
            },
          },
        },
      },
    });
  },

  // Get Recent Treatments
  async findRecentTreatments(ownerId: string) {
    return prisma.treatment.findMany({
      where: {
        disease: {
          hive: {
            apiary: {
              ownerId,
            },
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 5,
      include: {
        disease: {
          select: {
            diseaseType: true,
            hive: {
              select: {
                hiveNumber: true,
                apiary: {
                  select: {
                    name: true,
                  },
                },
              },
            },
          },
        },
      },
    });
  },

  // Get Recent Feedings
  async findRecentFeedings(ownerId: string) {
    return prisma.feeding.findMany({
      where: {
        hive: {
          apiary: {
            ownerId,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 5,
      include: {
        hive: {
          select: {
            hiveNumber: true,
            apiary: {
              select: {
                name: true,
              },
            },
          },
        },
      },
    });
  },

  // =====================================================
  // CHART STATISTICS
  // =====================================================

  // Get Monthly Visits
  async findMonthlyVisits(
    ownerId: string,
    startDate: Date
  ) {
    return prisma.hiveVisit.findMany({
      where: {
        hive: {
          apiary: {
            ownerId,
          },
        },
        visitDate: {
          gte: startDate,
        },
      },
      select: {
        visitDate: true,
      },
      orderBy: {
        visitDate: "asc",
      },
    });
  },

  // Get Disease Statistics
  async groupDiseasesByType(ownerId: string) {
    return prisma.disease.groupBy({
      by: ["diseaseType"],
      where: {
        hive: {
          apiary: {
            ownerId,
          },
        },
        isActive: true,
      },
      _count: {
        id: true,
      },
    });
  },

};
