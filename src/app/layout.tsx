import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AdScript } from "@/components/AdScript";
import { ADSENSE_CLIENT, adsEnabled } from "@/lib/ads";

export const metadata: Metadata = {
  title: "Infraser — învățare în infrastructură rutieră",
  description:
    "Cursuri, tips & tricks, normative și articole de infrastructură rutieră, pe înțelesul inginerilor la început de drum.",
  // AdSense site verification (only when configured).
  ...(adsEnabled ? { other: { "google-adsense-account": ADSENSE_CLIENT } } : {}),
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
        <AdScript />
      </body>
    </html>
  );
}
