import type { Metadata } from "next";
import { resources } from "@/lib/content";
import { OG_DEFAULTS } from "@/lib/site";
import { Catalogue } from "@/components/Catalogue";
import { PageHeader } from "@/components/ui";

const description =
  "Cursuri, tips din teren și normative de infrastructură rutieră. Filtrează după tip și acces.";

export const metadata: Metadata = {
  title: "Catalog",
  description,
  alternates: { canonical: "/catalog" },
  openGraph: { ...OG_DEFAULTS, title: "Catalog · Infraser", description, url: "/catalog" },
};

export default function CataloguePage() {
  return (
    <>
      <PageHeader kicker="Catalog" title="Toate materialele">
        Cursuri complete, lecții scurte din șantier și normative explicate. Materialele gratuite se
        deschid direct, fără cont.
      </PageHeader>
      <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <Catalogue resources={resources} />
      </div>
    </>
  );
}
