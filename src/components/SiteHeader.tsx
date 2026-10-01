import Link from "next/link";
import { Logo } from "./Logo";
import { SiteNav } from "./SiteNav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Infraser — pagina principală">
          <Logo className="h-8 w-8" />
          <span className="font-display text-2xl font-bold tracking-tight">Infraser</span>
        </Link>
        <SiteNav />
      </div>
    </header>
  );
}
