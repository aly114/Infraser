/**
 * Static blog articles (SEO-oriented, ad-supported free content). Same idea as
 * the catalogue: typed data here is what a CMS/DB would later feed.
 */

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  /** ISO date, e.g. "2026-05-12". */
  date: string;
  author: string;
  readingTime: string;
  tags: string[];
  /** Body as paragraphs; an in-article ad is inserted between them. */
  content: string[];
}

export const articles: Article[] = [
  {
    slug: "cum-se-construieste-o-autostrada",
    title: "Cum se construiește o autostradă: etapele principale",
    excerpt:
      "De la studiul de fezabilitate la stratul de uzură — pașii prin care un coridor de transport devine autostradă.",
    date: "2026-05-20",
    author: "Echipa Infraser",
    readingTime: "6 min",
    tags: ["autostrăzi", "execuție", "bazele meseriei"],
    content: [
      "Construcția unei autostrăzi este un proces lung, care începe cu mult înainte ca prima cupă de excavator să atingă pământul. Totul pornește de la un studiu de fezabilitate, care analizează traseul, traficul estimat, impactul de mediu și costurile. Abia după aprobarea acestuia se trece la proiectarea tehnică detaliată.",
      "Urmează exproprierile și eliberarea amplasamentului: relocarea utilităților, defrișări controlate și pregătirea culoarului de lucru. În paralel se organizează șantierul — drumuri tehnologice, stații de betoane și de mixturi asfaltice, baze de cazare.",
      "Lucrările propriu-zise încep cu terasamentele: săpături, umpluturi compactate strat cu strat și realizarea patului drumului. Pe această fundație se așază straturile rutiere — fundația din balast și piatră spartă, stratul de bază și, la final, îmbrăcămintea asfaltică.",
      "Paralel cu corpul drumului se execută lucrările de artă: poduri, pasaje, viaducte și sisteme de drenaj. Acestea sunt adesea cele mai lente și mai costisitoare părți ale proiectului.",
      "În final vin echiparea și semnalizarea: parapete, marcaje, indicatoare, iluminat și sisteme inteligente de trafic. După recepția lucrărilor și testele de rezistență, autostrada poate fi deschisă circulației.",
    ],
  },
  {
    slug: "drum-national-vs-autostrada",
    title: "Drum național vs. autostradă: care e diferența?",
    excerpt:
      "Viteză, benzi, accese și siguranță — ce le deosebește, dincolo de denumirea de pe hartă.",
    date: "2026-05-12",
    author: "Echipa Infraser",
    readingTime: "5 min",
    tags: ["clasificare", "geometrie", "siguranță"],
    content: [
      "La prima vedere, diferența pare doar de mărime. În realitate, drumurile naționale și autostrăzile sunt proiectate după reguli diferite, pornind de la viteza de proiectare și ajungând la modul în care se intră și se iese de pe ele.",
      "O autostradă are căi unidirecționale separate fizic printr-o zonă mediană, minimum două benzi pe sens și bandă de urgență. Accesul se face exclusiv prin noduri rutiere denivelate, fără intersecții la nivel și fără acces direct al proprietăților riverane.",
      "Drumul național poate avea o singură cale cu câte o bandă pe sens, intersecții la nivel și accese directe. Viteza de proiectare este mai mică, iar elementele geometrice (raze de curbură, declivități) sunt adaptate acesteia.",
      "Aceste diferențe se traduc direct în siguranță: eliminarea intersecțiilor la nivel și separarea sensurilor reduc drastic riscul de coliziuni frontale, motivul pentru care autostrăzile au, statistic, cele mai mici rate de accidente grave.",
    ],
  },
  {
    slug: "stratul-de-uzura-ce-este",
    title: "Stratul de uzură: ce este și de ce contează",
    excerpt:
      "Stratul pe care calci de fapt cu mașina — rolul lui în aderență, zgomot și durata de viață a drumului.",
    date: "2026-04-28",
    author: "Echipa Infraser",
    readingTime: "4 min",
    tags: ["asfalt", "mixturi", "întreținere"],
    content: [
      "Stratul de uzură este stratul superior al îmbrăcămintei asfaltice — partea cu care roțile vehiculelor intră direct în contact. Deși are doar câțiva centimetri, rolul lui este disproporționat de important.",
      "El asigură aderența pneurilor (deci frânarea în siguranță), evacuează apa pentru a reduce riscul de acvaplanare și protejează straturile inferioare de uzură și de infiltrații. Compoziția lui — tipul de bitum și de agregate — se alege în funcție de trafic și climă.",
      "Tocmai pentru că preia cea mai mare solicitare, stratul de uzură se degradează primul: apar făgașe, fisuri și pierderi de material. De aceea, lucrările de întreținere încep adesea cu frezarea și reașternerea acestui strat, fără a reface toată structura.",
    ],
  },
  {
    slug: "cariera-inginer-de-drumuri",
    title: "Cum începi o carieră de inginer de drumuri",
    excerpt:
      "Ce studiezi, unde lucrezi și ce competențe contează cu adevărat în primii ani.",
    date: "2026-04-15",
    author: "Echipa Infraser",
    readingTime: "7 min",
    tags: ["carieră", "bazele meseriei"],
    content: [
      "Drumul către meseria de inginer de drumuri începe, de regulă, cu o facultate de construcții civile, industriale și agricole sau de căi ferate, drumuri și poduri. Acolo pui bazele teoretice: rezistența materialelor, geotehnică, proiectarea infrastructurii.",
      "Diploma însă este doar începutul. În primii ani, cei mai mulți ingineri lucrează fie în proiectare (la birou, cu software de specialitate), fie în execuție (pe șantier, alături de constructor), fie în consultanță și dirigenție de șantier.",
      "Competențele care contează cu adevărat la început nu sunt doar cele tehnice. Capacitatea de a citi un proiect, de a comunica cu echipa de pe teren și de a înțelege normativele te diferențiază rapid de un proaspăt absolvent.",
      "Sfatul practic: alege un domeniu în care să te specializezi (terasamente, mixturi asfaltice, lucrări de artă) și învață constant din proiectele reale la care participi. Experiența de șantier, chiar și scurtă, valorează enorm pentru un proiectant.",
      "Infraser există tocmai pentru această etapă: să-ți ofere cursurile, trucurile și normativele de care ai nevoie ca să treci mai repede de la teorie la primul proiect dus la capăt.",
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

/** Articles, newest first. */
export function latestArticles(count = articles.length): Article[] {
  return [...articles].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, count);
}

/**
 * "2026-05-20" -> "20 mai 2026". Dates are calendar days, so format them in UTC:
 * otherwise a build machine west of UTC renders the previous day.
 */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("ro-RO", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
