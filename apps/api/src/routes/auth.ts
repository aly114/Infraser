import { Router } from "express";
import { credentialsSchema, type AuthResponse, type PublicUser } from "@infraser/shared";
import { prisma } from "../db";
import { hashPassword, verifyPassword, signToken, requireAuth, type AuthRequest } from "../auth";

export const authRouter = Router();

function toPublicUser(user: { id: string; email: string; isPremium: boolean }): PublicUser {
  return { id: user.id, email: user.email, isPremium: user.isPremium };
}

authRouter.post("/register", async (req, res) => {
  const parsed = credentialsSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Invalid credentials." });
    return;
  }
  const { email, password } = parsed.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    res.status(409).json({ error: "An account with that email already exists." });
    return;
  }

  const user = await prisma.user.create({
    data: { email, passwordHash: await hashPassword(password) },
  });
  const response: AuthResponse = { token: signToken(user.id), user: toPublicUser(user) };
  res.status(201).json(response);
});

authRouter.post("/login", async (req, res) => {
  const parsed = credentialsSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid credentials." });
    return;
  }
  const { email, password } = parsed.data;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    res.status(401).json({ error: "Incorrect email or password." });
    return;
  }
  const response: AuthResponse = { token: signToken(user.id), user: toPublicUser(user) };
  res.json(response);
});

authRouter.get("/me", requireAuth, async (req: AuthRequest, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.userId } });
  if (!user) {
    res.status(404).json({ error: "User not found." });
    return;
  }
  res.json(toPublicUser(user));
});
