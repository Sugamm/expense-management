import { Request, Response } from "express";
import { Category } from "./category.model.js";

export async function listCategoriesController(req: Request, res: Response) {
  const userId = (req as any).user.id;
  const categories = await Category.find({ userId }).sort({ name: 1 });
  res.json(categories);
}

export async function createCategoryController(req: Request, res: Response) {
  const userId = (req as any).user.id;
  const { name } = req.body || {};
  if (!name) return res.status(400).json({ message: "name required" });
  const created = await Category.create({ name, userId });
  res.status(201).json(created);
}

export async function updateCategoryController(req: Request, res: Response) {
  const userId = (req as any).user.id;
  const { id } = req.params;
  const { name } = req.body || {};
  const updated = await Category.findOneAndUpdate({ _id: id, userId }, { name }, { new: true });
  if (!updated) return res.status(404).json({ message: "Not found" });
  res.json(updated);
}

export async function deleteCategoryController(req: Request, res: Response) {
  const userId = (req as any).user.id;
  const { id } = req.params;
  const deleted = await Category.findOneAndDelete({ _id: id, userId });
  if (!deleted) return res.status(404).json({ message: "Not found" });
  res.json({ ok: true });
}
