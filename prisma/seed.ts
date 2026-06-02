import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Kept as plain unions here so the seed has no dependency on app code.
type ResourceType = "course" | "tip" | "normative";
type AccessTier = "free" | "premium";

type Seed = {
  slug: string;
  type: ResourceType;
  tier: AccessTier;
  title: string;
  summary: string;
  body: string;
};

const resources: Seed[] = [
  {
    slug: "primul-santier-ghid",
    type: "course",
    tier: "free",
    title: "Primul tău șantier: ghid pentru ingineri debutanți",
    summary: "Ce să verifici, cu cine vorbești și ce documente ceri în prima săptămână.",
    body: "Modul introductiv: organizarea de șantier, fișa de post a inginerului debutant, documentele esențiale (proiect tehnic, DTAC, plan de securitate) și cum citești un plan de execuție.",
  },
  {
    slug: "citirea-planurilor-structura",
    type: "course",
    tier: "premium",
    title: "Citirea planurilor de structură (curs complet)",
    summary: "De la planul de cofraj la detaliile de armare, pas cu pas, cu exemple.",
    body: "Curs aprofundat: simboluri, cote, secțiuni, planuri de cofraj și armare, liste de fier-beton și cum corelezi planurile de arhitectură cu cele de rezistență.",
  },
  {
    slug: "trucuri-deviz-rapid",
    type: "tip",
    tier: "free",
    title: "5 trucuri pentru un deviz estimativ rapid",
    summary: "Cum faci o estimare de cost decentă în câteva minute, fără să greșești ordinul de mărime.",
    body: "1) Pleacă de la indici pe mp. 2) Separă structura de finisaje. 3) Adaugă marja de manoperă. 4) Verifică prețurile materialelor cheie. 5) Pune o rezervă de 10%.",
  },
  {
    slug: "erori-frecvente-armare",
    type: "tip",
    tier: "premium",
    title: "Cele mai frecvente erori de armare (și cum le eviți)",
    summary: "Greșeli care apar des în execuție și cum le prinzi la recepția pe fază.",
    body: "Acoperiri insuficiente, ancoraje prea scurte, înnădiri în zone solicitate, distanțieri lipsă. Pentru fiecare: cauza, riscul și cum o verifici pe teren.",
  },
  {
    slug: "ce-este-eurocode",
    type: "normative",
    tier: "free",
    title: "Ce sunt Eurocodurile și de unde începi",
    summary: "Privire de ansamblu asupra structurii Eurocodurilor și a anexelor naționale.",
    body: "EN 1990–1999 acoperă bazele proiectării și acțiunile, betonul, oțelul etc. Anexa Națională adaptează parametrii la condițiile locale. De unde le obții și cum le citești.",
  },
  {
    slug: "p100-seism-esential",
    type: "normative",
    tier: "premium",
    title: "P100-1: esențialul despre proiectarea seismică",
    summary: "Conceptele cheie din normativul seismic pe care orice debutant trebuie să le știe.",
    body: "Clase de importanță, factorul de comportare q, spectrul de proiectare, regularitatea structurală și verificările la stări limită ultime și de serviciu.",
  },
];

async function main() {
  for (const r of resources) {
    await prisma.resource.upsert({ where: { slug: r.slug }, update: r, create: r });
  }
  console.log(`Seeded ${resources.length} resources.`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (err) => {
    console.error(err);
    await prisma.$disconnect();
    process.exit(1);
  });
