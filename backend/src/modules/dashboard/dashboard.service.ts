
import { dashboardRepository } from "./dashboard.repository.js";

// =====================================================
// DASHBOARD SERVICE
// =====================================================

export const dashboardService = {

  // =====================================================
  // GET DASHBOARD SUMMARY
  // =====================================================

  async getDashboardSummary(ownerId: string) {

    // Get all dashboard statistics
    const [
      apiaryCount,
      hiveCount,
      activeHiveCount,
      inactiveHiveCount,
      activeDiseaseCount,
      ongoingTreatmentCount,
      monthlyVisitCount,
      harvests,
    ] = await Promise.all([

      dashboardRepository.countApiaries(ownerId),

      dashboardRepository.countHives(ownerId),

      dashboardRepository.countActiveHives(ownerId),

      dashboardRepository.countInactiveHives(ownerId),

      dashboardRepository.countActiveDiseases(ownerId),

      dashboardRepository.countOngoingTreatments(ownerId),

      dashboardRepository.countMonthlyVisits(ownerId),

      dashboardRepository.findAllHarvests(ownerId),

    ]);

    // Calculate total honey harvest in kilograms
    const totalHarvest = harvests.reduce(
      (total, harvest) => {

        const amount = Number(harvest.amount);

        const amountInKg =
          harvest.unit === "GRAM"
            ? amount / 1000
            : amount;

        return total + amountInKg;

      },
      0
    );

    return {

      statistics: {
        apiaryCount,
        hiveCount,
        activeHiveCount,
        inactiveHiveCount,
        activeDiseaseCount,
        ongoingTreatmentCount,
        monthlyVisitCount,
        totalHarvest: Number(totalHarvest.toFixed(2)),
        harvestUnit: "KILOGRAM",
      },

    };

  },

  // =====================================================
  // GET DASHBOARD ACTIVITIES
  // =====================================================

  async getDashboardActivities(ownerId: string) {

    const [
      visits,
      diseases,
      treatments,
      feedings,
    ] = await Promise.all([

      dashboardRepository.findRecentVisits(ownerId),

      dashboardRepository.findRecentDiseases(ownerId),

      dashboardRepository.findRecentTreatments(ownerId),

      dashboardRepository.findRecentFeedings(ownerId),

    ]);

    return {

      visits,
      diseases,
      treatments,
      feedings,

    };

  },

  // =====================================================
  // GET DASHBOARD ALERTS
  // =====================================================

  async getDashboardAlerts(ownerId: string) {

    const [
      activeDiseaseCount,
      ongoingTreatmentCount,
    ] = await Promise.all([

      dashboardRepository.countActiveDiseases(ownerId),

      dashboardRepository.countOngoingTreatments(ownerId),

    ]);

    const alerts = [];

    if (activeDiseaseCount > 0) {

      alerts.push({
        type: "ACTIVE_DISEASE",
        severity: "HIGH",
        count: activeDiseaseCount,
        message: `${activeDiseaseCount} active disease(s) require attention`,
      });

    }

    if (ongoingTreatmentCount > 0) {

      alerts.push({
        type: "ONGOING_TREATMENT",
        severity: "MEDIUM",
        count: ongoingTreatmentCount,
        message: `${ongoingTreatmentCount} treatment(s) are currently in progress`,
      });

    }

    return {
      totalAlerts: alerts.length,
      alerts,
    };

  },

  // =====================================================
  // GET DASHBOARD CHARTS
  // =====================================================

  async getDashboardCharts(ownerId: string) {

    const now = new Date();

    // Get start of last 6 months
    const startDate = new Date(
      now.getFullYear(),
      now.getMonth() - 5,
      1
    );

    // Get chart data
    const [
      monthlyVisits,
      monthlyHarvests,
      diseaseStatistics,
    ] = await Promise.all([

      dashboardRepository.findMonthlyVisits(
        ownerId,
        startDate
      ),

      dashboardRepository.findRecentHarvests(
        ownerId,
        startDate
      ),

      dashboardRepository.groupDiseasesByType(ownerId),

    ]);

    // -------------------------------------------------
    // MONTHLY VISIT STATISTICS
    // -------------------------------------------------

    const visitChart = new Map<string, number>();

    for (const visit of monthlyVisits) {

      const key =
        `${visit.visitDate.getFullYear()}-${String(
          visit.visitDate.getMonth() + 1
        ).padStart(2, "0")}`;

      visitChart.set(
        key,
        (visitChart.get(key) ?? 0) + 1
      );

    }

    // -------------------------------------------------
    // MONTHLY HONEY HARVEST STATISTICS
    // -------------------------------------------------

    const harvestChart = new Map<string, number>();

    for (const harvest of monthlyHarvests) {

      const key =
        `${harvest.harvestDate.getFullYear()}-${String(
          harvest.harvestDate.getMonth() + 1
        ).padStart(2, "0")}`;

      const amount =
        Number(harvest.amount) *
        (harvest.unit === "GRAM" ? 0.001 : 1);

      harvestChart.set(
        key,
        (harvestChart.get(key) ?? 0) + amount
      );

    }

    // -------------------------------------------------
    // BUILD LAST 6 MONTHS STATISTICS
    // -------------------------------------------------

    const monthlyStatistics = Array.from(
      { length: 6 },
      (_, index) => {

        const date = new Date(
          now.getFullYear(),
          now.getMonth() - (5 - index),
          1
        );

        const month =
          `${date.getFullYear()}-${String(
            date.getMonth() + 1
          ).padStart(2, "0")}`;

        return {

          month,

          honeyHarvest: Number(
            (harvestChart.get(month) ?? 0).toFixed(2)
          ),

          visits: visitChart.get(month) ?? 0,

        };

      }
    );

    // -------------------------------------------------
    // DISEASE STATISTICS
    // -------------------------------------------------

    const formattedDiseaseStatistics =
      diseaseStatistics.map((disease) => ({

        diseaseType: disease.diseaseType,

        count: disease._count.id,

      }));

    // -------------------------------------------------
    // RETURN CHART DATA
    // -------------------------------------------------

    return {

      monthlyStatistics,

      diseaseStatistics: formattedDiseaseStatistics,

    };

  },

};
