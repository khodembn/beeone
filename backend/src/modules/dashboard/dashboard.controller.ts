
import type {
  Request,
  Response,
  NextFunction,
} from "express";

import { dashboardService } from "./dashboard.service.js";

export const dashboardController = {

  // =====================================================
  // GET DASHBOARD SUMMARY
  // =====================================================

  async getDashboardSummary(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;

      const dashboard =
        await dashboardService.getDashboardSummary(userId);

      return res.status(200).json({
        message: "Dashboard summary retrieved successfully",
        dashboard,
      });
    } catch (error) {
      next(error);
    }
  },

  // =====================================================
  // GET DASHBOARD ACTIVITIES
  // =====================================================

  async getDashboardActivities(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;

      const activities =
        await dashboardService.getDashboardActivities(userId);

      return res.status(200).json({
        message: "Dashboard activities retrieved successfully",
        activities,
      });
    } catch (error) {
      next(error);
    }
  },

  // =====================================================
  // GET DASHBOARD ALERTS
  // =====================================================

  async getDashboardAlerts(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;

      const alerts =
        await dashboardService.getDashboardAlerts(userId);

      return res.status(200).json({
        message: "Dashboard alerts retrieved successfully",
        alerts,
      });
    } catch (error) {
      next(error);
    }
  },

  // =====================================================
  // GET DASHBOARD CHARTS
  // =====================================================

  async getDashboardCharts(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = req.user!.userId;

      const charts =
        await dashboardService.getDashboardCharts(userId);

      return res.status(200).json({
        message: "Dashboard charts retrieved successfully",
        charts,
      });
    } catch (error) {
      next(error);
    }
  },

};
