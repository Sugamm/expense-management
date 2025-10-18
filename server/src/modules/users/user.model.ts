import mongoose, { Schema, Document } from "mongoose";

export interface UserDoc extends Document {
  email: string;
  passwordHash: string;
}

const userSchema = new Schema<UserDoc>(
  {
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true }
  },
  { timestamps: true }
);

export const User = mongoose.model<UserDoc>("User", userSchema);
