import Link from "next/link";
import type { Article } from "@/lib/articles";
import { formatDate } from "@/lib/articles";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/articole/${article.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-white/10 bg-asphalt-900 p-5 transition hover:-translate-y-0.5 hover:border-signal-400/50 hover:bg-asphalt-800"
    >
      <div className="flex flex-wrap gap-2">
        {article.tags.slice(0, 2).map((tag) => (
          <span key={tag} className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-slate-400">
            {tag}
          </span>
        ))}
      </div>
      <h3 className="mt-3 text-base font-semibold text-white group-hover:text-signal-400">
        {article.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{article.excerpt}</p>
      <div className="mt-4 flex items-center gap-3 text-xs text-slate-500">
        <span>{formatDate(article.date)}</span>
        <span className="h-1 w-1 rounded-full bg-slate-600" />
        <span>{article.readingTime}</span>
      </div>
    </Link>
  );
}
