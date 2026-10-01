"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { catalogueHref } from "@/lib/catalogue";
import { ArrowIcon, CloseIcon, MenuIcon } from "./icons";

const LINKS = [
  { href: "/catalog", label: "Catalog", match: (p: string) => p.startsWith("/catalog") || p.startsWith("/r/") },
  { href: "/articole", label: "Articole", match: (p: string) => p.startsWith("/articole") },
  { href: "/#preturi", label: "Prețuri", match: () => false },
];

const CTA_HREF = catalogueHref({ tier: "free" });

/** Desktop links + the mobile menu (the only interactive part of the header). */
export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <nav aria-label="Principal" className="hidden items-stretch gap-8 self-stretch md:flex">
        {LINKS.map((link) => {
          const active = link.match(pathname);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`relative flex items-center text-[15px] font-medium transition-colors hover:text-ink ${
                active
                  ? "text-ink after:absolute after:inset-x-0 after:-bottom-px after:h-[3px] after:bg-signal"
                  : "text-ink-2"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-2">
        <Link
          href={CTA_HREF}
          className="hidden items-center gap-2 rounded-[4px] bg-signal px-4 py-2 text-sm font-semibold text-on-signal transition-colors hover:bg-signal-strong sm:inline-flex"
        >
          Începe gratuit
          <ArrowIcon className="h-4 w-4" />
        </Link>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="meniu-mobil"
          aria-label={open ? "Închide meniul" : "Deschide meniul"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-rule-strong text-ink md:hidden"
        >
          {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div
          id="meniu-mobil"
          className="absolute inset-x-0 top-16 border-b border-rule bg-paper shadow-[0_24px_48px_-24px_rgb(0_0_0/0.35)] md:hidden"
        >
          <nav aria-label="Principal (mobil)" className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
            <ul className="divide-y divide-rule">
              {LINKS.map((link) => {
                const active = link.match(pathname);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className="flex items-center justify-between py-3.5 font-display text-2xl font-semibold"
                    >
                      <span className={active ? "marker" : undefined}>{link.label}</span>
                      <ArrowIcon className="h-5 w-5 text-ink-3" />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link
              href={CTA_HREF}
              onClick={close}
              className="mt-4 flex items-center justify-center gap-2 rounded-[4px] bg-signal px-4 py-3 font-semibold text-on-signal"
            >
              Începe gratuit
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
