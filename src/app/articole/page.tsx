import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, latestArticles } from "@/lib/articles";
import { adSlots } from "@/lib/ads";
import { OG_DEFAULTS } from "@/lib/site";
import { ArticleRow } from "@/components/ArticleRow";
import { AdUnit } from "@/components/AdUnit";
import { ArrowIcon } from "@/components/icons";
import { Kicker, PageHeader } from "@/components/ui";

const description =
  "Articole despre infrastructură rutieră: cum se construiesc drumurile, normative, carieră și mai mult.";

export const metadata: Metadata = {
  title: "Articole",
  description,
  alternates: { canonical: "/articole" },
  openGraph: { ...OG_DEFAULTS, title: "Articole · Infraser", description, url: "/articole" },
};

export default function ArticlesPage() {
  const [featured, ...rest] = latestArticles();

  return (
    <>
      <PageHeader kicker="Articole" title="Articole">
        Despre drumuri, autostrăzi și meseria de inginer — explicat pe înțelesul tuturor. Gratuit,
        fără cont.
      </PageHeader>

      <div className="mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6">
        <Link
          href={`/articole/${featured.slug}`}
          className="group grid gap-8 rounded-[4px] border border-ink bg-paper-raised p-6 transition-shadow hover:shadow-[6px_6px_0_0_var(--ink)] sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end"
        >
          <div>
            <Kicker>
              Cel mai recent · <time dateTime={featured.date}>{formatDate(featured.date)}</time>
            </Kicker>
            <h2 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
              {featured.title}
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-2">{featured.excerpt}</p>
            <p className="mt-6 font-mono text-xs uppercase tracking-wider text-ink-3">
              {featured.tags.join(" · ")} · {featured.readingTime}
            </p>
          </div>
          <span className="inline-flex items-center gap-2 font-semibold">
            Citește articolul
            <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>

        <AdUnit slot={adSlots.list} className="mt-10" />

        <ul className="mt-10 border-t border-ink">
          {rest.map((article) => (
            <ArticleRow key={article.slug} article={article} />
          ))}
        </ul>
      </div>
    </>
  );
}
