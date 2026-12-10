import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger.js";

import authRoutes from "./modules/auth/auth.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";

import apiaryRoutes from "./modules/apiary/apiary.routes.js";
import hiveRoutes from "./modules/hive/hive.routes.js";
import hiveFrameRoutes from "./modules/hive-frame/hive-frame.routes.js";
import queenRoutes from "./modules/queen/queen.routes.js";
import hiveVisitRoutes from "./modules/hive-visit/hive-visit.routes.js";
import diseaseRoutes from "./modules/disease/disease.routes.js";
import feedingRoutes from "./modules/feeding/feeding-routes.js";
import diseasePhotoRoutes from "./modules/disease-photo/disease-photo.routes.js";
import treatmentRoutes from "./modules/treatment/treatment.routes.js";
import honeyHarvestRoutes from "./modules/honey-harvest/honey-harvest.routes.js";
import dashboardRoutes from "./modules/dashboard/dashboard.routes.js";
import userRoutes from "./modules/user/user.routes.js";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "BeeOne API is running"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/apiaries", apiaryRoutes);
app.use("/api", hiveRoutes);
app.use("/api", hiveFrameRoutes);
app.use("/api", queenRoutes);
app.use("/api", hiveVisitRoutes);
app.use("/api", diseaseRoutes);
app.use("/api", feedingRoutes);
app.use("/api", diseasePhotoRoutes);
app.use("/api", treatmentRoutes);
app.use("/api", honeyHarvestRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.use("/api-docs",swaggerUi.serve,swaggerUi.setup(swaggerSpec));

app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: "Route not found",
  });
});
app.use(errorHandler);
export default app;