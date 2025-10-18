import { Request, Response } from "express";
import { z } from "zod";
import { createExpenseSchema, updateExpenseSchema } from "./expense.validators.js";
import { createExpense, deleteExpense, listExpenses, updateExpense } from "./expense.service.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

export const listExpensesController = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id;
  const items = await listExpenses(userId);
  res.json(items);
});

export const createExpenseController = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id;
  const parsed = createExpenseSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ errors: parsed.error.flatten() });
  const created = await createExpense(userId, parsed.data);
  res.status(201).json(created);
});

export const updateExpenseController = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id;
  const { id } = req.params;
  const parsed = updateExpenseSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ errors: parsed.error.flatten() });
  const updated = await updateExpense(userId, id, parsed.data);
  if (!updated) return res.status(404).json({ message: "Not found" });
  res.json(updated);
});

export const deleteExpenseController = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id;
  const { id } = req.params;
  const deleted = await deleteExpense(userId, id);
  if (!deleted) return res.status(404).json({ message: "Not found" });
  res.json({ ok: true });
});
