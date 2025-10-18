import mongoose, { Schema, Document } from "mongoose";

export interface CategoryDoc extends Document {
  name: string;
  userId: string; // owner
}

const categorySchema = new Schema<CategoryDoc>(
  {
    name: { type: String, required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true }
  },
  { timestamps: true }
);

export const Category = mongoose.model<CategoryDoc>("Category", categorySchema);
