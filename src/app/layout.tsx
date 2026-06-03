import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Infraser — învățare în infrastructură rutieră",
  description:
    "Cursuri, tips & tricks și normative de infrastructură rutieră, explicate pe înțelesul inginerilor la început de drum.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ro" className="h-full">
      <body className="flex min-h-full flex-col bg-asphalt-950 text-slate-100 antialiased">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
