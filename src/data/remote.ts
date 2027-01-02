import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/seo";
import { site } from "./site";

// Conținutul paginii /la-distanta: vânzarea unei locuințe când proprietarul e în altă țară.
const title = "Vânzare apartament în București din străinătate";
const description =
  "Locuiești în altă țară și vinzi o casă în București? Mă ocup de chei, vizite și acte. Tu decizi prețul și ofertele, la telefon sau în scris.";

// Un openGraph propriu înlocuiește tot ce vine din layout, inclusiv imaginea, deci o repetăm aici.
const shareImage = "/opengraph-image";

export const remoteMeta: Metadata = {
  title,
  description,
  alternates: { canonical: "/la-distanta" },
  openGraph: { title, description, url: "/la-distanta", siteName: site.name, type: "website", locale: "ro_RO", images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

/** Serviciul, pentru Google și motoarele AI. */
export const remoteServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Vânzarea locuinței din București pentru proprietari din străinătate",
  serviceType: "Reprezentarea vânzătorului",
  description,
  url: absoluteUrl("/la-distanta"),
  provider: { "@id": absoluteUrl("/#agent") },
  areaServed: { "@type": "City", name: "București" },
  audience: { "@type": "Audience", audienceType: "Proprietari care locuiesc în străinătate" },
};

/** Răspunsul scurt de sub cele două liste: trebuie să se înțeleagă și citat singur. */
export const remoteAnswer = {
  q: "Pot să vând o locuință din București dacă locuiesc în altă țară?",
  a: "Da, și nu trebuie să te muți înapoi pentru asta. Alice Necula, agent imobiliar în nordul Bucureștiului, se ocupă la fața locului de chei, pregătire, vizite și acte. Tu hotărăști de la distanță prețul, cheltuielile și răspunsul la oferte. Poți semna și printr-un împuternicit cu procură, în forma confirmată de notar.",
};

export const remoteLead =
  "Începem prin a separa ce trebuie făcut la proprietate de ce poți decide la telefon sau în scris.";

type Item = { title: string; text: string };

export const start: { intro: string[]; items: Item[] } = {
  intro: [
    "Stabilim cine are cheile, ce acte sunt disponibile și când te pot contacta.",
    "Verificăm cu notarul din timp variantele de semnare și dacă trebuie să planifici o deplasare.",
  ],
  items: [
    { title: "Cheile", text: "Sunt la o rudă, la un vecin, la un chiriaș? Notăm câte seturi există și cine mai poate intra în casă." },
    { title: "Actele", text: "Îmi trimiți poze cu ce ai la tine. Facem lista cu ce lipsește și de unde se obține." },
    { title: "Programul tău", text: "Îmi spui ce oră e la tine, când poți răspunde și ce preferi: telefon, mesaj sau email." },
    { title: "Semnarea", text: "Întrebăm notarul dacă poți semna prin procură sau e mai bine să vii. Afli din timp ce formalități are fiecare variantă." },
  ],
};

export const handled: { intro: string; items: Item[] } = {
  intro:
    "Preiau accesul pe bază de inventar, organizez pregătirea și vizitele, urmăresc documentele și centralizez întrebările cumpărătorilor.",
  items: [
    { title: "Accesul", text: "Primesc cheile cu un inventar: câte seturi, ce rămâne în casă și în ce stare, cu fotografii. Avem amândoi același document." },
    { title: "Pregătirea", text: "Îți spun ce merită făcut și ce nu. Curățenia, reparațiile mici și fotografiile se programează după ce aprobi costul." },
    { title: "Vizitele", text: "Vorbesc cu cei interesați și îi însoțesc prin casă. Apoi îți spun ce au întrebat și ce i-a oprit." },
    { title: "Documentele", text: "Țin lista cu ce avem, ce lipsește și ce expiră, ca dosarul să fie gata înainte de notar." },
    { title: "Întrebările", text: "Cumpărătorii mă sună pe mine. La tine ajunge doar ce are nevoie de răspunsul tău." },
  ],
};

export const decided: { intro: string; items: Item[] } = {
  intro:
    "Îmi confirmi limitele mandatului: ce pot negocia în numele tău și de unde trebuie să te întreb. Ultimul cuvânt este al tău.",
  items: [
    { title: "Prețul", text: "Cu ce sumă ieșim pe piață și sub ce prag nu discut fără acordul tău." },
    { title: "Cheltuielile", text: "Cât se poate cheltui pentru pregătire și de la ce sumă te întreb înainte." },
    { title: "Termenele", text: "Când poți preda casa și cât timp ai nevoie pentru lucrurile din ea." },
    { title: "Ce rămâne în casă", text: "Ce se vinde cu locuința, ce păstrezi și cine ridică lucrurile tale." },
    { title: "Oferta", text: "Primești fiecare ofertă în scris, cu prețul, condițiile și recomandarea mea. Răspunzi: da, nu sau mai negociem." },
  ],
};

export const remoteFaqs = [
  {
    q: "Trebuie să vin în țară ca să vând?",
    a: "Nu neapărat. Poți împuternici pe cineva printr-o procură autentică, care să prevadă expres vânzarea locuinței. Se poate semna la un consulat al României sau la un notar din țara în care locuiești. Procura de la un notar străin poate avea nevoie de apostilă și de traducere, așa că întrebăm întâi notarul care se ocupă de vânzare.",
  },
  {
    q: "Când mă ocup de procură?",
    a: "Cât mai devreme, după ce notarul confirmă ce trebuie să conțină. Programările la consulat pot dura, iar un text greșit înseamnă încă un drum.",
  },
  {
    q: "Ce acte trebuie pregătite pentru vânzare?",
    a: "De obicei: actul de proprietate, documentația cadastrală și extrasul de carte funciară, certificatul fiscal, certificatul de performanță energetică și, la apartamente, adeverința de la asociația de proprietari. Notarul poate cere și altele, de exemplu certificatul de căsătorie. Îmi trimiți ce ai, iar eu urmăresc ce lipsește.",
  },
  {
    q: "Cât costă serviciul?",
    a: "Comisionul este de 3% din prețul de vânzare și se achită la finalizarea tranzacției. La semnarea contractului se plătește o taxă de listare de 1000 de lei, care se scade din comision la vânzare și nu se returnează dacă proprietatea nu se vinde. Procura, traducerile și celelalte acte se plătesc separat.",
  },
  {
    q: "În ce zone din București lucrezi?",
    a: "În Sectorul 1 și în nordul Bucureștiului, cu case și apartamente: Băneasa, Aviației, Domenii, Bucureștii Noi, Herăstrău, Pipera și zonele din jur.",
  },
  {
    q: "Ce fac dacă în casă locuiește un chiriaș?",
    a: "Îmi trimiți contractul de închiriere. Vedem până când este valabil și ce spune despre vizite, apoi stabilim cum îl anunțăm, înainte să publicăm anunțul.",
  },
  {
    q: "Dacă locuința are mai mulți proprietari?",
    a: "Stabilim de la început cine vorbește în numele tuturor și cum confirmă fiecare deciziile. Notarul ne spune cine trebuie să semneze și cum.",
  },
];

export const remoteSources = [
  { label: "Codul civil, art. 2013: forma mandatului", href: "https://legeaz.net/noul-cod-civil/art-2013-forma-mandatului-mandatul-cu-reprezentare-contractul-de-mandat" },
  { label: "Codul civil, art. 2016: împuternicirea expresă pentru vânzare", href: "https://legeaz.net/noul-cod-civil/art-2016-intinderea-mandatului-mandatul-cu-reprezentare-contractul-de-mandat" },
  { label: "Ghișeul Consular Online, pentru programări la consulat", href: "https://www.econsulat.ro/" },
];

export const remoteNote =
  "Informații generale, nu consultanță juridică. Notarul confirmă ce se aplică în situația ta.";
