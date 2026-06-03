import Link from "next/link";
import { notFound } from "next/navigation";
import { getResource, resources } from "@/lib/content";
import { isLocked } from "@/lib/access";
import { TYPE_ICON, LockIcon } from "@/components/icons";

export function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const resource = getResource(slug);
  return { title: resource ? `${resource.title} — Infraser` : "Infraser" };
}

export default async function ResourcePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) notFound();

  const Icon = TYPE_ICON[resource.type];
  const locked = isLocked(resource.tier, false);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link href="/#catalog" className="text-sm text-signal-400 hover:underline">
        ← Înapoi la catalog
      </Link>

      <div className="mt-6 flex items-center gap-3 text-sm text-slate-400">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-signal-400">
          <Icon className="h-5 w-5" />
        </span>
        <span>{resource.level}</span>
        <span className="h-1 w-1 rounded-full bg-slate-600" />
        <span>{resource.duration}</span>
      </div>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {resource.title}
      </h1>
      <p className="mt-3 text-lg text-slate-300">{resource.summary}</p>

      <div className="my-8 road-line" />

      {locked ? (
        <Paywall />
      ) : (
        <div className="whitespace-pre-wrap text-[15px] leading-8 text-slate-200">
          {resource.body}
        </div>
      )}
    </article>
  );
}

function Paywall() {
  return (
    <div className="rounded-2xl border border-signal-400/40 bg-gradient-to-b from-signal-400/10 to-transparent p-8 text-center">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-signal-400/15 text-signal-400">
        <LockIcon className="h-6 w-6" />
      </span>
      <h2 className="mt-4 text-xl font-bold text-white">Conținut premium</h2>
      <p className="mx-auto mt-2 max-w-md text-slate-400">
        Acest material face parte din abonamentul Infraser Premium. Deblochează toate cursurile,
        trucurile și normativele.
      </p>
      <Link
        href="/#preturi"
        className="mt-6 inline-block rounded-lg bg-signal-400 px-6 py-3 text-sm font-semibold text-asphalt-950 transition hover:bg-signal-500"
      >
        Vezi planurile
      </Link>
    </div>
  );
}
