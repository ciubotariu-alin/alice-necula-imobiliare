import { m6, mihalachePlan, src, tramLot4 } from "./common";
import type { Guide } from "./types";

export const unuMai: Guide = {
  slug: "1-mai",
  name: "1 Mai",
  inName: "în zona 1 Mai",
  description: "Ghidul zonei 1 Mai (Bulevardul Ion Mihalache), Sector 1: metrou, blocuri la bulevard, prețurile din ianuarie 2027 și ce verifici înainte să vinzi.",
  tagline: "Bulevardul Ion Mihalache și străzile lui, de la Filantropia până în Piața Chibrit.",
  hero: "/images/cartiere/1-mai-intersectie.webp",
  facts: [
    { value: "3,5 km", label: "are bulevardul", note: "Piața Victoriei – Piața Chibrit" },
    { value: "M4", label: "metrou în zonă", note: "stația 1 Mai, din 2000" },
    { value: "M6", label: "pornește de aici", note: "linia spre Otopeni, în lucru" },
  ],
  intro: [
    "Zona 1 Mai poartă vechiul nume al Bulevardului Ion Mihalache, artera care leagă Piața Victoriei de Piața Chibrit. Numele a rămas și la stația de metrou.",
    "La bulevard sunt mai ales blocuri, cu magazine la parter. Pe străzile laterale, spre Domenii și spre Calea Griviței, găsești case și clădiri mai mici.",
  ],
  keyPoints: [
    "Blocuri la bulevard, case și vile pe străzile laterale.",
    "Preț cerut pe metru pătrat mai mic decât în Domenii, aflat chiar alături.",
    "Metrou la un capăt, Piața Victoriei la celălalt.",
    "Șantier de tramvai pe bulevard, urmat de o modernizare mai amplă.",
  ],
  history: {
    title: "Un bulevard cu multe nume",
    items: [
      { year: "Înc. sec. XIX", text: "Doctorul Constantin Caracaș întemeiază Spitalul Filantropia." },
      { year: "1913", text: "Între bulevard și Calea Griviței începe Parcelarea Steaua, cu case pentru ceferiști." },
      { year: "Perioada comunistă", text: "Bulevardul se numește 1 Mai, apoi Ho Chi Minh. La Piața Chibrit se ridică blocurile care se văd și azi." },
      { year: "2000", text: "Pe 1 martie se deschide stația de metrou 1 Mai." },
      { year: "2026", text: "Încep lucrările la liniile de tramvai de pe bulevard." },
    ],
    photo: { image: "/images/cartiere/1-mai-filantropia.webp", alt: "Clădirea veche a Spitalului Filantropia, între copaci", caption: "Spitalul Filantropia, Bd. Ion Mihalache 11-13" },
  },
  transport: {
    lead: "M4 duce direct la Gara de Nord, iar de la stația 1 Mai va porni și metroul spre aeroport.",
    stations: [
      { name: "1 Mai (M4)", note: "în Piața Chibrit" },
      { name: "Grivița (M4)", note: "la circa 1,1 km de stația 1 Mai" },
      { name: "Piața Victoriei (M1 și M2)", note: "la celălalt capăt al bulevardului" },
    ],
    from: "de la stația 1 Mai",
    distances: [
      { name: "Arcul de Triumf", v: 2.2 },
      { name: "Gara de Nord", v: 3.2 },
      { name: "Piața Victoriei", v: 3.6 },
      { name: "Aeroportul Băneasa", v: 3.9 },
      { name: "Băneasa Shopping City", v: 5.1 },
      { name: "Piața Universității", v: 5.7 },
      { name: "Aeroportul Otopeni", v: 11.5 },
    ],
  },
  daily: [
    { title: "Școli", items: ["Liceul Teoretic „Nicolae Iorga”, Bd. Ion Mihalache 126", "Liceul Greco-Catolic „Timotei Cipariu”, Str. Bucegi 97", "Școala Gimnazială „Sfântul Nicolae”, Str. Lainici 4-8"] },
    { title: "Sănătate", items: ["Spitalul Filantropia, Bd. Ion Mihalache 11-13", "Spitalul Clinic Sfânta Maria, Bd. Ion Mihalache 37-39", "Life Memorial Hospital, Calea Griviței 365"] },
    { title: "Cumpărături", items: ["Piața 1 Mai", "Piața Domenii, Bd. Ion Mihalache 128", "Lidl, Str. Mureș 18-24"] },
  ],
  nearby: ["domenii", "grivita", "victoriei", "pajura", "bucurestii-noi"],
  projects: [
    tramLot4,
    mihalachePlan,
    m6("La stația 1 Mai se lucrează la legătura cu M4. Structura secțiunii dintre 1 Mai și Tokyo era gata în proporție de 80,5% la finalul lui noiembrie 2026."),
    { title: "Piața 1 Mai", status: "Strategie aprobată în august 2026", text: "Este pe lista piețelor pe care Sectorul 1 vrea să le modernizeze. Termenul lucrărilor nu este anunțat." },
  ],
  checks: [
    { title: "Cum se parchează la adresa ta?", text: "Dacă planul pentru bulevard se aplică așa cum a fost prezentat, dispar locuri de parcare. Un loc propriu sau o stradă laterală liberă devine un argument de vânzare." },
    { title: "Blocul are expertiză seismică?", text: "La clădirile vechi, cumpărătorul și banca vor întreba. Verifică dacă adresa apare în listele AMCCRS și cere administrației raportul de expertiză, dacă există." },
  ],
  faqs: [
    { q: "1 Mai și Ion Mihalache sunt aceeași zonă?", a: "Da. Bulevardul Ion Mihalache s-a numit în trecut 1 Mai, iar vechiul nume a rămas pentru zonă, pentru piață și pentru stația de metrou." },
    { q: "Ce lucrări sunt pe Bulevardul Ion Mihalache?", a: "Din 2026 se refac liniile de tramvai. Separat, Primăria Capitalei pregătește documentația pentru modernizarea întregului bulevard, cu piste de biciclete și trotuare noi." },
    { q: "Cât de sigure sunt mediile de preț pentru 1 Mai?", a: "Sunt orientative, pentru că vin din doar 15 apartamente aflate la vânzare în ianuarie 2027. O parte din locuințele de la bulevard pot fi trecute în anunțuri la Domenii sau Victoriei." },
  ],
  sources: [
    { label: "Wikipedia: stația de metrou 1 Mai", href: "https://en.wikipedia.org/wiki/1_Mai_metro_station" },
    { label: "Radio România Internațional: istoria Spitalului Filantropia", href: "https://www.rri.ro/en?p=169866" },
    src.chibrit, src.mihalache, src.trams, src.m6, src.m6Deadline, src.markets, src.amccrs,
  ],
};
