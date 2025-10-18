import mongoose, { Schema, Document } from "mongoose";

export interface ExpenseDoc extends Document {
  userId: string;
  categoryId: string;
  amount: number;
  date: Date;
  note?: string;
}

const expenseSchema = new Schema<ExpenseDoc>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    categoryId: { type: Schema.Types.ObjectId, ref: "Category", required: true, index: true },
    amount: { type: Number, required: true },
    date: { type: Date, required: true },
    note: { type: String }
  },
  { timestamps: true }
);

export const Expense = mongoose.model<ExpenseDoc>("Expense", expenseSchema);
