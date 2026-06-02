import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { credentialsSchema } from "@/lib/schemas";
import {
  SESSION_COOKIE,
  hashPassword,
  signToken,
  toPublicUser,
  sessionCookieOptions,
} from "@/lib/auth";
import { triggerAutomation } from "@/lib/n8n";

export async function POST(req: Request) {
  const parsed = credentialsSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Date invalide." },
      { status: 400 },
    );
  }
  const { email, password } = parsed.data;

  if (await prisma.user.findUnique({ where: { email } })) {
    return NextResponse.json({ error: "Există deja un cont cu acest email." }, { status: 409 });
  }

  const user = await prisma.user.create({
    data: { email, passwordHash: await hashPassword(password) },
  });

  await triggerAutomation("user.registered", { userId: user.id, email: user.email });

  const res = NextResponse.json({ user: toPublicUser(user) }, { status: 201 });
  res.cookies.set(SESSION_COOKIE, signToken(user.id), sessionCookieOptions());
  return res;
}
