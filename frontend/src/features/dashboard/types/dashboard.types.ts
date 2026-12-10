
export interface DashboardStatistics {
  apiaryCount: number;
  hiveCount: number;
  activeHiveCount: number;
  inactiveHiveCount: number;
  activeDiseaseCount: number;
  ongoingTreatmentCount: number;
  monthlyVisitCount: number;
  totalHarvest: number;
  harvestUnit: "KILOGRAM" | string;
}

export interface DashboardSummary {
  statistics: DashboardStatistics;
}

export interface DashboardSummaryResponse {
  message: string;
  dashboard: DashboardSummary;
}
