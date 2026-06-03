import Link from "next/link";
import { resources } from "@/lib/content";
import { articles } from "@/lib/articles";
import { Catalogue } from "@/components/Catalogue";
import { ArticleCard } from "@/components/ArticleCard";
import { RoadGraphic } from "@/components/RoadGraphic";
import { CourseIcon, TipIcon, NormativeIcon } from "@/components/icons";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Features />
      <CatalogueSection />
      <ArticlesTeaser />
      <Pricing />
      <CtaBanner />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(60% 50% at 70% 10%, rgba(245,158,11,0.12), transparent 70%)",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-signal-400">
            Platformă de învățare · Infrastructură rutieră
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Învață drumurile, <span className="text-signal-400">de la teren la proiect</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">
            Cursuri, trucuri din șantier și normative rutiere explicate clar, pentru ingineri la
            început de drum. Construiește-ți baza solidă, pas cu pas.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#catalog"
              className="rounded-lg bg-signal-400 px-5 py-3 text-sm font-semibold text-asphalt-950 transition hover:bg-signal-500"
            >
              Explorează catalogul
            </Link>
            <Link
              href="#preturi"
              className="rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
            >
              Vezi prețurile
            </Link>
          </div>
        </div>
        <div className="relative">
          <RoadGraphic className="w-full drop-shadow-2xl" />
        </div>
      </div>
      <div className="road-line mx-auto max-w-6xl" />
    </section>
  );
}

const STATS = [
  { value: "8+", label: "Materiale publicate" },
  { value: "3", label: "Categorii: cursuri, tips, normative" },
  { value: "100%", label: "Conținut în limba română" },
];

function Stats() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <dl className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {STATS.map((s) => (
          <div key={s.label} className="rounded-2xl border border-white/10 bg-asphalt-900 p-6 text-center">
            <dt className="text-3xl font-bold text-signal-400">{s.value}</dt>
            <dd className="mt-1 text-sm text-slate-400">{s.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const FEATURES = [
  {
    Icon: CourseIcon,
    title: "Cursuri structurate",
    text: "Trasee complete de la geometria drumului la dimensionarea structurilor rutiere.",
  },
  {
    Icon: TipIcon,
    title: "Tips din teren",
    text: "Lecții scurte despre ce verifici pe șantier și greșelile pe care să le eviți.",
  },
  {
    Icon: NormativeIcon,
    title: "Normative pe înțeles",
    text: "AND, CD, STAS și SR EN, traduse în pași clari și aplicabili.",
  },
];

function Features() {
  return (
    <section id="cursuri" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="grid gap-5 sm:grid-cols-3">
        {FEATURES.map(({ Icon, title, text }) => (
          <div key={title} className="rounded-2xl border border-white/10 bg-asphalt-900 p-6">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-signal-400/10 text-signal-400">
              <Icon className="h-6 w-6" />
            </span>
            <h3 className="mt-4 font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function CatalogueSection() {
  return (
    <section id="catalog" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
      <div className="mb-8 max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight text-white">Catalog</h2>
        <p className="mt-2 text-slate-400">
          Filtrează după tipul de material și deschide ce te interesează.
        </p>
      </div>
      <Catalogue resources={resources} />
    </section>
  );
}

function ArticlesTeaser() {
  const latest = [...articles].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3);
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white">Articole recente</h2>
          <p className="mt-2 text-slate-400">Citește gratuit despre drumuri, autostrăzi și meserie.</p>
        </div>
        <Link href="/articole" className="shrink-0 text-sm font-semibold text-signal-400 hover:underline">
          Vezi toate →
        </Link>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {latest.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </section>
  );
}

const PLANS = [
  {
    name: "Gratuit",
    price: "0 lei",
    period: "",
    features: ["Acces la materialele gratuite", "Cursuri introductive", "Tips din teren selectate"],
    cta: "Începe gratuit",
    highlight: false,
  },
  {
    name: "Premium",
    price: "49 lei",
    period: "/lună",
    features: [
      "Tot conținutul, fără limite",
      "Cursuri avansate și normative",
      "Materiale noi în fiecare lună",
    ],
    cta: "Treci pe Premium",
    highlight: true,
  },
];

function Pricing() {
  return (
    <section id="preturi" className="mx-auto max-w-5xl scroll-mt-20 px-4 py-16 sm:px-6">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white">Prețuri simple</h2>
        <p className="mt-2 text-slate-400">Începe gratuit. Treci pe Premium când ai nevoie de tot.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-2xl border p-7 ${
              plan.highlight
                ? "border-signal-400/60 bg-gradient-to-b from-signal-400/10 to-transparent"
                : "border-white/10 bg-asphalt-900"
            }`}
          >
            <div className="flex items-baseline justify-between">
              <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
              {plan.highlight && (
                <span className="rounded-full bg-signal-400 px-2.5 py-1 text-xs font-semibold text-asphalt-950">
                  Recomandat
                </span>
              )}
            </div>
            <p className="mt-4">
              <span className="text-4xl font-bold text-white">{plan.price}</span>
              <span className="text-slate-400">{plan.period}</span>
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span className="mt-0.5 text-signal-400">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="#catalog"
              className={`mt-7 block rounded-lg px-4 py-3 text-center text-sm font-semibold transition ${
                plan.highlight
                  ? "bg-signal-400 text-asphalt-950 hover:bg-signal-500"
                  : "border border-white/15 text-white hover:bg-white/5"
              }`}
            >
              {plan.cta}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

function CtaBanner() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-asphalt-900 p-10 text-center">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">
          Pune bazele carierei tale în infrastructură
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-400">
          Materiale practice, scrise pentru ingineri la început de drum.
        </p>
        <Link
          href="#catalog"
          className="mt-6 inline-block rounded-lg bg-signal-400 px-6 py-3 text-sm font-semibold text-asphalt-950 transition hover:bg-signal-500"
        >
          Explorează catalogul
        </Link>
      </div>
    </section>
  );
}
