import { z } from "zod";

const objectId = z.string().regex(/^[a-f\d]{24}$/i, { message: "Invalid ObjectId" });

export const createExpenseSchema = z.object({
  amount: z.number().positive(),
  categoryId: objectId,
  date: z.string().or(z.date()).transform((v) => new Date(v as any)),
  note: z.string().optional()
});

export const updateExpenseSchema = z.object({
  amount: z.number().positive().optional(),
  categoryId: objectId.optional(),
  date: z.union([z.string(), z.date()]).transform((v) => (v ? new Date(v as any) : (v as any))).optional(),
  note: z.string().optional()
});
