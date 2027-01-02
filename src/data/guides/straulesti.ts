import { src } from "./common";
import type { Guide } from "./types";

export const straulesti: Guide = {
  slug: "straulesti",
  name: "Străulești",
  inName: "în Străulești",
  description: "Ghidul zonei Străulești, Sector 1: capătul metroului M4, lacurile, ansamblurile noi, prețurile din ianuarie 2027 și ce verifici înainte să vinzi.",
  tagline: "Capătul metroului M4, între lacuri și ieșirea spre Mogoșoaia.",
  hero: "/images/cartiere/straulesti-lac.webp",
  facts: [
    { value: "7 stații", label: "până la Gara de Nord", note: "cu metroul M4, fără schimbare" },
    { value: "660", label: "locuri de parcare la metrou", note: "Park & Ride" },
    { value: "4,5 ha", label: "pentru o promenadă la lac", note: "terenuri cumpărate de Sectorul 1" },
  ],
  intro: [
    "Străulești este în nord-vestul Sectorului 1, la capătul Bulevardului Bucureștii Noi și pe Șoseaua București-Târgoviște, spre Mogoșoaia. Are Lacul Străulești într-o parte și Lacul Grivița în cealaltă.",
    "Zona amestecă străzi de case cu ansambluri de apartamente noi. În anunțuri apare des ca „Bucureștii Noi” sau „Sisești”. Când compari prețuri, uită-te la stradă și la distanța până la metrou, nu la numele zonei.",
  ],
  keyPoints: [
    "Metrou din 2017, cu parcare Park & Ride lângă stație.",
    "Case și ansambluri noi, aproape de două lacuri.",
    "Magazine mari pe Șoseaua București-Târgoviște.",
    "Puține oferte la vânzare, deci media de preț este orientativă.",
  ],
  history: {
    title: "De la satul medieval la metrou",
    items: [
      { year: "Secolul III", text: "Pe malul Lacului Grivița exista deja o așezare. Arheologii au găsit aici urme din aproape două milenii." },
      { year: "Secolele XV–XVI", text: "Pe același loc se afla satul medieval Măicănești." },
      { year: "1960", text: "Muzeul București începe săpăturile. Au urmat 19 campanii." },
      { year: "2004", text: "Situl Străulești–Măicănești intră în categoria A a monumentelor istorice." },
      { year: "2017", text: "Pe 31 martie se deschide stația de metrou Străulești, capătul magistralei M4." },
    ],
    photo: { image: "/images/cartiere/straulesti-metrou.webp", alt: "Peronul stației de metrou Străulești, cu pereți verzi și portocalii", caption: "Stația de metrou Străulești" },
  },
  places: {
    id: "natura",
    menu: "Lacurile",
    title: "Două lacuri și o promenadă în pregătire",
    text: [
      "Lacul Străulești și Lacul Grivița fac parte din salba de lacuri de pe Colentina. Unele ansambluri noi sunt construite aproape de mal.",
      "Parcul și Palatul Mogoșoaia sunt la circa 4 km de stația de metrou, în linie dreaptă.",
    ],
  },
  transport: {
    lead: "Stația Străulești este capătul magistralei M4. Ajungi direct la Gara de Nord, după șapte stații.",
    stations: [
      { name: "Străulești (M4)", note: "pe Bd. Bucureștii Noi, cu Park & Ride" },
      { name: "Laminorului (M4)", note: "următoarea stație spre centru" },
    ],
    text: "Parcarea de la metrou are 660 de locuri. Din august 2026 există și un abonament de șapte zile, cu 100 de lei. Autobuzul 205 merge până la Gara de Nord.",
    from: "din stația de metrou Străulești",
    distances: [
      { name: "Palatul Mogoșoaia", v: 3.9 },
      { name: "Aeroportul Băneasa", v: 4.3 },
      { name: "Băneasa Shopping City", v: 5.1 },
      { name: "Arcul de Triumf", v: 5.6 },
      { name: "Piața Victoriei", v: 7.2 },
      { name: "Gara de Nord", v: 7.2 },
      { name: "Aeroportul Otopeni", v: 8.2 },
      { name: "Piața Universității", v: 9.5 },
    ],
  },
  daily: [
    { title: "Școli", items: ["Școala Gimnazială nr. 13, Bd. Petrila 10-12", "Școala Gimnazială nr. 181, spre Bucureștii Noi"] },
    { title: "Cumpărături", items: ["Kaufland, Șos. București-Târgoviște 50", "Mega Image, Șos. București-Târgoviște 22A"] },
    { title: "Timp liber", items: ["Ștrandul Străulești", "Nitech Sport, Șos. București-Târgoviște 46"] },
  ],
  nearby: ["bucurestii-noi", "sisesti", "damaroaia", "pajura"],
  projects: [
    { title: "Promenada Verde", status: "Terenuri cumpărate, decembrie 2026", text: "Primăria Sectorului 1 a cumpărat cinci terenuri de lângă Lacul Străulești, cu aproape 9 milioane de euro. Vrea acolo spații verzi, alei și locuri de sport. Urmează proiectul și căutarea banilor pentru lucrări, deci nu există încă un termen." },
    { title: "Cartierul Vastint din Sisești", status: "Fără autorizație, decembrie 2026", text: "Pe circa 48 de hectare din zona vecină sunt plănuite peste 6.000 de locuințe. Dacă se construiește, va schimba traficul și oferta din tot nord-vestul." },
  ],
  checks: [
    { title: "Terenul e într-un sit arheologic?", text: "Pe lista monumentelor istorice sunt situri între Lacul Grivița și Șos. Gheorghe Ionescu-Sisești și pe malul sudic al Lacului Străulești. Acolo, orice construcție poate avea nevoie de cercetare arheologică." },
    { title: "Apartamentul nou are toate actele?", text: "Verifică dacă blocul are recepția la terminarea lucrărilor și dacă apartamentul și locul de parcare sunt înscrise în cartea funciară." },
    { title: "Cât durează pe jos până la metrou?", text: "Măsoară drumul real, nu linia dreaptă: lacurile și șoseaua îl pot lungi. Scrie minutele în anunț, pentru că aici metroul este un motiv important de cumpărare." },
  ],
  faqs: [
    { q: "Unde este Străulești?", a: "În nord-vestul Bucureștiului, în Sectorul 1, la capătul Bulevardului Bucureștii Noi și pe Șoseaua București-Târgoviște. Se învecinează cu Bucureștii Noi, Sisești și Mogoșoaia." },
    { q: "Ce metrou este în Străulești?", a: "Stația Străulești, capătul magistralei M4, deschisă pe 31 martie 2017. Până la Gara de Nord sunt șapte stații. Lângă ea este o parcare Park & Ride cu 660 de locuri." },
    { q: "Se face un parc la Lacul Străulești?", a: "Este în plan. La sfârșitul lui 2026, Primăria Sectorului 1 a anunțat că a cumpărat cinci terenuri, de peste 4,5 hectare, pentru proiectul „Promenada Verde”. Lucrările nu au început." },
  ],
  sources: [
    { label: "Buletin de București: terenurile pentru Promenada Verde, decembrie 2026", href: "https://buletin.de/bucuresti/primaria-sectorului-1-a-cumparat-cinci-terenuri-de-peste-45-hectare-langa-lacul-straulesti-pentru-proiectul-promenada-verde-investitia-ajunge-la-aproape-9-milioane-de-euro/" },
    { label: "Digi24: parcarea de la metrou Străulești, iulie 2026", href: "https://www.digi24.ro/stiri/metrorex-lanseaza-un-abonament-de-sapte-zile-parcarea-terminalului-multimodal-straulesti-cat-costa-3881415" },
    { label: "Antena 3: deschiderea stațiilor Laminorului și Străulești", href: "https://www.antena3.ro/economic/auto/metrorex-a-deschis-circulatia-in-statiile-de-metrou-laminorului-si-straulesti-406265.html" },
    { label: "Jurnalul: situl arheologic Străulești–Măicănești", href: "https://jurnalul.ro/special-jurnalul/daco-romani-contra-vile-de-lux-97168.html" },
    src.monuments, src.vastint, src.metroStations,
  ],
};
