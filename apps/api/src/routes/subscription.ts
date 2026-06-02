import { Router } from "express";
import type { SubscriptionStatus } from "@infraser/shared";
import { prisma } from "../db";
import { requireAuth, type AuthRequest } from "../auth";

export const subscriptionRouter = Router();

subscriptionRouter.get("/status", requireAuth, async (req: AuthRequest, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.userId } });
  const status: SubscriptionStatus = { isPremium: user?.isPremium ?? false };
  res.json(status);
});

/**
 * STUB checkout. Real payments belong here: create a Stripe Checkout Session,
 * return its URL, and flip `isPremium` from the Stripe webhook on success.
 * For now this immediately grants premium so the gated-content flow is testable
 * end-to-end without payment credentials.
 */
subscriptionRouter.post("/checkout", requireAuth, async (req: AuthRequest, res) => {
  const user = await prisma.user.update({
    where: { id: req.userId },
    data: { isPremium: true },
  });
  const status: SubscriptionStatus = { isPremium: user.isPremium };
  res.json(status);
});
