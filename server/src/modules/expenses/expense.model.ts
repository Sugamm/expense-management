import mongoose, { Schema, Document, Types } from "mongoose";

export interface ExpenseDoc extends Document {
  userId: Types.ObjectId;
  categoryId: Types.ObjectId;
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
