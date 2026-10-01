/**
 * Static content for the frontend-only build. No database — the catalogue lives
 * here as typed data. When the backend comes back, this is what the DB will feed.
 */

export type ResourceType = "course" | "tip" | "normative";
export type AccessTier = "free" | "premium";

export interface Resource {
  slug: string;
  type: ResourceType;
  tier: AccessTier;
  title: string;
  summary: string;
  /** Short reading body (plain text, rendered with preserved line breaks). */
  body: string;
  /** Difficulty label shown on cards. */
  level: "Începător" | "Intermediar" | "Avansat";
  /** e.g. "4h", "8 min". */
  duration: string;
}

export interface ResourceSection {
  type: ResourceType;
  /** Plural label, used for tabs and headings. */
  label: string;
  /** Singular label, used on a single resource. */
  singular: string;
  /** Prefix of the catalogue code (C-01, T-01, N-01). */
  code: string;
  description: string;
}

export const RESOURCE_SECTIONS: ResourceSection[] = [
  {
    type: "course",
    label: "Cursuri",
    singular: "Curs",
    code: "C",
    description: "Trasee complete, de la fundamente la proiect.",
  },
  {
    type: "tip",
    label: "Tips & tricks",
    singular: "Tip din teren",
    code: "T",
    description: "Lecții scurte, direct din teren: ce verifici și ce greșeli eviți.",
  },
  {
    type: "normative",
    label: "Normative",
    singular: "Normativ",
    code: "N",
    description: "AND, CD, STAS și SR EN, traduse în pași clari și aplicabili.",
  },
];

export const LEVELS: Resource["level"][] = ["Începător", "Intermediar", "Avansat"];

export const resources: Resource[] = [
  {
    slug: "fundamentele-proiectarii-drumurilor",
    type: "course",
    tier: "free",
    title: "Fundamentele proiectării drumurilor",
    summary: "Traseu în plan, profil longitudinal și transversal, viteză de proiectare.",
    body: "Modul introductiv pentru ingineri la început de drum: elementele geometrice ale unui drum (aliniamente, curbe, racordări), profilul longitudinal și declivitățile, profilul transversal tip și relația cu viteza de proiectare. La final știi să citești un proiect de drum și să recunoști elementele principale.",
    level: "Începător",
    duration: "4h",
  },
  {
    slug: "dimensionarea-structurilor-rutiere",
    type: "course",
    tier: "premium",
    title: "Dimensionarea structurilor rutiere",
    summary: "Trafic de calcul, alcătuirea straturilor și metoda analitică pas cu pas.",
    body: "Curs aprofundat: stabilirea traficului de calcul (osii standard), alcătuirea structurii rutiere (fundație, bază, îmbrăcăminte), metoda analitică de dimensionare și verificările la oboseală și deformații permanente, cu un exemplu numeric complet.",
    level: "Intermediar",
    duration: "6h",
  },
  {
    slug: "terasamente-si-fundatii",
    type: "course",
    tier: "premium",
    title: "Terasamente și fundații rutiere",
    summary: "Compactare, capacitate portantă, geosintetice și controlul calității.",
    body: "De la patul drumului la stratul de formă: clasificarea pământurilor, gradul de compactare Proctor, capacitatea portantă (deflexiuni, modul de deformație), soluții cu geosintetice și planul de control al calității pe faze de execuție.",
    level: "Avansat",
    duration: "5h",
  },
  {
    slug: "asternerea-asfaltului-verificari",
    type: "tip",
    tier: "free",
    title: "Așternerea asfaltului: verificări pe teren",
    summary: "Temperaturi, grosimi și ce urmărești în spatele repartizatorului.",
    body: "Checklist practic pentru ziua de așternere: temperatura mixturii la livrare și la compactare, grosimea stratului, suprapunerea rosturilor, planeitatea și aspectul suprafeței. Plus greșelile care se văd abia după prima iarnă.",
    level: "Începător",
    duration: "8 min",
  },
  {
    slug: "erori-frecvente-terasamente",
    type: "tip",
    tier: "premium",
    title: "5 erori frecvente la terasamente",
    summary: "Problemele care reapar la recepția pe faze și cum le previi.",
    body: "Compactare insuficientă pe straturi groase, umiditate necontrolată, lipsa stratului de formă, drenaj prost și controlul de calitate făcut prea târziu. Pentru fiecare: cauza, riscul în exploatare și cum o prinzi din timp.",
    level: "Intermediar",
    duration: "10 min",
  },
  {
    slug: "semnalizarea-rutiera-temporara",
    type: "tip",
    tier: "free",
    title: "Semnalizarea rutieră temporară pe șantier",
    summary: "Cum organizezi corect zona de lucru și protejezi echipa.",
    body: "Principiile semnalizării lucrărilor pe drumurile publice: zonele de presemnalizare, de tranziție și de lucru, distanțele, panourile și dispozitivele, plus erorile care duc la accidente și amenzi.",
    level: "Începător",
    duration: "7 min",
  },
  {
    slug: "normative-rutiere-esentiale",
    type: "normative",
    tier: "free",
    title: "Normative rutiere esențiale (AND, CD, STAS)",
    summary: "Harta normativelor: ce acoperă fiecare și de unde începi.",
    body: "O privire de ansamblu asupra cadrului normativ rutier românesc: normativele AND și CD, standardele STAS și SR EN relevante, ce reglementează fiecare (geometrie, terasamente, mixturi, semnalizare) și cum le folosești fără să te pierzi.",
    level: "Începător",
    duration: "12 min",
  },
  {
    slug: "mixturi-asfaltice-sr-en",
    type: "normative",
    tier: "premium",
    title: "Mixturi asfaltice: standardele SR EN",
    summary: "Tipuri de mixturi, cerințe de compoziție și criterii de recepție.",
    body: "Ghid aplicat pe seria SR EN 13108 și AND 605: tipurile de mixturi asfaltice, cerințele de compoziție și performanță, încercările de laborator (Marshall, presă giratorie) și criteriile de recepție la lucrare.",
    level: "Avansat",
    duration: "15 min",
  },
];

