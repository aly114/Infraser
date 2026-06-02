import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { isLocked } from "@/lib/access";
import type { AccessTier } from "@/lib/schemas";

export default async function ResourcePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = await prisma.resource.findUnique({ where: { slug } });
  if (!resource) notFound();

  const user = await getCurrentUser();
  const locked = isLocked(resource.tier as AccessTier, user?.isPremium ?? false);

  if (locked) {
    return (
      <div className="mx-auto max-w-md rounded-xl border border-slate-800 bg-slate-900/40 p-6 text-center">
        <h1 className="text-2xl font-semibold">Conținut premium 🔒</h1>
        <p className="mt-2 text-slate-400">
          Acest material face parte din abonamentul Infraser Premium.
        </p>
        <Link
          href={user ? "/account" : "/login"}
          className="mt-4 inline-block rounded-md bg-sky-500 px-4 py-2 font-semibold text-slate-950 hover:bg-sky-400"
        >
          {user ? "Activează Premium" : "Autentifică-te pentru a continua"}
        </Link>
      </div>
    );
  }

  return (
    <article className="space-y-4">
      <Link href="/" className="text-sm text-sky-400 hover:underline">
        ← Înapoi
      </Link>
      <h1 className="text-3xl font-bold">{resource.title}</h1>
      <p className="text-slate-400">{resource.summary}</p>
      <div className="whitespace-pre-wrap leading-relaxed text-slate-200">{resource.body}</div>
    </article>
  );
}
