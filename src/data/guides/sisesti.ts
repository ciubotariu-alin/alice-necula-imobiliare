import { src } from "./common";
import type { Guide } from "./types";

export const sisesti: Guide = {
  slug: "sisesti",
  name: "Sisești",
  inName: "în Sisești",
  description: "Ghidul zonei Sisești, Sector 1: case și ansambluri noi între Lacul Grivița și Pădurea Băneasa, prețurile din ianuarie 2027 și ce verifici la vânzare.",
  tagline: "Case și ansambluri noi între Lacul Grivița și Pădurea Băneasa.",
  hero: "/images/cartiere/sisesti-padure.webp",
  facts: [
    { value: "3,5 km", label: "are șoseaua Sisești", note: "patru benzi" },
    { value: "1,4 km", label: "până la metrou", note: "Străulești, linie dreaptă" },
    { value: "48 ha", label: "așteaptă un cartier nou", note: "proiectul Vastint, fără autorizație" },
  ],
  intro: [
    "Sisești este zona din jurul Șoselei Gheorghe Ionescu-Sisești, în nord-vestul Sectorului 1. La sud are Lacul Grivița, la nord Pădurea Băneasa.",
    "Este o zonă rezidențială tânără. S-a construit repede, iar serviciile și locurile de parcare au rămas în urmă. Pe de altă parte, puține locuri din oraș au și lac, și pădure atât de aproape.",
  ],
  keyPoints: [
    "Case, vile și ansambluri de apartamente, cele mai multe noi.",
    "Lacul Grivița și Pădurea Băneasa, de o parte și de alta.",
    "Stația de metrou Străulești are parcare Park & Ride.",
    "Pe șoseaua principală nu există locuri publice de parcare.",
  ],
  places: {
    id: "natura",
    menu: "Natura",
    title: "Între lac și pădure",
    text: [
      "Pădurea Băneasa, rămasă din vechii Codri ai Vlăsiei, este cel mai mare trup de pădure legat de Capitală. Din unele străzi ajungi la marginea ei pe jos.",
      "În partea de sud, șoseaua merge paralel cu malul Lacului Grivița. Pe acest mal au fost descoperite așezări vechi, trecute pe lista monumentelor istorice.",
    ],
    photo: { image: "/images/cartiere/sisesti-case.webp", alt: "Case moderne acoperite de promoroacă, iarna", caption: "Case pe Drumul Piscul Rusului, iarna" },
  },
  transport: {
    lead: "Cea mai folosită legătură este metroul de la Străulești, capătul magistralei M4.",
    stations: [
      { name: "Străulești (M4)", note: "la circa 1,4 km de Drumul Piscul Moșului, cu Park & Ride" },
      { name: "Laminorului (M4)", note: "la circa 1,8 km" },
    ],
    text: "Autobuzul 205 trece prin zonă și merge până la Gara de Nord.",
    from: "din Drumul Piscul Moșului",
    distances: [
      { name: "Aeroportul Băneasa", v: 3.6 },
      { name: "Băneasa Shopping City", v: 3.8 },
      { name: "Arcul de Triumf", v: 5.4 },
      { name: "Piața Victoriei", v: 7.2 },
      { name: "Gara de Nord", v: 7.3 },
      { name: "Aeroportul Otopeni", v: 7.8 },
      { name: "Piața Universității", v: 9.4 },
    ],
  },
  daily: [
    { title: "Școli", items: ["Școala Aletheea, Drumul Piscul Moșului 10", "British International School, ciclul primar, Str. Petre S. Aurelian 72"] },
    { title: "Cumpărături", items: ["Kaufland, Șos. Gheorghe Ionescu-Sisești 6", "Băneasa Shopping City, la circa 4 km"] },
    { title: "Sănătate", items: ["Enayati Medical City, Șos. Gheorghe Ionescu-Sisești 8A"] },
  ],
  nearby: ["baneasa", "damaroaia", "bucurestii-noi", "straulesti"],
  projects: [
    { title: "Cartierul Vastint", status: "Fără autorizație, decembrie 2026", text: "Vastint a cumpărat în 2016 circa 48 de hectare și vrea să construiască peste 6.000 de locuințe. După zece ani, proiectul tot așteaptă aprobările de urbanism." },
  ],
  checks: [
    { title: "Terenul e într-un sit arheologic?", text: "Zona dintre malul nordic al Lacului Grivița și Șos. Gheorghe Ionescu-Sisești cuprinde situri de pe lista monumentelor istorice, printre care Străulești–Măicănești. Acolo, orice construcție poate avea nevoie de cercetare arheologică." },
    { title: "Locul de parcare se vinde cu locuința?", text: "Pe șosea nu se poate parca, iar un loc în ansamblu ajungea în 2025 la 20.000 €. Spune din anunț dacă e inclus în preț și pregătește-i actele." },
    { title: "Strada e publică și are utilități?", text: "Unele străzi din nordul Sectorului 1 sunt private sau nu au canalizare. Cumpărătorul cu credit va avea nevoie de dovada accesului la un drum public." },
  ],
  faqs: [
    { q: "Se scrie Sisești sau Șișești?", a: "Numele oficial al șoselei este Gheorghe Ionescu-Sisești, după agronomul cu același nume. În anunțuri apar ambele variante." },
    { q: "Ce metrou este aproape de Sisești?", a: "Străulești, capătul magistralei M4, la circa 1,4 km de Drumul Piscul Moșului în linie dreaptă. Stația are parcare Park & Ride." },
    { q: "Se construiește cartierul IKEA din Sisești?", a: "Nu încă. Terenul aparține Vastint, companie din același grup cu IKEA. La sfârșitul lui 2026, proiectul nu avea autorizație de construire." },
  ],
  sources: [
    { label: "Bugetul.ro: Șoseaua Sisești și lipsa parcărilor, aprilie 2025", href: "https://www.bugetul.ro/drumul-din-bucuresti-de-aproape-4-kilometri-care-nu-are-niciun-loc-de-parcare-soseaua-se-afla-in-nordul-capitalei-si-este-destul-de-circulata/" },
    { label: "Economica: terenul Vastint din Sisești", href: "https://www.economica.net/efectul-inter-ikea-pe-piata-imobiliara-din-bucuresti--zona-care-devine-punct-fierbinte-pentru-constructia-de-locuinte_116158.html" },
    { label: "bucuresti.ro: Pădurea Băneasa", href: "https://www.bucuresti.ro/articole/padurea-baneasa-ultimul-fragment-ramas-din-codrii-vlasiei-povestea-parcului-natural-de-la-marginea-bucurestiului-2483" },
    src.vastint, src.monuments, src.dirtRoads, src.metroStations,
  ],
};
