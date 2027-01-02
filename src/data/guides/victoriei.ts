import { src, tramLot4 } from "./common";
import type { Guide } from "./types";

export const victoriei: Guide = {
  slug: "victoriei",
  name: "Victoriei",
  inName: "în zona Victoriei",
  description: "Ghidul zonei Victoriei din București: două magistrale de metrou, muzee, case istorice, prețurile din ianuarie 2027 și ce verifici înainte să vinzi.",
  tagline: "Nodul dintre centru și nord, cu două magistrale de metrou, muzee și case vechi.",
  hero: "/images/cartiere/victoriei-piata.webp",
  facts: [
    { value: "2", label: "magistrale de metrou", note: "M1 și M2" },
    { value: "3", label: "muzee naționale", note: "lângă piață, pe Șos. Kiseleff" },
    { value: "1878", label: "primește numele de azi", note: "Piața Victoriei" },
  ],
  intro: [
    "Zona Victoriei se formează în jurul pieței în care se întâlnesc Calea Victoriei, Șoseaua Kiseleff și bulevardele Lascăr Catargiu, Iancu de Hunedoara, Ion Mihalache și Nicolae Titulescu.",
    "Este o zonă de trecere și de birouri, dar și una locuită: case și vile vechi pe străzile laterale, blocuri mari la bulevard.",
  ],
  keyPoints: [
    "Două magistrale de metrou, chiar sub piață.",
    "Case de la sfârșitul secolului al XIX-lea, multe monumente istorice.",
    "Blocurile mari din sudul pieței sunt din anii 1980 și 1990.",
    "Aproape toate apartamentele de vânzare sunt în clădiri dinainte de 2010.",
  ],
  housing: [
    { period: "Până în 1940", title: "Case și vile vechi", text: "Pe Calea Victoriei și pe străzile din jur. Unele sunt monumente istorice, ceea ce schimbă regulile de renovare și de vânzare." },
    { period: "1987–1994", title: "Blocurile din piață", text: "Ansamblurile mari din sudul pieței, începute în 1987 și terminate între 1992 și 1994." },
    { period: "Ianuarie 2027", title: "Ce se vinde acum", text: "În afara pieței, 16 din cele 17 apartamente scoase la vânzare erau în clădiri construite până în 2009." },
  ],
  history: {
    title: "De la drum de promenadă la centru de putere",
    items: [
      { year: "1878", text: "Piața primește numele Victoriei. Apărea pe hărți de cincizeci de ani, de când se deschisese Șoseaua Kiseleff." },
      { year: "1937", text: "Începe construcția Palatului Victoria, după planurile lui Duiliu Marcu. Azi este sediul Guvernului." },
      { year: "1944", text: "Bombardamentele din 24 și 25 august avariază grav Palatul Sturdza. După război, piața își dublează suprafața." },
      { year: "1987", text: "Se deschide metroul pe M2 și se construiește pasajul rutier. Doi ani mai târziu se deschide și stația de pe M1." },
    ],
    photo: { image: "/images/cartiere/victoriei-cesianu.webp", alt: "Casa Cesianu, cu fațadă neoclasică și balcon de fier", caption: "Casa Cesianu, Calea Victoriei 151, monument istoric" },
  },
  places: {
    id: "muzee",
    menu: "Muzee",
    title: "Muzee și parcuri",
    text: [
      "La începutul Șoselei Kiseleff se află trei muzee naționale, unul lângă altul: „Grigore Antipa”, Geologic și Muzeul Țăranului Român. Pe Calea Victoriei 141 este Muzeul Național „George Enescu”.",
      "Pentru plimbare, Parcul Kiseleff începe la câteva minute de piață.",
    ],
    photo: { image: "/images/cartiere/victoriei-geologie.webp", alt: "Muzeul Național de Geologie, cu acoperiș de țiglă și arcade", caption: "Muzeul Național de Geologie, Șos. Kiseleff 2" },
  },
  transport: {
    lead: "Ai două magistrale de metrou în același loc și Gara de Nord la circa un kilometru.",
    stations: [
      { name: "Piața Victoriei (M1 și M2)", note: "în piață" },
      { name: "Piața Romană (M2)", note: "la circa 1,1 km" },
      { name: "Gara de Nord (M1 și M4)", note: "la circa 1 km" },
    ],
    text: "Tramvaiele 1 și 10 trec prin pasajul de sub piață.",
    from: "de la metrou Piața Victoriei",
    distances: [
      { name: "Gara de Nord", v: 1.2 },
      { name: "Arcul de Triumf", v: 1.8 },
      { name: "Piața Universității", v: 2.2 },
      { name: "Promenada Mall", v: 3.2 },
      { name: "Aeroportul Băneasa", v: 4.9 },
      { name: "Băneasa Shopping City", v: 6.1 },
      { name: "Aeroportul Otopeni", v: 13.2 },
    ],
  },
  daily: [
    { title: "Școli", items: ["Școala Gimnazială „Ion Heliade Rădulescu”, Str. Monetăriei 2", "Liceul de Arte Plastice „Nicolae Tonitza”, Bd. Iancu de Hunedoara 27", "Colegiul Național de Muzică „George Enescu”, Str. G-ral Gheorghe Manu 30"] },
    { title: "Sănătate", items: ["Spitalul Filantropia, Bd. Ion Mihalache 11-13", "Spitalul pentru copii „Grigore Alexandrescu”, Bd. Iancu de Hunedoara 30", "Spitalul Sanador, Str. Sevastopol 9"] },
    { title: "Cultură", items: ["Muzeul „Grigore Antipa”, Șos. Kiseleff 1", "Muzeul Național al Țăranului Român, Șos. Kiseleff 3", "Cinema Muzeul Țăranului"] },
    { title: "Cumpărături", items: ["Piața Matache și Piața 1 Mai, la circa 1 km de metrou"] },
  ],
  nearby: ["floreasca", "domenii", "grivita", "1-mai"],
  projects: [
    { title: "Pasajul Victoriei", status: "Finanțare semnată în decembrie 2026", text: "Pasajul de 635 de metri, construit în 1987, va fi consolidat. Lucrarea este estimată la 28 de luni, dintre care patru pentru proiectare. Data de început nu este anunțată." },
    tramLot4,
  ],
  checks: [
    { title: "Clădirea e monument istoric?", text: "Caută adresa pe lista monumentelor. Dacă apare, vânzarea se face numai după ce statul, apoi primăria, renunță la dreptul de a cumpăra cu prioritate. Statul are la dispoziție cel mult 25 de zile." },
    { title: "Blocul are expertiză seismică?", text: "La o clădire veche, cumpărătorul și banca vor întreba. Verifică dacă adresa apare în listele AMCCRS și cere administrației raportul de expertiză, dacă există." },
  ],
  faqs: [
    { q: "Ce magistrale de metrou trec prin Piața Victoriei?", a: "M1 și M2. Gara de Nord, unde oprește și M4, este la circa un kilometru." },
    { q: "De ce a scăzut prețul cerut în zona Victoriei?", a: "Fără ofertele din piață, media din ianuarie 2027 este cu 12,7% mai mică decât cea de acum un an, dar vine din doar 17 oferte. Câteva apartamente scumpe care ies de pe piață schimbă mult media, așa că nu înseamnă neapărat că fiecare locuință s-a ieftinit." },
    { q: "Se închide Pasajul Victoriei?", a: "Consolidarea lui are finanțare, dar data de început nu era anunțată la 1 ianuarie 2027. Lucrările sunt estimate la 28 de luni, cu tot cu proiectarea." },
  ],
  sources: [
    { label: "Wikipedia: Piața Victoriei", href: "https://en.wikipedia.org/wiki/Victory_Square,_Bucharest" },
    { label: "Digi24: consolidarea Pasajului Victoriei, aprilie 2026", href: "https://www.digi24.ro/stiri/actualitate/pasajul-victoriei-intra-in-consolidare-si-modernizare-vor-fi-reabilitate-apoi-inca-doua-pasaje-si-un-pod-anunta-primaria-capitalei-3711759" },
    { label: "Wikipedia: stația Piața Victoriei", href: "https://en.wikipedia.org/wiki/Pia%C8%9Ba_Victoriei_metro_station" },
    src.passages, src.trams, src.monuments, src.heritageLaw, src.amccrs,
  ],
};
