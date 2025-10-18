import { NextFunction, Request, Response } from "express";
import { HttpError } from "../utils/errors.js";

export function notFoundHandler(_req: Request, res: Response) {
  res.status(404).json({ message: "Not found" });
}

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  // Basic classification
  if (err instanceof HttpError) {
    return res.status(err.status).json({ message: err.message });
  }

  const anyErr = err as any;
  const message = anyErr?.message || "Internal server error";
  const status = typeof anyErr?.status === "number" ? anyErr.status : 500;

  // eslint-disable-next-line no-console
  console.error("Unhandled error:", err);
  res.status(status).json({ message });
}
