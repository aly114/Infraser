import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-asphalt-950">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-lg font-bold text-white">Infraser</p>
            <p className="mt-1 max-w-sm text-sm text-slate-400">
              Învățare practică în infrastructură rutieră, pentru ingineri la început de drum.
            </p>
          </div>
          <nav className="flex gap-6 text-sm text-slate-400">
            <Link href="/#catalog" className="hover:text-white">Catalog</Link>
            <Link href="/articole" className="hover:text-white">Articole</Link>
            <Link href="/#preturi" className="hover:text-white">Prețuri</Link>
          </nav>
        </div>
        <div className="mt-8 border-t border-white/5 pt-6 text-xs text-slate-500">
          © {new Date().getFullYear()} Infraser. Toate drepturile rezervate.
        </div>
      </div>
    </footer>
  );
}
