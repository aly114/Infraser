import Link from "next/link";
import {
  RESOURCE_SECTIONS,
  getLearningPath,
  getSection,
  materialsLabel,
  resources,
} from "@/lib/content";
import { articles, latestArticles } from "@/lib/articles";
import { catalogueHref } from "@/lib/catalogue";
import { CrossSection } from "@/components/CrossSection";
import { ArticleRow } from "@/components/ArticleRow";
import { ArrowIcon, ClockIcon, TypeSign } from "@/components/icons";
import { Kicker, SectionHeading, TierBadge, button } from "@/components/ui";

export default function Home() {
  return (
    <>
      <Hero />
      <RoadStrip />
      <Sections />
      <LearningPath />
      <LatestArticles />
      <Pricing />
      <FirstStep />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="drafting-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14 lg:pb-24 lg:pt-20">
        <div>
          <Kicker>km 0+000 · punctul de plecare</Kicker>
          <h1 className="mt-6 font-display text-[3.4rem] font-bold leading-[0.95] tracking-tight sm:text-7xl lg:text-[5.25rem]">
            Infrastructură rutieră, învățată <span className="marker">strat cu strat.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-2 sm:text-xl">
            Cursuri, tips din șantier și normative explicate clar — pentru ingineri la început de
            drum care vor să treacă de la teorie la primul proiect.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href={catalogueHref({ tier: "free" })} className={button.primary}>
              Începe cu materialele gratuite
              <ArrowIcon className="h-4 w-4" />
            </Link>
            <Link href="#traseu" className={button.secondary}>
              Vezi traseul recomandat
            </Link>
          </div>
        </div>
        <CrossSection />
      </div>
    </section>
  );
}

/** The stats, laid out as a two-lane road seen from above. */
function RoadStrip() {
  const stats = [
    { value: resources.length, label: "materiale în catalog" },
    { value: resources.filter((r) => r.tier === "free").length, label: "gratuite, fără cont" },
    { value: articles.length, label: "articole de citit" },
    { value: RESOURCE_SECTIONS.length, label: "categorii de conținut" },
  ];

  return (
    <section aria-label="Pe scurt" className="bg-asphalt pb-3 pt-3 text-on-asphalt">
      <div className="h-[3px] bg-on-asphalt/70" aria-hidden />
      <dl className="mx-auto grid max-w-6xl grid-cols-2 px-4 sm:px-6 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse gap-1 px-1 py-7 md:px-0">
            <dt className="font-mono text-xs uppercase tracking-wider text-on-asphalt-2">{s.label}</dt>
            <dd className="font-display text-6xl font-bold leading-none text-signal">{s.value}</dd>
          </div>
        ))}
      </dl>
      <div className="road-dash road-dash-moving" aria-hidden />
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-end px-4 font-mono text-xs uppercase tracking-wider text-on-asphalt-2 sm:px-6">
        Direcția: primul tău proiect →
      </div>
      <div className="h-[3px] bg-on-asphalt/70" aria-hidden />
    </section>
  );
}

