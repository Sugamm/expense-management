import bcrypt from "bcryptjs";
import { User } from "../users/user.model.js";
import { signAccessToken } from "../../utils/jwt.js";
import { Category } from "../categories/category.model.js";

export async function register(email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase();
  const existing = await User.findOne({ email: normalizedEmail });
  if (existing) throw new Error("Email already in use");
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ email: normalizedEmail, passwordHash });

  // Seed default categories for this user
  const defaults = ["Food", "Rent", "Transport", "Utilities", "Misc"];
  await Category.insertMany(defaults.map((name) => ({ name, userId: user._id })));

  return user;
}

export async function login(email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail });
  if (!user) throw new Error("Invalid credentials");
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) throw new Error("Invalid credentials");

  const accessToken = signAccessToken({ userId: user.id });
  return { accessToken };
}