/**
 * Recommended order for someone just starting out: free material first, then the
 * first premium course. Slugs must exist in `resources` (checked by tests).
 */
export const LEARNING_PATH: string[] = [
  "normative-rutiere-esentiale",
  "fundamentele-proiectarii-drumurilor",
  "semnalizarea-rutiera-temporara",
  "asternerea-asfaltului-verificari",
  "dimensionarea-structurilor-rutiere",
];

/** Romanian count: "1 material", "8 materiale", "20 de materiale". */
export function materialsLabel(count: number): string {
  if (count === 1) return "1 material";
  const rest = count % 100;
  return count >= 20 && (rest === 0 || rest >= 20) ? `${count} de materiale` : `${count} materiale`;
}

export function getResource(slug: string): Resource | undefined {
  return resources.find((r) => r.slug === slug);
}

export function getSection(type: ResourceType): ResourceSection {
  return RESOURCE_SECTIONS.find((s) => s.type === type)!;
}

/** Stable catalogue code, e.g. "C-02" for the second course. */
export function resourceCode(resource: Resource): string {
  const sameType = resources.filter((r) => r.type === resource.type);
  const index = sameType.findIndex((r) => r.slug === resource.slug);
  return `${getSection(resource.type).code}-${String(index + 1).padStart(2, "0")}`;
}

export function getLearningPath(): Resource[] {
  return LEARNING_PATH.map((slug) => getResource(slug)!);
}

/** Position of a resource in the learning path, with its neighbours. */
export function getPathStep(slug: string) {
  const index = LEARNING_PATH.indexOf(slug);
  if (index === -1) return undefined;
  const path = getLearningPath();
  return { index, total: path.length, prev: path[index - 1], next: path[index + 1] };
}

/** Other resources of the same type first, then the rest; never the resource itself. */
export function getRelated(resource: Resource, count = 3): Resource[] {
  const others = resources.filter((r) => r.slug !== resource.slug);
  const sameType = others.filter((r) => r.type === resource.type);
  const rest = others.filter((r) => r.type !== resource.type);
  return [...sameType, ...rest].slice(0, count);
}
