import { Router } from "express";
import {
  listResourcesQuerySchema,
  resourceTypeSchema,
  accessTierSchema,
  type ResourceSummary,
  type ResourceDetail,
} from "@infraser/shared";
import { prisma } from "../db";
import { optionalAuth, type AuthRequest } from "../auth";
import { isLocked } from "../access";

export const resourcesRouter = Router();

async function isPremiumUser(userId: string | undefined): Promise<boolean> {
  if (!userId) return false;
  const user = await prisma.user.findUnique({ where: { id: userId } });
  return user?.isPremium ?? false;
}

type ResourceRow = {
  id: string;
  slug: string;
  type: string;
  tier: string;
  title: string;
  summary: string;
  body: string;
};

function toSummary(row: ResourceRow, premium: boolean): ResourceSummary {
  const tier = accessTierSchema.parse(row.tier);
  return {
    id: row.id,
    slug: row.slug,
    type: resourceTypeSchema.parse(row.type),
    tier,
    title: row.title,
    summary: row.summary,
    locked: isLocked(tier, premium),
  };
}

resourcesRouter.get("/", optionalAuth, async (req: AuthRequest, res) => {
  const parsed = listResourcesQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid query." });
    return;
  }

  const premium = await isPremiumUser(req.userId);
  const rows = await prisma.resource.findMany({
    where: parsed.data.type ? { type: parsed.data.type } : undefined,
    orderBy: { createdAt: "asc" },
  });
  res.json(rows.map((row) => toSummary(row, premium)));
});

resourcesRouter.get("/:slug", optionalAuth, async (req: AuthRequest, res) => {
  const row = await prisma.resource.findUnique({ where: { slug: req.params.slug } });
  if (!row) {
    res.status(404).json({ error: "Resource not found." });
    return;
  }

  const premium = await isPremiumUser(req.userId);
  const summary = toSummary(row, premium);
  if (summary.locked) {
    // Never send the body for locked content; tell the client to upgrade.
    res.status(403).json({ error: "This content requires a premium subscription." });
    return;
  }

  const detail: ResourceDetail = { ...summary, body: row.body };
  res.json(detail);
});
