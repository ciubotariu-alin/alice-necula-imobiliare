import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/seo";
import { site } from "./site";

// Pagina-mamă /situatii: fiecare situație duce la pagina ei sau, până există una, la formular.
const title = "Cum vinzi casa în București, după situația ta";
const description =
  "Ai moștenit casa, locuiești în altă țară, vinzi ca să cumperi sau ai încercat deja? Vezi cu ce începi în situația ta, la o vânzare în București.";

// Un openGraph propriu înlocuiește tot ce vine din layout, inclusiv imaginea, deci o repetăm aici.
const shareImage = "/opengraph-image";

export const situationsMeta: Metadata = {
  title,
  description,
  alternates: { canonical: "/situatii" },
  openGraph: { title, description, url: "/situatii", siteName: site.name, type: "website", locale: "ro_RO", images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

export type Situation = {
  id: string;
  /** Propoziția în care se recunoaște proprietarul. */
  quote: string;
  /** Primul pas. */
  first: string;
  /** Lipsește cât timp situația nu are pagină proprie. */
  href?: string;
  cta?: string;
};

export const situations: Situation[] = [
  {
    id: "mostenire",
    quote: "Am moștenit casa.",
    first: "Vedem ce acte aveți și ce cere notarul.",
    href: "/casa-mostenita",
    cta: "Cum se vinde o casă moștenită",
  },
  {
    id: "strainatate",
    quote: "Locuiesc în altă țară.",
    first: "Aflăm cine are cheile și cum poți semna.",
    href: "/la-distanta",
    cta: "Cum vinzi din străinătate",
  },
  {
    id: "cumpar",
    quote: "Vând ca să pot cumpăra.",
    first: "Calculăm cu ce bani rămâi după vânzare.",
    href: "/vand-si-cumpar",
    cta: "Vinzi întâi sau cumperi întâi",
  },
  {
    id: "incercat",
    quote: "Am încercat deja să vând.",
    first: "Aflăm ce s-a întâmplat până acum.",
    href: "/am-incercat-deja",
    cta: "Cum reluăm vânzarea",
  },
  {
    id: "locuiesc",
    quote: "Încă locuiesc în casa pe care o vând.",
    first: "Grupăm vizitele în câteva ore pe săptămână.",
    href: "/locuiesc-in-casa",
    cta: "Cum vinzi casa în care locuiești",
  },
  {
    id: "timp",
    quote: "Nu am timp să mă ocup.",
    first: "Stabilim cum și când te pot întreba.",
    href: "/locuiesc-in-casa#timp",
  },
  {
    id: "teren",
    quote: "Vând o casă cu teren.",
    first: "Comparăm ce scrie în acte cu ce este pe teren.",
  },
  {
    id: "discretie",
    quote: "Nu vreau să se știe că vând eu.",
    first: "Hotărâm ce nu se vede în fotografii și în anunț.",
    href: "/discretie",
    cta: "Cum vinzi fără numele tău în anunț",
  },
];

/** Câte o situație pentru fiecare pagină; cele cu # duc la o secțiune a alteia. */
export const withPage = situations.filter((s) => s.href && !s.href.includes("#"));

export const groups = [
  { title: "Casa și actele", text: "Când casa vine cu o poveste sau cu hârtii de lămurit.", ids: ["mostenire", "teren"] },
  { title: "Timpul tău", text: "Când ești departe, ocupat sau încă locuiești în ea.", ids: ["strainatate", "locuiesc", "timp"] },
  { title: "Planul tău", text: "Când vânzarea depinde de altceva decât de preț.", ids: ["cumpar", "incercat", "discretie"] },
].map((g) => ({ ...g, items: g.ids.map((id) => situations.find((s) => s.id === id)!) }));

export const situationsPageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: title,
  description,
  url: absoluteUrl("/situatii"),
  inLanguage: "ro-RO",
  publisher: { "@id": absoluteUrl("/#agent") },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: withPage.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.cta, url: absoluteUrl(s.href!) })),
  },
};

/** Răspunsul scurt: trebuie să se înțeleagă și citat singur. */
export const situationsAnswer = {
  q: "Cu ce începi când vrei să vinzi o casă în București?",
  a: "Cu situația ta, nu cu anunțul. La o casă moștenită începi cu succesiunea, din străinătate cu procura și cheile, iar dacă vinzi ca să cumperi, cu banii care îți rămân. Alice Necula, agent imobiliar în nordul Bucureștiului, reprezintă exclusiv vânzători și stabilește cu fiecare primii pași.",
};

type Item = { title: string; text: string };

export const constant: Item[] = [
  { title: "Lucrez doar pentru tine", text: "Reprezint exclusiv proprietarii care vând. Nu am servicii pentru cumpărători." },
  { title: "Prețul vine din date", text: "Îți arăt pe ce mă bazez când îți recomand o sumă." },
  { title: "Sunt la fiecare vizită", text: "Apoi îți spun ce a zis fiecare cumpărător." },
  { title: "Ultimul cuvânt e al tău", text: "Eu recomand și negociez. Tu hotărăști." },
];

export const combos: Item[] = [
  { title: "Moștenire și străinătate", text: "Începem cu notarul, ca să rezolvăm odată succesiunea și procura." },
  { title: "Cumperi, dar ai încercat deja", text: "Aflăm de ce nu s-a vândut, apoi refacem calendarul mutării." },
  { title: "Locuiești în casă și vrei discreție", text: "Vizite programate din timp, cu cumpărători calificați, fără numele tău în anunț." },
];

export const situationsFaqs = [
  {
    q: "Ce fac dacă situația mea nu e în listă?",
    a: "Îmi scrii în câteva rânduri ce vinzi și ce te oprește. Îți răspund cu primii pași sau îți spun la cine să mergi întâi, de exemplu la notar sau la bancă.",
  },
  {
    q: "Ce fac dacă mă regăsesc în mai multe situații?",
    a: "Le luăm în ordinea în care se blochează una pe alta. De obicei actele vin primele, apoi banii și termenele, iar anunțul la final.",
  },
  {
    q: "Costă mai mult dacă situația e complicată?",
    a: "Comisionul este de 3% din prețul de vânzare, fără TVA adăugat, și se achită la finalizarea tranzacției. La semnarea contractului se plătește o taxă de listare de 1000 de lei, care se scade din comision la vânzare și nu se returnează dacă proprietatea nu se vinde. Notarul și actele se plătesc separat.",
  },
  {
    q: "În ce zone din București lucrezi?",
    a: "În Sectorul 1 și în nordul Bucureștiului, cu case și apartamente: Băneasa, Aviației, Domenii, Bucureștii Noi, Herăstrău, Pipera și zonele din jur.",
  },
];
