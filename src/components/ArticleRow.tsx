import Link from "next/link";
import type { Article } from "@/lib/articles";
import { formatDate } from "@/lib/articles";
import { ArrowIcon } from "./icons";

/** One article as an editorial list row: date · title + excerpt · reading time. */
export function ArticleRow({ article }: { article: Article }) {
  return (
    <li>
      <Link
        href={`/articole/${article.slug}`}
        className="group grid gap-2 border-b border-rule py-6 transition-colors hover:bg-paper-raised sm:grid-cols-[9rem_1fr_auto] sm:gap-8 sm:px-3"
      >
        <span className="font-mono text-xs uppercase tracking-wider text-ink-3 sm:pt-1.5">
          <time dateTime={article.date}>{formatDate(article.date)}</time>
        </span>
        <span>
          <span className="block font-display text-2xl font-semibold leading-tight tracking-tight group-hover:underline group-hover:decoration-signal group-hover:decoration-[3px] group-hover:underline-offset-4">
            {article.title}
          </span>
          <span className="mt-2 block leading-relaxed text-ink-2">{article.excerpt}</span>
        </span>
        <span className="flex items-center gap-3 font-mono text-xs text-ink-3 sm:pt-1.5">
          {article.readingTime}
          <ArrowIcon className="h-5 w-5 text-ink transition-transform group-hover:translate-x-1" />
        </span>
      </Link>
    </li>
  );
}
