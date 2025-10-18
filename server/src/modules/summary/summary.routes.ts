import { Router } from "express";
import { requireAuth } from "../../middleware/auth.js";
import { monthlySummaryController } from "./summary.controller.js";

export const summaryRouter = Router();

summaryRouter.use(requireAuth);

summaryRouter.get("/month", monthlySummaryController);
