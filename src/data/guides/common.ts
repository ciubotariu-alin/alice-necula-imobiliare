import type { Link } from "./types";

// Date și surse folosite de mai multe ghiduri. La actualizare: schimbă cifra, data și sursa.
export const updated = { iso: "2027-01-01", label: "ianuarie 2027" };

export const priceNames: Record<string, string> = {
  "1-mai": "1 Mai",
  aviatiei: "Aviației",
  baneasa: "Băneasa",
  "bucurestii-noi": "Bucureștii Noi",
  damaroaia: "Dămăroaia",
  domenii: "Domenii",
  floreasca: "Floreasca",
  grivita: "Grivița",
  pajura: "Pajura",
  sisesti: "Sisești",
  straulesti: "Străulești",
  victoriei: "Victoriei",
};

export const taxChecks = [
  {
    title: "De cât timp ești proprietar?",
    text: "Impozitul pe venitul din vânzare este de 3% dacă ai locuința de cel mult trei ani și de 1% dacă o ai de mai mult timp. Îl reține notarul.",
  },
  {
    title: "Ai plătit impozitul local?",
    text: "Pentru 2027, impozitul pe locuință în București este 0,1% din valoarea de calcul. Dacă plătești tot anul până la 31 martie, ai reducere de 10%.",
  },
];

const wiki = "https://ro.wikipedia.org/wiki/";
export const src = {
  monuments: { label: "Lista monumentelor istorice, Sectorul 1", href: wiki + "Lista_monumentelor_istorice_din_Bucure%C8%99ti,_sector_1" },
  heritageLaw: { label: "Legea 422/2001 privind monumentele istorice", href: "https://oar.archi/wp-content/uploads/2024/06/Legea-422_2001-privind-protejarea-monumentelor-istorice.pdf" },
  m6: { label: "Economica: stadiul magistralei M6, noiembrie 2026", href: "https://www.economica.net/metroul-de-otopeni-37_1003841.html" },
  m6Deadline: { label: "Evenimentul Zilei: termenul magistralei M6", href: "https://evz.ro/vesti-de-ultima-ora-despre-magistrala-m6-de-metrou-ministrul-transporturilor-anunta-cat-s-a-avansat-pe-santierul-1-mai-otopeni.html" },
  trams: { label: "bucuresti.ro: șantierele de tramvai, decembrie 2026", href: "https://www.bucuresti.ro/articole/cum-au-avansat-santierele-de-linii-de-tramvai-in-2026-cati-kilometri-au-fost-modernizati-unde-au-inceput-santiere-noi-si-ce-proiecte-au-ramas-blocate-2994" },
  markets: { label: "Agerpres: strategia piețelor din Sectorul 1, august 2026", href: "https://agerpres.ro/administratie/2026/08/05/sector-1-piete-agroalimentare-mai-moderne-si-mai-multe-piete-volante-in-sectorul-1--1582533" },
  passages: { label: "Newsweek: finanțarea pasajelor și a Podului Băneasa, decembrie 2026", href: "https://newsweek.ro/actualitate/primaria-capitalei-va-demara-lucrari-la-pasajele-din-bucuresti-doar-in-zonele-unde-nu-exista-alte-santiere" },
  metroStations: { label: "Wikipedia: stațiile de metrou din București", href: "https://en.wikipedia.org/wiki/List_of_Bucharest_metro_stations" },
  baneasaWiki: { label: "Wikipedia: Băneasa", href: wiki + "B%C4%83neasa_(cartier)" },
  saferRoads: { label: "Economica: siguranța rutieră în Băneasa, decembrie 2026", href: "https://www.economica.net/?p=1008811" },
  dirtRoads: { label: "Asociația Băneasa 21: străzi fără apă și canalizare", href: "https://www.baneasa21.ro/category/utilitati-zona-de-nord/" },
  vastint: { label: "Forbes România: proiectul Vastint din Sisești, decembrie 2026", href: "https://www.forbes.ro/investitii-imobiliare-de-12-miliarde-de-euro-blocate-in-bucuresti-539307" },
  mihalache: { label: "Newsweek: modernizarea Bd. Ion Mihalache, mai 2026", href: "https://newsweek.ro/actualitate/foto-cum-va-fi-modernizat-bd-ion-mihalache-1-banda-pe-sens-pentru-masini-sute-de-parcaje-desfiintate" },
  chibrit: { label: "B365: Grivița-Chibrit, cartierul ceferiștilor", href: "https://b365.ro/eu-traiesc-intr-un-chibrit-grivita-chibrit-cartier-de-ceferisti-din-bucuresti-astazi-fara-ceferisti-482118/" },
  pajura: { label: "B365: istoria cartierului Pajura", href: "https://b365.ro/pajura-perla-coroanei-verzi-din-bucurestii-noi-cartierul-unde-a-stat-emil-constantinescu-paradoxal-in-comunism-unii-au-avut-voie-sa-si-faca-vile-prntre-blocuri-596475/" },
  amccrs: { label: "AMCCRS: clădiri cu risc seismic în București", href: "https://amccrs-pmb.ro/" },
} satisfies Record<string, Link>;

/** Surse care apar la finalul fiecărui ghid. */
export const commonSources: Link[] = [
  { label: "oferteimobiliare.ro: prețuri pe cartiere în București, ianuarie 2027", href: "https://www.oferteimobiliare.ro/indici-imobiliare/bucuresti" },
  { label: "Financiarul: impozitele locale din București pentru 2027", href: "https://financiarul.ro/economie/bucurestiul-pastreaza-reducerea-de-10-la-impozitele-pe-cladiri-terenuri-si-masini-datorate-pentru-intregul-an-si-platite-integral-pana-la-31-martie-2027/" },
  { label: "Verifi: impozitul la vânzare, neschimbat pentru 2027", href: "https://verifi.ro/ghid/e-proprietatea-impozit-valoare-de-piata-2027" },
  { label: "OpenStreetMap: adrese, magazine și coordonate (© contribuitorii OpenStreetMap)", href: "https://www.openstreetmap.org/copyright" },
];

// Texte comune mai multor zone.
const m6End = "Structura întregii linii ar trebui să fie gata în prima parte a lui 2029. Circulația trenurilor vine după aceea.";
export const m6 = (stations: string) => ({ title: "Metroul spre Otopeni (M6)", status: "În lucru", text: `${stations} ${m6End}` });
export const tramLot4 = {
  title: "Liniile de tramvai",
  status: "În lucru din aprilie 2026",
  text: "Se refac 6,7 km de linie, din zona Pieței Victoriei, pe Calea Griviței și Bd. Ion Mihalache, până în Dămăroaia. Rețelele subterane găsite în alte poziții decât în planuri au întârziat lucrările.",
};
export const mihalachePlan = {
  title: "Bulevardul Ion Mihalache",
  status: "În pregătire, mai 2026",
  text: "Primăria Capitalei pregătește modernizarea celor 3,5 km de bulevard: piste de biciclete, trotuare noi și spații verzi. Imaginea prezentată arată o singură bandă pe sens pentru mașini și mai puține locuri de parcare.",
};