function Sections() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
      <SectionHeading
        index="01"
        kicker="Conținut"
        title="Trei tipuri de materiale, un singur scop: să lucrezi sigur pe tine."
      >
        Fiecare material pornește de la situații reale din proiectare și din șantier, nu de la
        teoria din manual.
      </SectionHeading>

      <div className="grid md:grid-cols-3 md:divide-x md:divide-rule">
        {RESOURCE_SECTIONS.map((s) => {
          const count = resources.filter((r) => r.type === s.type).length;
          return (
            <Link
              key={s.type}
              href={catalogueHref({ type: s.type })}
              className="group flex flex-col gap-4 border-b border-rule py-8 md:border-b-0 md:px-8 md:first:pl-0 md:last:pr-0"
            >
              <div className="flex items-center justify-between">
                <TypeSign type={s.type} className="h-14 w-14" />
                <span className="font-mono text-xs uppercase tracking-wider text-ink-3">
                  {materialsLabel(count)}
                </span>
              </div>
              <h3 className="font-display text-3xl font-bold tracking-tight">{s.label}</h3>
              <p className="leading-relaxed text-ink-2">{s.description}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-2 font-semibold">
                <span className="group-hover:underline group-hover:decoration-signal group-hover:decoration-[3px] group-hover:underline-offset-4">
                  Deschide {s.label.toLowerCase()}
                </span>
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function LearningPath() {
  const path = getLearningPath();
  const free = path.filter((r) => r.tier === "free").length;

  return (
    <section id="traseu" className="border-y border-rule bg-paper-raised">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <SectionHeading index="02" kicker="Traseu recomandat" title="Nu știi de unde să începi? Urmează traseul.">
          {path.length} opriri, în ordinea în care îți folosesc: {free} materiale gratuite, apoi
          primul curs aprofundat.
        </SectionHeading>

        <ol className="relative grid lg:grid-cols-5 lg:gap-5">
          {/* the road: vertical on mobile, horizontal on desktop */}
          <div aria-hidden className="absolute bottom-0 left-0 top-0 w-8 bg-asphalt lg:hidden">
            <div className="mx-auto h-full w-[3px] bg-[repeating-linear-gradient(180deg,var(--signal)_0_16px,transparent_16px_28px)]" />
          </div>
          <div aria-hidden className="absolute inset-x-0 top-0 hidden h-8 flex-col justify-center bg-asphalt lg:flex">
            <div className="road-dash h-[3px]" />
          </div>

          {path.map((r, i) => (
            <li key={r.slug} className="relative pb-8 pl-14 lg:pb-0 lg:pl-0 lg:pt-14">
              <span
                aria-hidden
                className="absolute left-1 top-1 flex h-6 w-6 items-center justify-center rounded-[3px] bg-signal font-mono text-xs font-medium text-on-signal lg:left-0 lg:top-1"
              >
                {i + 1}
              </span>
              <Link href={`/r/${r.slug}`} className="group block">
                <p className="font-mono text-xs uppercase tracking-wider text-ink-3">
                  Oprirea {i + 1} · {getSection(r.type).singular}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-tight group-hover:underline group-hover:decoration-signal group-hover:decoration-[3px] group-hover:underline-offset-4">
                  {r.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{r.summary}</p>
                <p className="mt-3 flex items-center gap-3 font-mono text-xs text-ink-3">
                  <TierBadge tier={r.tier} />
                  <span className="inline-flex items-center gap-1.5">
                    <ClockIcon className="h-3.5 w-3.5" />
                    {r.duration}
                  </span>
                </p>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function LatestArticles() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
      <SectionHeading
        index="03"
        kicker="Articole"
        title="Citește gratuit despre drumuri, autostrăzi și meserie."
        action={
          <Link href="/articole" className={button.secondary}>
            Toate articolele
            <ArrowIcon className="h-4 w-4" />
          </Link>
        }
      />
      <ul className="border-t border-rule">
        {latestArticles(3).map((article) => (
          <ArticleRow key={article.slug} article={article} />
        ))}
      </ul>
    </section>
  );
}

const FREE_FEATURES = [
  "Toate materialele marcate „Gratuit”, complete",
  "Traseul recomandat pentru început",
  "Articolele de pe blog",
];

const PREMIUM_FEATURES = [
  "Cursurile aprofundate și normativele detaliate",
  "Exemple de calcul pas cu pas",
  "Materiale noi în fiecare lună",
];

function Check() {
  return (
    <span aria-hidden className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] bg-signal text-on-signal">
      <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4">
        <path d="m3.5 8.5 3 3 6-7" />
      </svg>
    </span>
  );
}

function Pricing() {
  return (
    <section id="preturi" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:pb-28">
      <SectionHeading index="04" kicker="Prețuri" title="Gratuit de la început. Premium, în curând.">
        Poți învăța fără cont și fără card. Abonamentul Premium se lansează în curând, pentru
        materialele aprofundate.
      </SectionHeading>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col rounded-[4px] border border-ink bg-paper-raised p-8">
          <p className="font-mono text-xs uppercase tracking-wider text-ink-3">Disponibil acum</p>
          <h3 className="mt-3 font-display text-3xl font-bold">Gratuit</h3>
          <p className="mt-4 font-display text-6xl font-bold leading-none">0 lei</p>
          <ul className="mt-8 flex-1 space-y-3">
            {FREE_FEATURES.map((f) => (
              <li key={f} className="flex gap-3 text-ink-2">
                <Check />
                {f}
              </li>
            ))}
          </ul>
          <Link href={catalogueHref({ tier: "free" })} className={`${button.primary} mt-8`}>
            Începe acum
            <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="flex flex-col rounded-[4px] bg-asphalt p-8 text-on-asphalt">
          <p className="flex items-center justify-between font-mono text-xs uppercase tracking-wider text-on-asphalt-2">
            Abonament
            <span className="rounded-[3px] border border-signal px-2 py-0.5 text-signal">În curând</span>
          </p>
          <h3 className="mt-3 font-display text-3xl font-bold">Premium</h3>
          <p className="mt-4 font-display text-6xl font-bold leading-none">
            49 lei<span className="text-2xl font-semibold text-on-asphalt-2"> / lună</span>
          </p>
          <p className="mt-2 font-mono text-xs text-on-asphalt-2">preț orientativ la lansare</p>
          <ul className="mt-6 flex-1 space-y-3">
            {PREMIUM_FEATURES.map((f) => (
              <li key={f} className="flex gap-3 text-on-asphalt-2">
                <Check />
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-8 rounded-[4px] border border-dashed border-on-asphalt-2/60 px-5 py-3 text-center font-semibold text-on-asphalt-2">
            Disponibil în curând
          </p>
        </div>
      </div>
    </section>
  );
}

function FirstStep() {
  const first = getLearningPath()[0];
  return (
    <section className="bg-signal text-on-signal">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em]">Primul pas · gratuit · {first.duration}</p>
          <p className="mt-3 max-w-2xl font-display text-4xl font-bold leading-tight tracking-tight">
            {first.title}
          </p>
        </div>
        <Link
          href={`/r/${first.slug}`}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[4px] bg-on-signal px-6 py-3.5 font-semibold text-signal transition-opacity hover:opacity-90"
        >
          Începe de aici
          <ArrowIcon className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
