import { src } from "./common";
import type { Guide } from "./types";

export const aviatiei: Guide = {
  slug: "aviatiei",
  name: "Aviației",
  inName: "în Aviației",
  description: "Ghidul cartierului Aviației, Sector 1: blocuri joase, metrou Aurel Vlaicu, prețurile din ianuarie 2027, școli și ce verifici înainte să vinzi.",
  tagline: "Blocuri joase din anii 1980, metrou și birouri, la câțiva pași de Parcul Herăstrău.",
  hero: "/images/cartiere/aviatiei-vedere.webp",
  facts: [
    { value: "3–4", label: "etaje au blocurile vechi", note: "construite după 1980" },
    { value: "M2", label: "metrou în cartier", note: "stația Aurel Vlaicu" },
    { value: "Linia 5", label: "tramvai repus în circulație", note: "martie 2026" },
  ],
  intro: [
    "Aviației se află în nord-estul Sectorului 1. La nord are Băneasa, la est Pipera, la sud Floreasca, iar la vest Parcul Herăstrău.",
    "Înainte de 1980 aici erau numai case. Au fost înlocuite cu blocuri mici, destinate mai ales angajaților din aviație, armată și poliție. De aici vine și numele.",
  ],
  keyPoints: [
    "Blocuri de trei și patru etaje, cu spații verzi între ele.",
    "Metrou direct spre Piața Victoriei și Piața Unirii, pe magistrala M2.",
    "Multe clădiri de birouri în jur, deci și cerere de chirie.",
    "La orele de vârf, traficul și parcarea sunt punctele slabe ale zonei.",
  ],
  housing: [
    { period: "După 1980", title: "Blocurile din cartier", text: "Clădiri de trei și patru etaje, așezate ordonat, cu verdeață între ele. Dau caracterul zonei." },
    { period: "După 2010", title: "Ansambluri noi", text: "În ianuarie 2027, 37 din cele 61 de apartamente scoase la vânzare erau în clădiri din 2010 sau mai noi." },
    { period: "Spre margini", title: "Casele rămase", text: "Pe unele străzi mai găsești case și curți, din vremea de dinainte de blocuri." },
  ],
  history: {
    title: "Un cartier mic, refăcut din temelii",
    items: [
      { year: "Până în 1980", text: "Zona de la sud de aeroportul Băneasa este formată aproape numai din case cu curte." },
      { year: "Anii 1980", text: "Casele sunt demolate, iar în locul lor apar blocurile de trei și patru etaje." },
      { year: "1987", text: "Se deschide stația de metrou Aurel Vlaicu, pe 24 octombrie." },
      { year: "După 2000", text: "Apar clădirile de birouri din jurul Căii Floreasca și al Șoselei Pipera." },
      { year: "2026", text: "Pe 8 martie, tramvaiul 5 circulă din nou, după mai bine de doi ani de lucrări." },
    ],
    photo: { image: "/images/cartiere/aviatiei-promenada.webp", alt: "Terasa de pe acoperișul Promenada Mall", caption: "Terasa Promenada Mall, la 300 de metri de metrou" },
  },
  transport: {
    lead: "Este una dintre puținele zone din nord cu metrou și tramvai în mijlocul cartierului.",
    stations: [
      { name: "Aurel Vlaicu (M2)", note: "în cartier, deschisă în 1987" },
      { name: "Pipera (M2)", note: "la circa 1,3 km, capăt de linie" },
    ],
    text: "Tramvaiul 5 merge pe Str. Căpitan Aviator Alexandru Șerbănescu și pe Bd. Barbu Văcărescu. Linia a fost refăcută între Șos. Ștefan cel Mare și Podul Băneasa.",
    from: "de la stația Aurel Vlaicu",
    distances: [
      { name: "Promenada Mall", v: 0.3 },
      { name: "Arcul de Triumf", v: 2.2 },
      { name: "Aeroportul Băneasa", v: 2.3 },
      { name: "Piața Victoriei", v: 3.2 },
      { name: "Băneasa Shopping City", v: 3.2 },
      { name: "Piața Universității", v: 4.9 },
      { name: "Aeroportul Otopeni", v: 10.3 },
    ],
  },
  daily: [
    { title: "Școli", items: ["Școala Gimnazială „Herăstrău”, Str. Borșa 27", "Colegiul Tehnic „Edmond Nicolau”, Bd. Dimitrie Pompeiu 3"] },
    { title: "Sănătate", items: ["Ponderas Academic Hospital, Str. Nicolae G. Caramfil 85A", "Spitalul Medicover, Str. Pechea"] },
    { title: "Cumpărături", items: ["Promenada Mall, Calea Floreasca 246B", "Lidl și Mega Image, Str. Cpt. Av. Alexandru Șerbănescu", "Carrefour Market, Str. Zăgazului 13"] },
    { title: "Timp liber", items: ["Parcul Herăstrău, la vest de cartier", "Muzeul Național al Aviației Române, Șos. Fabrica de Glucoză 2-4"] },
  ],
  nearby: ["floreasca", "baneasa", "domenii", "victoriei"],
  projects: [
    { title: "Piața Aviației", status: "Strategie aprobată în august 2026", text: "Piața din cartier este pe lista celor cinci pe care Sectorul 1 vrea să le modernizeze. Termenul lucrărilor nu este anunțat." },
    { title: "Podul Băneasa", status: "Finanțare semnată în decembrie 2026", text: "Primăria Capitalei are bani pentru reabilitarea podului, care are fisuri și infiltrații. Lucrările vor începe doar după ce se eliberează alte șantiere din zonă." },
  ],
  checks: [
    { title: "Ai loc de parcare?", text: "Parcarea e una dintre primele întrebări ale cumpărătorilor de aici. Pregătește actele locului, dacă îl ai în proprietate, sau contractul cu administrația, dacă e închiriat." },
    { title: "Apartamentul e închiriat?", text: "Zona are mulți chiriași care lucrează în birourile din jur. Un contract înregistrat poate fi un avantaj pentru un investitor și o piedică pentru cine vrea să se mute imediat." },
  ],
  faqs: [
    { q: "Unde se află cartierul Aviației?", a: "În Sectorul 1, în nord-estul orașului, între Băneasa, Pipera, Floreasca și Parcul Herăstrău." },
    { q: "Are Aviației metrou?", a: "Da, stația Aurel Vlaicu, pe magistrala M2. Stația Pipera este la circa 1,3 km mai departe, în linie dreaptă." },
    { q: "Când au fost construite blocurile din Aviației?", a: "Cele vechi, de trei și patru etaje, sunt de după 1980. În ultimii ani s-au adăugat multe clădiri noi: mai mult de jumătate din apartamentele aflate la vânzare în ianuarie 2027 erau construite din 2010 încoace." },
  ],
  sources: [
    { label: "bucuresti.ro: povestea cartierului Aviației", href: "https://www.bucuresti.ro/articole/povestea-cartierului-aviatiei-din-bucuresti-zona-construita-pentru-pilotii-aeroportului-baneasa-637" },
    { label: "Wikipedia: Aviației", href: "https://ro.wikipedia.org/wiki/Avia%C8%9Biei" },
    src.trams, src.markets, src.passages, src.metroStations,
  ],
};
