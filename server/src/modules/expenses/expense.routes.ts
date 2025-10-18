import { Router } from "express";
import { requireAuth } from "../../middleware/auth.js";
import {
  createExpenseController,
  deleteExpenseController,
  listExpensesController,
  updateExpenseController
} from "./expense.controller.js";

export const expenseRouter = Router();

expenseRouter.use(requireAuth);

expenseRouter.get("/", listExpensesController);
expenseRouter.post("/", createExpenseController);
expenseRouter.put("/:id", updateExpenseController);
expenseRouter.delete("/:id", deleteExpenseController);
