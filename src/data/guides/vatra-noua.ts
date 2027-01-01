import { m6, src } from "./common";
import type { Guide } from "./types";

// Zonă cu puține surse publice: fără istorie, fără preț mediu propriu și fără poze cu licență liberă.
export const vatraNoua: Guide = {
  slug: "vatra-noua",
  name: "Vatra Nouă",
  inName: "în Vatra Nouă",
  description: "Ghidul zonei Vatra Nouă (Băneasa), Sector 1: unde se află, transport, școli, prețurile din zonele vecine și ce verifici înainte să vinzi.",
  tagline: "Partea rezidențială din nord-vestul Băneasei, între lac și pădure.",
  facts: [
    { value: "2,2 km", label: "până la Aeroportul Băneasa", note: "din Str. Petre S. Aurelian" },
    { value: "1,9 km", label: "până la metrou", note: "Laminorului, linie dreaptă" },
    { value: "8,5 km", label: "până la Aeroportul Otopeni", note: "linie dreaptă" },
    { value: "205", label: "autobuzul din zonă", note: "până la Gara de Nord" },
  ],
  intro: [
    "Vatra Nouă este continuarea Băneasei spre nord-vest. Limita dintre ele trece pe Strada Jandarmeriei, Șoseaua Gheorghe Ionescu-Sisești și Bulevardul Apicultorilor.",
    "În anunțuri apare de multe ori ca „Băneasa” sau „Sisești”. Când compari prețuri, uită-te la stradă, nu la numele zonei.",
  ],
  keyPoints: [
    "Zonă rezidențială, între Lacul Băneasa și Pădurea Băneasa.",
    "Școala britanică și Universitatea Bioterra sunt în apropiere.",
    "Nu are metrou. Mașina sau autobuzul sunt necesare zi de zi.",
    "Nu are un preț mediu publicat separat.",
  ],
  transport: {
    lead: "Stațiile M4 sunt peste lac, la aproximativ doi kilometri.",
    stations: [
      { name: "Laminorului (M4)", note: "la circa 1,9 km" },
      { name: "Parc Bazilescu (M4)", note: "la circa 1,9 km" },
      { name: "Străulești (M4)", note: "la circa 2,4 km, cu Park & Ride" },
    ],
    text: "Autobuzul 205 leagă zona de Depoul Străulești și de Gara de Nord.",
    from: "din Str. Petre S. Aurelian 72",
    distances: [
      { name: "Aeroportul Băneasa", v: 2.2 },
      { name: "Băneasa Shopping City", v: 2.9 },
      { name: "Arcul de Triumf", v: 3.8 },
      { name: "Piața Victoriei", v: 5.6 },
      { name: "Gara de Nord", v: 5.8 },
      { name: "Piața Universității", v: 7.8 },
      { name: "Aeroportul Otopeni", v: 8.5 },
    ],
  },
  daily: [
    { title: "Școli", items: ["British International School, ciclul primar, Str. Petre S. Aurelian 72", "Școala Aletheea, Drumul Piscul Moșului 10", "Universitatea Bioterra"] },
    { title: "Cumpărături", items: ["Kaufland, Șos. Gheorghe Ionescu-Sisești 6", "Băneasa Shopping City, la circa 3 km"] },
    { title: "Sănătate", items: ["Enayati Medical City, Șos. Gheorghe Ionescu-Sisești 8A"] },
  ],
  nearby: ["baneasa", "damaroaia", "sisesti", "bucurestii-noi"],
  projects: [
    m6("Cele mai apropiate stații vor fi cele din Băneasa: Gara Băneasa și Aeroport Băneasa."),
    { title: "Cartierul Vastint din Sisești", status: "Fără autorizație, decembrie 2026", text: "Pe circa 48 de hectare din zona vecină sunt plănuite peste 6.000 de locuințe. Dacă se construiește, va schimba traficul și oferta din tot nord-vestul." },
  ],
  checks: [
    { title: "Strada are apă și canalizare?", text: "Asociația Băneasa 21 spune că aproximativ 70 de străzi din Sectorul 1 nu au încă apă și canalizare. Verifică ce racorduri are casa ta și pregătește contractele." },
    { title: "Accesul se face dintr-un drum public?", text: "În nordul orașului, unele străzi sunt private. Cumpărătorul cu credit va avea nevoie de dovada accesului, așa că lămurește situația înainte de anunț." },
  ],
  faqs: [
    { q: "Vatra Nouă face parte din Băneasa?", a: "Este vecină cu ea și apare des sub același nume în anunțuri. Limita trece pe Strada Jandarmeriei, Șoseaua Gheorghe Ionescu-Sisești și Bulevardul Apicultorilor." },
    { q: "Cât costă o locuință în Vatra Nouă?", a: "Nu există o medie publicată separat. În ianuarie 2027, apartamentele se cereau, în medie, cu 3.003 € pe metru pătrat util în Băneasa și cu 2.692 € în Sisești. Pentru o casă, comparația se face stradă cu stradă." },
    { q: "Cum ajungi la metrou din Vatra Nouă?", a: "Cele mai apropiate stații sunt Laminorului și Parc Bazilescu, pe M4, la circa 1,9 km în linie dreaptă, dar pe cealaltă parte a lacului. Străulești are parcare Park & Ride." },
  ],
  sources: [src.baneasaWiki, src.dirtRoads, src.vastint, src.m6, src.m6Deadline, src.metroStations],
};
