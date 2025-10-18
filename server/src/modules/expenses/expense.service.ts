import { Expense } from "./expense.model.js";

export async function listExpenses(userId: string) {
  return Expense.find({ userId }).sort({ date: -1, createdAt: -1 });
}

export async function createExpense(userId: string, data: any) {
  return Expense.create({ ...data, userId });
}

export async function updateExpense(userId: string, id: string, data: any) {
  return Expense.findOneAndUpdate({ _id: id, userId }, data, { new: true });
}

export async function deleteExpense(userId: string, id: string) {
  return Expense.findOneAndDelete({ _id: id, userId });
}
