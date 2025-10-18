import { Request, Response } from "express";
import { Expense } from "../expenses/expense.model.js";
import { Types, PipelineStage } from "mongoose";
import { asyncHandler } from "../../utils/asyncHandler.js";

export const monthlySummaryController = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id as string;
  const year = Number(req.query.year);
  const month = Number(req.query.month);
  if (!year || !month) return res.status(400).json({ message: "year and month required" });

  const start = new Date(year, month - 1, 1);
  const end = new Date(year, month, 1);

  const userObjectId = new Types.ObjectId(userId);

  const pipeline: PipelineStage[] = [
    { $match: { userId: userObjectId, date: { $gte: start, $lt: end } } },
    { $lookup: { from: "categories", localField: "categoryId", foreignField: "_id", as: "category" } },
    { $unwind: "$category" },
    { $group: { _id: "$category._id", category: { $first: "$category.name" }, total: { $sum: "$amount" } } },
    { $sort: { total: -1 } }
  ];

  const byCategory = await Expense.aggregate(pipeline);
  const monthlyTotal = byCategory.reduce((sum, c) => sum + c.total, 0);
  res.json({ byCategory, monthlyTotal });
});
