import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import type { NextFunction, Request, Response } from "express";
import { env } from "./env";

export interface AuthRequest extends Request {
  userId?: string;
}

const TOKEN_TTL = "7d";

export function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 10);
}

export function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export function signToken(userId: string): string {
  return jwt.sign({ sub: userId }, env.JWT_SECRET, { expiresIn: TOKEN_TTL });
}

function readUserId(req: Request): string | undefined {
  const header = req.header("authorization");
  if (!header?.startsWith("Bearer ")) return undefined;
  try {
    const payload = jwt.verify(header.slice(7), env.JWT_SECRET);
    return typeof payload === "object" && typeof payload.sub === "string" ? payload.sub : undefined;
  } catch {
    return undefined;
  }
}

/** Populates `req.userId` when a valid token is present; never rejects. */
export function optionalAuth(req: AuthRequest, _res: Response, next: NextFunction): void {
  req.userId = readUserId(req);
  next();
}

/** Rejects with 401 unless a valid token is present. */
export function requireAuth(req: AuthRequest, res: Response, next: NextFunction): void {
  const userId = readUserId(req);
  if (!userId) {
    res.status(401).json({ error: "Authentication required." });
    return;
  }
  req.userId = userId;
  next();
}
