import { Request, Response } from "express";
import { z } from "zod";
import { login, register } from "./auth.service.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

export const registerController = asyncHandler(async (req: Request, res: Response) => {
  const parsed = credentialsSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ errors: parsed.error.flatten() });
  const { email, password } = parsed.data;
  await register(email, password);
  return res.status(201).json({ message: "Registered" });
});

export const loginController = asyncHandler(async (req: Request, res: Response) => {
  const parsed = credentialsSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ errors: parsed.error.flatten() });
  const { email, password } = parsed.data;
  const tokens = await login(email, password);
  return res.json(tokens);
});
