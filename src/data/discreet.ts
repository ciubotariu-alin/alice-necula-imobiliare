import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/seo";
import { site } from "./site";

// Conținutul paginii /discretie: proprietari care nu vor să se știe că vând.
// Anunțul rămâne public; discreția privește numele proprietarului. Fără promisiuni despre un acord
// de confidențialitate până când documentul nu este făcut de un avocat.
const title = "Vânzare discretă: vinzi casa fără numele în anunț";
const description =
  "Nu vrei să se știe că vinzi casa din București? Anunțul e public, dar numele tău nu apare. Vezi cine îl află, când și ce trebuie spus prin lege.";

// Un openGraph propriu înlocuiește tot ce vine din layout, inclusiv imaginea, deci o repetăm aici.
const shareImage = "/opengraph-image";

export const discreetMeta: Metadata = {
  title,
  description,
  alternates: { canonical: "/discretie" },
  openGraph: { title, description, url: "/discretie", siteName: site.name, type: "website", locale: "ro_RO", images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

/** Data ultimei verificări a textelor și a surselor; se schimbă la fiecare revizie. */
export const discreetReviewed = { iso: "2027-01-02", label: "ianuarie 2027" };

export const discreetPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: title,
  url: absoluteUrl("/discretie"),
  inLanguage: "ro-RO",
  dateModified: discreetReviewed.iso,
  publisher: { "@id": absoluteUrl("/#agent") },
};

/** Serviciul, pentru Google și motoarele AI. */
export const discreetServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Vânzarea discretă a unei locuințe din București",
  serviceType: "Reprezentarea vânzătorului",
  description,
  url: absoluteUrl("/discretie"),
  provider: { "@id": absoluteUrl("/#agent") },
  areaServed: { "@type": "City", name: "București" },
  audience: { "@type": "Audience", audienceType: "Proprietari care nu vor să le fie cunoscută identitatea" },
};

/** Răspunsul scurt: trebuie să se înțeleagă și citat singur. */
export const discreetAnswer = {
  q: "Poți vinde o casă fără să se știe cine e proprietarul?",
  a: "În anunț și la vizite, da. Alice Necula, agent imobiliar în nordul Bucureștiului, publică anunțul fără numele proprietarului, răspunde ea la telefon și este prezentă la toate vizitele. Cumpărătorul află numele după ce oferta este acceptată, când actele ajung la el, la notar și la bancă. Cartea funciară rămâne publică, deci anonimatul nu poate fi total.",
};

type Item = { title: string; text: string };

/** Întrebările pe care le pun cumpărătorii și răspunsul lui Alice. */
export const talk = [
  { q: "Cine e proprietarul?", a: "O persoană pe care o reprezint. Numele îl aflați după ce oferta este acceptată." },
  { q: "De ce vinde?", a: "Motivul este personal. Despre casă, vă răspund la orice." },
  { q: "Unde este exact?", a: "Vă spun la telefon, înainte de vizită, după ce vedem dacă vi se potrivește." },
  { q: "Pot să vorbesc direct cu el?", a: "Îmi spuneți mie ce vreți să aflați și vă aduc răspunsul." },
];

export const prepare: Item[] = [
  { title: "Fotografiile", text: "Fără portrete, diplome, plicuri sau numărul mașinii. Ne uităm și la ce se vede pe fereastră." },
  { title: "Adresa", text: "De obicei apare în anunț. Dacă nu vrei, scriem doar zona. Cumpărătorul o află de la mine, la telefon, înainte de vizită." },
  { title: "Telefonul", text: "În anunț apare numărul meu. Toate întrebările ajung la mine." },
  { title: "Vizitele", text: "Vin doar cumpărători calificați. Sunt prezentă la toate, deci nu trebuie să fii acolo." },
];

export const limits: Item[] = [
  { title: "Anunțul este public", text: "Nu vând pe ascuns. Casa trebuie să ajungă la cât mai mulți cumpărători, ca prețul să fie cel bun." },
  { title: "Vecinii o pot recunoaște", text: "Cine ți-a fost în casă o poate recunoaște din fotografii. Alegem împreună ce arătăm." },
  { title: "Cartea funciară se poate consulta", text: "Oricine poate cerceta o carte funciară, fără să spună de ce. E un motiv bun să nu publicăm adresa." },
  { title: "Cumpărătorul îți află numele", text: "După ce accepți oferta, actele ajung la el, la notar și la bancă. Numele tău apare în ele." },
];

