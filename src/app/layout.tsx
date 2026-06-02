import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { getCurrentUser } from "@/lib/auth";
import { LogoutButton } from "@/components/LogoutButton";

export const metadata: Metadata = {
  title: "Infraser — învățare pentru ingineri la început de drum",
  description:
    "Cursuri, tips & tricks și normative explicate pe înțelesul inginerilor debutanți.",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getCurrentUser();

  return (
    <html lang="ro" className="h-full">
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100 antialiased">
        <header className="border-b border-slate-800">
          <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
            <Link href="/" className="text-xl font-bold text-sky-400">
              Infraser
            </Link>
            <nav className="flex items-center gap-4 text-sm">
              {user ? (
                <>
                  <Link href="/account" className="hover:text-sky-400">
                    {user.isPremium ? "Premium ★" : "Cont"}
                  </Link>
                  <LogoutButton />
                </>
              ) : (
                <Link href="/login" className="hover:text-sky-400">
                  Autentificare
                </Link>
              )}
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">{children}</main>

        <footer className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
          Infraser — învățare practică pentru ingineri la început de drum
        </footer>
      </body>
    </html>
  );
}
