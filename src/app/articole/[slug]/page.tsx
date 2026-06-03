import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { articles, getArticle, formatDate } from "@/lib/articles";
import { AdUnit } from "@/components/AdUnit";
import { adSlots } from "@/lib/ads";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Infraser" };
  return { title: `${article.title} — Infraser`, description: article.excerpt };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  // Insert an in-article ad after the 2nd paragraph (only on longer articles).
  const adAfter = article.content.length > 3 ? 2 : -1;

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link href="/articole" className="text-sm text-signal-400 hover:underline">
        ← Toate articolele
      </Link>

      <div className="mt-6 flex flex-wrap gap-2">
        {article.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-slate-400">
            {tag}
          </span>
        ))}
      </div>

      <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
        {article.title}
      </h1>
      <div className="mt-3 flex items-center gap-3 text-sm text-slate-500">
        <span>{article.author}</span>
        <span className="h-1 w-1 rounded-full bg-slate-600" />
        <span>{formatDate(article.date)}</span>
        <span className="h-1 w-1 rounded-full bg-slate-600" />
        <span>{article.readingTime}</span>
      </div>

      <div className="my-8 road-line" />

      <div className="space-y-5 text-[15px] leading-8 text-slate-200">
        {article.content.map((para, i) => (
          <Fragment key={i}>
            <p>{para}</p>
            {i === adAfter && <AdUnit slot={adSlots.article} className="my-8" />}
          </Fragment>
        ))}
      </div>

      <div className="mt-10">
        <AdUnit slot={adSlots.article} />
      </div>
    </article>
  );
}
