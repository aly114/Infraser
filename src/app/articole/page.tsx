import type { Metadata } from "next";
import { articles } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { AdUnit } from "@/components/AdUnit";
import { adSlots } from "@/lib/ads";

export const metadata: Metadata = {
  title: "Articole — Infraser",
  description:
    "Articole despre infrastructură rutieră: cum se construiesc drumurile, normative, carieră și mai mult.",
};

export default function ArticlesPage() {
  const sorted = [...articles].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Articole</h1>
        <p className="mt-3 text-slate-400">
          Despre drumuri, autostrăzi și meseria de inginer — explicat pe înțelesul tuturor.
        </p>
      </header>

      <div className="my-8">
        <AdUnit slot={adSlots.list} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </div>
  );
}
