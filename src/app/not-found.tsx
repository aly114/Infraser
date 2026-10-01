import Link from "next/link";
import { ArrowIcon, ClosedRoadSign } from "@/components/icons";
import { Kicker, button } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-start gap-10 px-4 py-24 sm:px-6 md:flex-row md:items-center md:gap-16 lg:py-32">
      <ClosedRoadSign className="h-32 w-32 shrink-0 sm:h-44 sm:w-44" />
      <div>
        <Kicker>Eroare 404</Kicker>
        <h1 className="mt-5 font-display text-6xl font-bold leading-none tracking-tight sm:text-7xl">
          Drum închis.
        </h1>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-2">
          Pagina pe care o cauți nu există sau a fost mutată. Ia-o pe un drum ocolitor:
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className={button.primary}>
            Pagina principală
            <ArrowIcon className="h-4 w-4" />
          </Link>
          <Link href="/catalog" className={button.secondary}>
            Catalog
          </Link>
        </div>
      </div>
    </div>
  );
}
