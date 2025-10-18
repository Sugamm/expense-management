import bcrypt from "bcryptjs";
import { User } from "../users/user.model.js";
import { signAccessToken } from "../../utils/jwt.js";

export async function register(email: string, password: string) {
  const existing = await User.findOne({ email });
  if (existing) throw new Error("Email already in use");
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ email, passwordHash });
  return user;
}

export async function login(email: string, password: string) {
  const user = await User.findOne({ email });
  if (!user) throw new Error("Invalid credentials");
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) throw new Error("Invalid credentials");

  const accessToken = signAccessToken({ userId: user.id });
  return { accessToken };
}