/** Ce nu intră în discreție: obligațiile vânzătorului din Codul civil. */
export const legal: { title: string; text: string; articles: number[] }[] = [
  {
    title: "Defectele ascunse",
    text: "Răspunzi pentru ele chiar dacă nu le-ai cunoscut, dacă nu ați convenit altfel. De cele pe care le știai nu te poate scăpa nicio clauză.",
    articles: [1707, 1708],
  },
  {
    title: "Drepturile altora asupra casei",
    text: "Dacă altcineva are un drept asupra casei, cumpărătorul trebuie să afle înainte de vânzare. Altfel răspunzi tu.",
    articles: [1695],
  },
  {
    title: "Ce se cuvine să știe",
    text: "O tăcere frauduloasă despre ceva ce trebuia spus poate duce la anularea contractului.",
    articles: [1214],
  },
  {
    title: "Buna-credință",
    text: "Se cere de la prima discuție până la ultimul act. Nu se poate renunța la ea prin contract.",
    articles: [1170, 1183],
  },
];

export const discreetFaqs = [
  {
    q: "Cine află că eu vând casa?",
    a: "Cumpărătorul a cărui ofertă ai acceptat-o, notarul și, dacă e cazul, banca. Cei care văd anunțul sau vin la vizită nu află numele tău de la mine.",
  },
  {
    q: "Poți vinde casa fără anunț public?",
    a: "Nu. Lucrez doar cu anunț public, pentru că o casă văzută de puțini oameni se vinde greu la prețul ei. Ce rămâne discret este identitatea ta.",
  },
  {
    q: "Poate afla cineva singur cine e proprietarul?",
    a: "Da, dacă știe exact despre ce locuință e vorba. Codul civil permite oricui să cerceteze o carte funciară, fără să justifice un interes. De aceea poți alege să nu publicăm adresa.",
  },
  {
    q: "Apare adresa în anunț?",
    a: "De obicei, da. Dacă nu vrei, publicăm doar zona. Cumpărătorul află adresa la telefon, după ce vorbesc cu el și văd că locuința i se potrivește, înainte de vizită.",
  },
  {
    q: "Când îmi află cumpărătorul numele?",
    a: "După ce îi accepți oferta, când actele ajung la el, la notar și la bancă. Până atunci vorbește cu mine.",
  },
  {
    q: "Îi spui cumpărătorului de ce vând?",
    a: "Nu. Motivul vânzării este o informație personală. Divorțul, banii sau mutarea nu schimbă casa. Dacă motivul ține însă de locuință, de exemplu o infiltrație sau un litigiu, acel lucru trebuie spus.",
  },
  {
    q: "Trebuie să fiu la vizite?",
    a: "Nu, iar dacă vrei discreție e mai bine să nu fii. Sunt prezentă la toate vizitele și îți spun după fiecare cum a reacționat cumpărătorul.",
  },
  {
    q: "Cât costă serviciul?",
    a: "Comisionul este de 3% din prețul de vânzare și se achită la finalizarea tranzacției. La comision nu se adaugă TVA. La semnarea contractului se plătește o taxă de listare de 1000 de lei, care se scade din comision la vânzare și nu se returnează dacă proprietatea nu se vinde.",
  },
];

/** Adresa unui articol din Codul civil. */
export const civilCode = (article: number) => `https://avocatcivil.net/ncc-actualizat-comentat/art-${article}`;

export const discreetSources = [
  { label: "Codul civil, art. 883: cine poate cerceta cartea funciară", href: civilCode(883) },
  { label: "art. 1170: buna-credință", href: civilCode(1170) },
  { label: "art. 1183: buna-credință în negocieri", href: civilCode(1183) },
  { label: "art. 1214: dolul", href: civilCode(1214) },
  { label: "art. 1695: drepturile altora asupra bunului", href: civilCode(1695) },
  { label: "art. 1707: defectele ascunse", href: civilCode(1707) },
  { label: "art. 1708: limitarea garanției", href: civilCode(1708) },
];
