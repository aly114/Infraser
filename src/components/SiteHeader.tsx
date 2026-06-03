import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-asphalt-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <Logo className="h-9 w-9" />
          <span className="text-lg font-bold tracking-tight text-white">Infraser</span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
          <Link href="/#catalog" className="transition hover:text-white">Catalog</Link>
          <Link href="/articole" className="transition hover:text-white">Articole</Link>
          <Link href="/#preturi" className="transition hover:text-white">Prețuri</Link>
        </nav>

        <Link
          href="/#preturi"
          className="rounded-lg bg-signal-400 px-4 py-2 text-sm font-semibold text-asphalt-950 transition hover:bg-signal-500"
        >
          Începe gratuit
        </Link>
      </div>
    </header>
  );
}

function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="10" fill="#0d1320" stroke="#1f2a3d" />
      {/* road perspective */}
      <path d="M14 32 L18 9 h4 l4 23 Z" fill="#243049" />
      {/* dashed center line */}
      <path
        d="M20 11 v3 M20 18 v3 M20 25 v4"
        stroke="#fbbf24"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
