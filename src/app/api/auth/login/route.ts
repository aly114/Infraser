import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { credentialsSchema } from "@/lib/schemas";
import {
  SESSION_COOKIE,
  verifyPassword,
  signToken,
  toPublicUser,
  sessionCookieOptions,
} from "@/lib/auth";

export async function POST(req: Request) {
  const parsed = credentialsSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Date invalide." }, { status: 400 });
  }
  const { email, password } = parsed.data;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return NextResponse.json({ error: "Email sau parolă incorecte." }, { status: 401 });
  }

  const res = NextResponse.json({ user: toPublicUser(user) });
  res.cookies.set(SESSION_COOKIE, signToken(user.id), sessionCookieOptions());
  return res;
}
