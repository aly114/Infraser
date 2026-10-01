import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { articles, formatDate, getArticle, latestArticles } from "@/lib/articles";
import { adSlots } from "@/lib/ads";
import { OG_DEFAULTS } from "@/lib/site";
import { AdUnit } from "@/components/AdUnit";
import { ArticleRow } from "@/components/ArticleRow";
import { ArrowLeftIcon } from "@/components/icons";

/** The in-article ad goes after this many paragraphs, on articles long enough to have more. */
const AD_AFTER_PARAGRAPHS = 3;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  const url = `/articole/${article.slug}`;
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: url },
    openGraph: {
      ...OG_DEFAULTS,
      type: "article",
      title: article.title,
      description: article.excerpt,
      url,
      publishedTime: article.date,
      authors: [article.author],
      tags: article.tags,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const showInlineAd = article.content.length > AD_AFTER_PARAGRAPHS;
  const more = latestArticles()
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2);

  return (
    <article>
      <header className="border-b border-rule">
        <div className="mx-auto max-w-3xl px-4 pb-12 pt-10 sm:px-6">
          <Link
            href="/articole"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-3 hover:text-ink"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            Toate articolele
          </Link>

          <ul className="mt-10 flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-[3px] border border-rule-strong px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-ink-3"
              >
                {tag}
              </li>
            ))}
          </ul>

          <h1 className="mt-5 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl">
            {article.title}
          </h1>
          <p className="mt-5 text-xl leading-relaxed text-ink-2">{article.excerpt}</p>
          <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-wider text-ink-3">
            <span>{article.author}</span>
            <span aria-hidden>·</span>
            <time dateTime={article.date}>{formatDate(article.date)}</time>
            <span aria-hidden>·</span>
            <span>{article.readingTime} de citit</span>
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="prose-road">
          {article.content.map((para, i) => (
            <Fragment key={i}>
              <p>{para}</p>
              {showInlineAd && i === AD_AFTER_PARAGRAPHS - 1 && <AdUnit slot={adSlots.article} />}
            </Fragment>
          ))}
        </div>
        <AdUnit slot={adSlots.article} className="mt-12" />
      </div>

      <section aria-labelledby="citeste-si" className="border-t border-rule bg-paper-raised">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 id="citeste-si" className="font-display text-3xl font-bold tracking-tight">
            Citește și
          </h2>
          <ul className="mt-6 border-t border-ink">
            {more.map((a) => (
              <ArticleRow key={a.slug} article={a} />
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
