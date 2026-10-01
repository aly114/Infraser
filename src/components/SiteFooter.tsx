import Link from "next/link";
import { RESOURCE_SECTIONS } from "@/lib/content";
import { catalogueHref } from "@/lib/catalogue";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="bg-asphalt text-on-asphalt">
      <div className="road-dash" aria-hidden />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Logo className="h-8 w-8" />
              <span className="font-display text-2xl font-bold tracking-tight">Infraser</span>
            </Link>
            <p className="mt-4 max-w-sm leading-relaxed text-on-asphalt-2">
              Învățare practică în infrastructură rutieră, pentru ingineri la început de drum. Tot
              conținutul este în limba română.
            </p>
          </div>

          <nav aria-label="Navigare">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-on-asphalt-2">Navigare</p>
            <ul className="mt-4 space-y-2.5">
              <li><Link href="/catalog" className="hover:text-signal">Catalog</Link></li>
              <li><Link href="/articole" className="hover:text-signal">Articole</Link></li>
              <li><Link href="/#traseu" className="hover:text-signal">Traseu recomandat</Link></li>
              <li><Link href="/#preturi" className="hover:text-signal">Prețuri</Link></li>
            </ul>
          </nav>

          <nav aria-label="Categorii">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-on-asphalt-2">Categorii</p>
            <ul className="mt-4 space-y-2.5">
              {RESOURCE_SECTIONS.map((s) => (
                <li key={s.type}>
                  <Link href={catalogueHref({ type: s.type })} className="hover:text-signal">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-asphalt-2 pt-6 font-mono text-xs text-on-asphalt-2 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Infraser. Toate drepturile rezervate.</p>
          <p>km 0+000 → primul tău proiect</p>
        </div>
      </div>
    </footer>
  );
}
