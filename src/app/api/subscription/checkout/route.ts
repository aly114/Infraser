import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { triggerAutomation } from "@/lib/n8n";

/**
 * STUB checkout. Real payments belong here: create a Stripe Checkout Session,
 * return its URL, and flip `isPremium` from the Stripe webhook on success.
 * For now this grants premium immediately so the gated-content flow works
 * end-to-end, and notifies n8n so an onboarding automation can run.
 */
export async function POST() {
  const current = await getCurrentUser();
  if (!current) {
    return NextResponse.json({ error: "Autentificare necesară." }, { status: 401 });
  }

  const user = await prisma.user.update({
    where: { id: current.id },
    data: { isPremium: true },
  });

  await triggerAutomation("subscription.activated", { userId: user.id, email: user.email });

  return NextResponse.json({ isPremium: user.isPremium });
}
