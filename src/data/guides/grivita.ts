import { src, tramLot4 } from "./common";
import type { Guide } from "./types";

export const grivita: Guide = {
  slug: "grivita",
  name: "Grivița",
  inName: "în Grivița",
  description: "Ghidul zonei Grivița, Sector 1: case și blocuri din jurul Atelierelor CFR, metrou M4, prețurile din ianuarie 2027 și ce verifici înainte să vinzi.",
  tagline: "Cartierul ceferiștilor: case mici cu grădină, blocuri la bulevard și metrou.",
  hero: "/images/cartiere/grivita-gara.webp",
  facts: [
    { value: "1913", label: "Parcelarea Steaua", note: "locuințe pentru ceferiști" },
    { value: "M4", label: "metrou în zonă", note: "stația Grivița, din 2000" },
    { value: "1,4 km", label: "până la Gara de Nord", note: "din Parcul Regina Maria, linie dreaptă" },
  ],
  intro: [
    "Grivița este zona din lungul Căii Griviței, dincolo de Gara de Nord, până spre Piața Chibrit. S-a format în jurul Atelierelor CFR, deschise în 1897.",
    "Ce o face aparte este Parcelarea Steaua, un mic cartier de case cu grădină construit pentru ceferiști, între Calea Griviței și Bulevardul Ion Mihalache.",
  ],
  keyPoints: [
    "Case mici, cuplate, cu grădină, în fosta parcelare a ceferiștilor.",
    "Blocuri de-a lungul Căii Griviței, multe din anii 1960.",
    "Metrou, gară și tramvai, toate aproape.",
    "Piață mică: doar nouă apartamente la vânzare în ianuarie 2027.",
  ],
  housing: [
    { period: "1913–1920", title: "Casele din Parcelarea Steaua", text: "Proiectate de Ion D. Trajanescu în stil neoromânesc, pe loturi de circa 150 m². Sunt cuplate câte două, fiecare cu grădina ei." },
    { period: "1960–1965", title: "Blocurile de pe Calea Griviței", text: "Ridicate de-a lungul arterei, pe locul caselor vechi. Cele mai multe apartamente la vânzare sunt în clădiri dinainte de 2010." },
  ],
  history: {
    title: "Povestea ceferiștilor",
    items: [
      { year: "1897", text: "Se deschid Atelierele CFR Grivița, unde se reparau locomotive și vagoane." },
      { year: "1913", text: "Începe Parcelarea Steaua, cea mai mare a Societății Comunale pentru Locuințe Ieftine: 118.600 m²." },
      { year: "1933", text: "În februarie, greva de la ateliere este oprită cu forța. Evenimentul intră în manualele de istorie." },
      { year: "1960–1965", text: "Se construiesc blocurile de pe Calea Griviței." },
      { year: "2000", text: "Pe 1 martie se deschide metroul între Gara de Nord și 1 Mai, cu o stație la Grivița." },
    ],
  },
  places: {
    id: "parc",
    menu: "Parcul",
    title: "Parcul Regina Maria",
    text: [
      "Parcul se află pe locul unei foste gropi de lut, cunoscută drept Groapa lui Ouatu. Numele venea de la Watt, un britanic care avusese aici o fabrică de ceramică. La sfârșitul secolului al XIX-lea, zona era una dintre cele mai sărace din oraș. Azi este o pată de verdeață între case și blocuri.",
    ],
  },
  transport: {
    lead: "Ești la una sau două stații de metrou de Gara de Nord.",
    stations: [
      { name: "Grivița (M4)", note: "la circa 0,8 km de Parcul Regina Maria" },
      { name: "Basarab (M1 și M4)", note: "la circa 0,8 km" },
      { name: "Gara de Nord (M1 și M4)", note: "la circa 1,3 km" },
    ],
    from: "din Parcul Regina Maria",
    distances: [
      { name: "Gara de Nord", v: 1.4 },
      { name: "Arcul de Triumf", v: 1.4 },
      { name: "Piața Victoriei", v: 1.8 },
      { name: "Piața Universității", v: 3.8 },
      { name: "Aeroportul Băneasa", v: 4.5 },
      { name: "Băneasa Shopping City", v: 5.8 },
      { name: "Aeroportul Otopeni", v: 12.7 },
    ],
  },
  daily: [
    { title: "Școli", items: ["Școala Gimnazială „Petre Ispirescu”, Str. Vasile Gherghel 2", "Școala Gimnazială „Geo Bogza”, Str. Barbu Lăutaru 2", "Colegiul Național „Aurel Vlaicu”, Str. Stephan Ludwig Roth 1"] },
    { title: "Grădinițe", items: ["Grădinița nr. 97, Str. Islaz 13", "Grădinița nr. 42, Str. Gala Galaction 1"] },
    { title: "Sănătate", items: ["Spitalul Clinic de Chirurgie Plastică, Reparatorie și Arsuri", "Life Memorial Hospital, Calea Griviței 365"] },
    { title: "Cumpărături și cultură", items: ["Piața Domenii, Bd. Ion Mihalache 128", "Opera Comică pentru Copii, Calea Giulești 16"] },
  ],
  nearby: ["domenii", "victoriei", "1-mai", "bucurestii-noi"],
  projects: [
    tramLot4,
    { title: "Fosta platformă Griro", status: "Aștepta aprobarea PUZ în 2024", text: "Dezvoltatorul Speedwell vrea să construiască locuințe, birouri și magazine pe terenul fostei fabrici, într-un proiect evaluat la 500 de milioane de euro. Nu există o confirmare publică a aprobării planului urbanistic." },
  ],
  checks: [
    { title: "Casa are ieșire și curte proprii?", text: "În Parcelarea Steaua multe case sunt cuplate și stau pe loturi mici. Verifică în cartea funciară cum sunt împărțite curtea și accesul înainte să publici anunțul." },
    { title: "Blocul are expertiză seismică?", text: "La clădirile vechi, cumpărătorul și banca vor întreba. Verifică dacă adresa apare în listele AMCCRS și cere administrației raportul de expertiză, dacă există." },
  ],
  faqs: [
    { q: "Ce este Parcelarea Steaua?", a: "Un ansamblu de locuințe pentru ceferiști, început în 1913 între Calea Griviței și Bulevardul Ion Mihalache. A primit numele de la fabrica de petrol Steaua, aflată în apropiere." },
    { q: "Are Grivița metrou?", a: "Da, stația Grivița, pe M4, deschisă pe 1 martie 2000. Basarab și Gara de Nord, cu legătură la M1, sunt și ele aproape." },
    { q: "Cât de sigure sunt mediile de preț pentru Grivița?", a: "Sunt orientative. În ianuarie 2027 erau doar nouă apartamente la vânzare, deci un singur anunț poate schimba vizibil media." },
  ],
  sources: [
    { label: "LiterNet: locuințe pentru ceferiști, Parcelarea Steaua", href: "https://atelier.liternet.ro/articol/13576/Razvan-Voinea-Dana-Dolghin/Locuinte-pentru-ceferisti-in-cartierul-Grivita-Parcelarea-Steaua.html" },
    src.chibrit,
    { label: "bucuresti.ro: Groapa lui Ouatu", href: "https://www.bucuresti.ro/articole/groapa-lui-ouatu-si-istoria-uitata-a-mahalelei-de-la-marginea-cartierului-grivita-387" },
    { label: "Puterea: pasarela Grivița și proiectul de pe terenul Griro, septembrie 2024", href: "https://www.puterea.ro/?p=384948" },
    { label: "Wikipedia: stația de metrou Grivița", href: "https://en.wikipedia.org/wiki/Grivi%C8%9Ba_metro_station" },
    src.trams, src.amccrs,
  ],
};
