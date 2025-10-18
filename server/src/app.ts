import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import { authRouter } from "./modules/auth/auth.routes.js";
import { categoryRouter } from "./modules/categories/category.routes.js";
import { expenseRouter } from "./modules/expenses/expense.routes.js";
import { summaryRouter } from "./modules/summary/summary.routes.js";
import { errorHandler, notFoundHandler } from "./middleware/error.js";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Rate limit only for auth endpoints
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use("/api/auth", authLimiter, authRouter);

app.use("/api/categories", categoryRouter);
app.use("/api/expenses", expenseRouter);
app.use("/api/summary", summaryRouter);

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

// 404 and error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
