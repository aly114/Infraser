import Link from "next/link";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { isLocked } from "@/lib/access";
import { RESOURCE_SECTIONS, type AccessTier } from "@/lib/schemas";

export default async function Home() {
  const user = await getCurrentUser();
  const isPremium = user?.isPremium ?? false;
  const resources = await prisma.resource.findMany({ orderBy: { createdAt: "asc" } });

  return (
    <div className="space-y-10">
      <section className="space-y-2">
        <h1 className="text-3xl font-bold">Învață meseria, de la zero la primul proiect</h1>
        <p className="text-slate-400">
          Cursuri, trucuri din teren și normative explicate pe înțelesul inginerilor debutanți.
        </p>
      </section>

      {RESOURCE_SECTIONS.map(({ type, label }) => {
        const items = resources.filter((r) => r.type === type);
        if (items.length === 0) return null;
        return (
          <section key={type} className="space-y-3">
            <h2 className="text-xl font-semibold">{label}</h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {items.map((r) => {
                const locked = isLocked(r.tier as AccessTier, isPremium);
                return (
                  <li key={r.id}>
                    <Link
                      href={`/r/${r.slug}`}
                      className="block h-full rounded-xl border border-slate-800 bg-slate-900/40 p-4 transition hover:border-sky-500"
                    >
                      <h3 className="font-medium">
                        {r.title}{" "}
                        {locked && <span className="text-xs text-sky-400">🔒 Premium</span>}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">{r.summary}</p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
