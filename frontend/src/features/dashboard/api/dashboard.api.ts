
import api from "../../../lib/axios";
import type {
  DashboardSummaryResponse,
  DashboardStatistics,
} from "../types/dashboard.types";

export const getDashboardSummary = async (): Promise<DashboardStatistics> => {
  const response = await api.get<DashboardSummaryResponse>(
    "/dashboard/summary"
  );

  return response.data.dashboard.statistics;
};
