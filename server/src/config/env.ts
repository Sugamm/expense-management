import dotenv from "dotenv";

dotenv.config();

export function getEnv() {
  const NODE_ENV = process.env.NODE_ENV || "development";
  const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;
  const MONGO_URI = process.env.MONGO_URI || "";
  const JWT_ACCESS_SECRET = process.env.JWT_ACCESS_SECRET || process.env.JWT_SECRET || "";
  const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET || "";
  const ACCESS_TOKEN_TTL_MIN = process.env.ACCESS_TOKEN_TTL_MIN ? Number(process.env.ACCESS_TOKEN_TTL_MIN) : 15;
  const REFRESH_TOKEN_TTL_DAYS = process.env.REFRESH_TOKEN_TTL_DAYS ? Number(process.env.REFRESH_TOKEN_TTL_DAYS) : 7;
  const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:5173";

  if (!MONGO_URI) throw new Error("MONGO_URI is required");
  if (!JWT_ACCESS_SECRET) throw new Error("JWT_ACCESS_SECRET is required");
  if (!JWT_REFRESH_SECRET) throw new Error("JWT_REFRESH_SECRET is required");

  const isProd = NODE_ENV === "production";

  return { NODE_ENV, PORT, MONGO_URI, JWT_ACCESS_SECRET, JWT_REFRESH_SECRET, ACCESS_TOKEN_TTL_MIN, REFRESH_TOKEN_TTL_DAYS, CORS_ORIGIN, isProd } as const;
}
