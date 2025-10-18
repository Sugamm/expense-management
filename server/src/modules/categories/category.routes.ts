import { Router } from "express";
import { requireAuth } from "../../middleware/auth.js";
import { Category } from "./category.model.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

export const categoryRouter = Router();

categoryRouter.use(requireAuth);

categoryRouter.get("/", asyncHandler(async (req, res) => {
  const userId = (req as any).user.id;
  const categories = await Category.find({ userId }).sort({ name: 1 });
  res.json(categories);
}));

categoryRouter.post("/", asyncHandler(async (req, res) => {
  const userId = (req as any).user.id;
  const { name } = req.body || {};
  if (!name) return res.status(400).json({ message: "name required" });
  const created = await Category.create({ name, userId });
  res.status(201).json(created);
}));

categoryRouter.put("/:id", asyncHandler(async (req, res) => {
  const userId = (req as any).user.id;
  const { name } = req.body || {};
  const { id } = req.params;
  const updated = await Category.findOneAndUpdate({ _id: id, userId }, { name }, { new: true });
  if (!updated) return res.status(404).json({ message: "Not found" });
  res.json(updated);
}));

categoryRouter.delete("/:id", asyncHandler(async (req, res) => {
  const userId = (req as any).user.id;
  const { id } = req.params;
  const deleted = await Category.findOneAndDelete({ _id: id, userId });
  if (!deleted) return res.status(404).json({ message: "Not found" });
  res.json({ ok: true });
}));
