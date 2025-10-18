import mongoose, { Schema, Document, Types } from "mongoose";

export interface CategoryDoc extends Document {
  name: string;
  userId: Types.ObjectId; // owner
}

const categorySchema = new Schema<CategoryDoc>(
  {
    name: { type: String, required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true }
  },
  { timestamps: true }
);

export const Category = mongoose.model<CategoryDoc>("Category", categorySchema);
