import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  type Resource,
  getPathStep,
  getRelated,
  getResource,
  getSection,
  resourceCode,
  resources,
} from "@/lib/content";
import { isLocked } from "@/lib/access";
import { catalogueHref } from "@/lib/catalogue";
import { OG_DEFAULTS } from "@/lib/site";
import { ResourceCard } from "@/components/ResourceCard";
import { ArrowIcon, ArrowLeftIcon, ClockIcon, LockIcon, TypeSign } from "@/components/icons";
import { Kicker, LevelMeter, TierBadge, button } from "@/components/ui";

export function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) return {};
  const url = `/r/${resource.slug}`;
  return {
    title: resource.title,
    description: resource.summary,
    alternates: { canonical: url },
    openGraph: { ...OG_DEFAULTS, title: resource.title, description: resource.summary, url },
  };
}

export default async function ResourcePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) notFound();

  const section = getSection(resource.type);
  const code = resourceCode(resource);
  // Frontend-only build: there is no signed-in subscriber, so premium stays locked.
  const locked = isLocked(resource.tier, false);
  const step = getPathStep(resource.slug);

  return (
    <article>
      <header className="border-b border-rule">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6">
          <nav aria-label="Navigare ierarhică">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-3">
              <li><Link href="/catalog" className="hover:text-ink">Catalog</Link></li>
              <li aria-hidden>/</li>
              <li><Link href={catalogueHref({ type: resource.type })} className="hover:text-ink">{section.label}</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-ink">{code}</li>
            </ol>
          </nav>

          <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-start">
            <TypeSign type={resource.type} className="h-16 w-16 shrink-0" />
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-wider text-ink-3">
                {code} · {section.singular}
              </p>
              <h1 className="mt-3 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl">
                {resource.title}
              </h1>
              <p className="mt-5 text-xl leading-relaxed text-ink-2">{resource.summary}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_18rem] lg:gap-16">
        <div className="min-w-0">
          {locked ? (
            <Paywall resource={resource} />
          ) : (
            <div className="prose-road max-w-[68ch]">
              {resource.body.split(/\n{2,}/).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          )}
          {step && <PathNav step={step} />}
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <dl className="rounded-[4px] border border-ink bg-paper-raised text-sm">
            <p className="border-b border-ink px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider">
              Fișa materialului
            </p>
            {[
              ["Cod", <span key="c" className="font-mono">{code}</span>],
              ["Tip", section.singular],
              ["Nivel", <LevelMeter key="l" level={resource.level} />],
              ["Durată", (
                <span key="d" className="inline-flex items-center gap-1.5">
                  <ClockIcon className="h-4 w-4" />
                  {resource.duration}
                </span>
              )],
              ["Acces", <TierBadge key="a" tier={resource.tier} />],
            ].map(([term, value]) => (
              <div key={term as string} className="flex items-center justify-between gap-4 border-b border-rule px-4 py-3 last:border-b-0">
                <dt className="font-mono text-xs uppercase tracking-wider text-ink-3">{term}</dt>
                <dd className="text-right font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <section aria-labelledby="similare" className="border-t border-rule bg-paper-raised">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 id="similare" className="font-display text-3xl font-bold tracking-tight">
            Mai departe în catalog
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {getRelated(resource, 3).map((r) => (
              <ResourceCard key={r.slug} resource={r} />
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}

/**
 * Premium content is not rendered at all. Premium is not on sale yet, so the
 * paywall says so plainly and points to free material instead of a dead end.
 */
function Paywall({ resource }: { resource: Resource }) {
  const freeAlternatives = getRelated(resource, resources.length)
    .filter((r) => r.tier === "free")
    .slice(0, 3);

  return (
    <div className="rounded-[4px] border border-ink bg-paper-raised">
      <div className="flex flex-col gap-4 border-b border-rule p-6 sm:flex-row sm:p-8">
        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[4px] bg-signal text-on-signal">
          <LockIcon className="h-6 w-6" />
        </span>
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight">Material Premium</h2>
          <p className="mt-2 leading-relaxed text-ink-2">
            Acest material face parte din Infraser Premium, care se lansează în curând. Până atunci,
            materialele gratuite sunt complete și se deschid fără cont.
          </p>
        </div>
      </div>
      <div className="p-6 sm:p-8">
        <Kicker>Continuă cu un material gratuit</Kicker>
        <ul className="mt-3 divide-y divide-rule">
          {freeAlternatives.map((r) => (
            <li key={r.slug}>
              <Link href={`/r/${r.slug}`} className="group flex items-center justify-between gap-4 py-3.5">
                <span>
                  <span className="mr-2 font-mono text-xs text-ink-3">{resourceCode(r)}</span>
                  <span className="font-semibold group-hover:underline group-hover:decoration-signal group-hover:decoration-[3px] group-hover:underline-offset-4">
                    {r.title}
                  </span>
                </span>
                <ArrowIcon className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/#preturi" className={`${button.secondary} mt-6`}>
          Despre Premium
        </Link>
      </div>
    </div>
  );
}

function PathNav({ step }: { step: NonNullable<ReturnType<typeof getPathStep>> }) {
  return (
    <nav aria-label="Traseu recomandat" className="mt-12 rounded-[4px] border border-rule">
      <div className="flex items-center justify-between gap-4 border-b border-rule px-5 py-3">
        <p className="font-mono text-xs uppercase tracking-wider text-ink-3">
          Traseu recomandat · oprirea {step.index + 1} din {step.total}
        </p>
        <span className="flex gap-1" aria-hidden>
          {Array.from({ length: step.total }, (_, i) => (
            <span key={i} className={`h-1.5 w-5 ${i <= step.index ? "bg-signal" : "bg-rule"}`} />
          ))}
        </span>
      </div>
      <div className="grid divide-y divide-rule sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        {step.prev ? (
          <Link href={`/r/${step.prev.slug}`} className="group flex flex-col gap-1 p-5 hover:bg-paper-raised">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-ink-3">
              <ArrowLeftIcon className="h-3.5 w-3.5" /> Anterior
            </span>
            <span className="font-semibold">{step.prev.title}</span>
          </Link>
        ) : (
          <Link href="/#traseu" className="flex flex-col gap-1 p-5 hover:bg-paper-raised">
            <span className="font-mono text-xs uppercase tracking-wider text-ink-3">Începutul traseului</span>
            <span className="font-semibold">Vezi toate opririle</span>
          </Link>
        )}
        {step.next ? (
          <Link href={`/r/${step.next.slug}`} className="group flex flex-col gap-1 p-5 text-right hover:bg-paper-raised">
            <span className="inline-flex items-center justify-end gap-1.5 font-mono text-xs uppercase tracking-wider text-ink-3">
              Următorul <ArrowIcon className="h-3.5 w-3.5" />
            </span>
            <span className="font-semibold">{step.next.title}</span>
          </Link>
        ) : (
          <Link href="/catalog" className="flex flex-col gap-1 p-5 text-right hover:bg-paper-raised">
            <span className="font-mono text-xs uppercase tracking-wider text-ink-3">Capătul traseului</span>
            <span className="font-semibold">Explorează tot catalogul</span>
          </Link>
        )}
      </div>
    </nav>
  );
}
