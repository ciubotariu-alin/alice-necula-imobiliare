import { m6, mihalachePlan, src } from "./common";
import type { Guide } from "./types";

export const domenii: Guide = {
  slug: "domenii",
  name: "Domenii",
  inName: "în Domenii",
  description: "Ghidul zonei Domenii, Sector 1: vile interbelice, prețurile din ianuarie 2027, metrou, școli, spitale și ce verifici înainte să vinzi.",
  tagline: "Vile interbelice pe străzi umbrite, între Arcul de Triumf și Bulevardul Ion Mihalache.",
  hero: "/images/cartiere/domenii-agronomie.webp",
  facts: [
    { value: "1923", label: "planul de parcelare", note: "pentru funcționarii Ministerului Domeniilor" },
    { value: "0,9 km", label: "până la Arcul de Triumf", note: "din Piața Domenii, linie dreaptă" },
    { value: "P+2", label: "înălțimea din regulament", note: "pentru parcelare, conform HotNews" },
  ],
  intro: [
    "Domenii se află în Sectorul 1, între Bulevardul Mărăști și Bulevardul Ion Mihalache. Zona a fost gândită după modelul orașului-grădină: vile individuale, cu verdeață în față și în spate.",
    "Numele vine de la Ministerul Agriculturii și Domeniilor, care a parcelat terenul pentru angajații săi, după Primul Război Mondial.",
  ],
  keyPoints: [
    "Vile în stil neoromânesc și Art Deco, din anii 1920 și 1930.",
    "Câteva blocuri mici, de două până la patru etaje, ridicate în perioada comunistă.",
    "Parcelarea este zonă protejată, cu limite de înălțime și de ocupare a terenului.",
    "Spitalul Elias, Agronomia și Piața Domenii sunt la câteva minute de mers.",
  ],
  housing: [
    { period: "Anii 1920", title: "Vile neoromânești", text: "Primele case ale parcelării, cu pridvoare cu arcade, coloane sculptate și motive tradiționale." },
    { period: "Anii 1930", title: "Vile Art Deco", text: "Fațade geometrice, linii curate și ferestre largi. Zona are unele dintre cele mai cunoscute exemple din oraș." },
    { period: "După 1950", title: "Blocuri mici", text: "Clădiri de două până la patru etaje, intercalate printre vile. După 2000 au apărut și blocuri noi, unele mai înalte decât permitea regulamentul inițial." },
  ],
  history: {
    title: "De la lotul de minister la zonă protejată",
    items: [
      { year: "1923", text: "Se aprobă planul de parcelare, cu vile, biserică, școală și piață. Este printre primele zone din oraș cu apă curentă, canalizare și iluminat electric." },
      { year: "1928", text: "Încep lucrările la Institutul de Cercetări Agronomice de pe Bd. Mărăști 61, azi monument istoric." },
      { year: "1935", text: "Primăria donează terenul pentru Biserica Cașin, pe Bd. Mărăști." },
      { year: "După 1948", text: "Vilele sunt naționalizate și repartizate. Apar câteva blocuri de mici dimensiuni." },
      { year: "După 1990", text: "Casele revin în proprietate privată, iar multe sunt restaurate." },
    ],
    photo: { image: "/images/cartiere/domenii-casin.webp", alt: "Biserica Cașin, cu scări largi și arcade, între copaci", caption: "Biserica Cașin, pe Bd. Mărăști" },
  },
  transport: {
    lead: "Ajungi la metrou pe jos, fie spre Calea Griviței, fie spre Piața Aviatorilor.",
    stations: [
      { name: "Grivița (M4)", note: "la circa 0,9 km de Piața Domenii" },
      { name: "1 Mai (M4)", note: "la circa 1,4 km" },
      { name: "Aviatorilor (M2)", note: "la circa 1,6 km" },
    ],
    from: "din Piața Domenii",
    distances: [
      { name: "Arcul de Triumf", v: 0.9 },
      { name: "Piața Victoriei", v: 2.2 },
      { name: "Gara de Nord", v: 2.2 },
      { name: "Promenada Mall", v: 3.2 },
      { name: "Aeroportul Băneasa", v: 3.6 },
      { name: "Piața Universității", v: 4.4 },
      { name: "Aeroportul Otopeni", v: 11.8 },
    ],
  },
  daily: [
    { title: "Școli", items: ["Liceul Teoretic „Nicolae Iorga”, Bd. Ion Mihalache 126", "Colegiul Național „Aurel Vlaicu”, Str. Stephan Ludwig Roth 1", "Școala Gimnazială „Sfântul Nicolae”, Str. Lainici 4-8"] },
    { title: "Universități", items: ["Universitatea de Științe Agronomice și Medicină Veterinară, Bd. Mărăști 59", "Universitatea Româno-Americană, Bd. Expoziției 1B"] },
    { title: "Sănătate", items: ["Spitalul Universitar de Urgență Elias, Bd. Mărăști 17", "Spitalul Clinic CF nr. 2, Bd. Mărăști 63"] },
    { title: "Cumpărături și timp liber", items: ["Piața Domenii, Bd. Ion Mihalache 128", "Muzeul Satului și Parcul Herăstrău, la circa 1 km"] },
  ],
  nearby: ["floreasca", "victoriei", "grivita", "1-mai", "pajura"],
  projects: [
    { title: "Piața Domenii", status: "Strategie aprobată în august 2026", text: "Sectorul 1 vrea să reconfigureze spațiile comerciale din piață. Lucrările nu au încă un termen anunțat." },
    mihalachePlan,
    m6("Viitoarea stație Expoziției avea structura gata în proporție de 89% la finalul lui noiembrie 2026."),
  ],
  checks: [
    { title: "Casa e în parcelarea protejată?", text: "Limitele inițiale erau ocuparea a 40% din teren și înălțimea maximă de 10 metri. Certificatul de urbanism arată ce reguli se aplică azi la adresa ta, lucru care interesează orice cumpărător cu planuri de extindere." },
    { title: "Clădirea este monument istoric?", text: "Dacă e înscrisă pe listă, se vinde numai după ce statul, apoi primăria, renunță la dreptul de a o cumpăra cu prioritate. Statul are la dispoziție cel mult 25 de zile." },
  ],
  faqs: [
    { q: "De unde vine numele Domenii?", a: "De la Ministerul Agriculturii și Domeniilor. După Primul Război Mondial, terenul de lângă Școala de Agricultură de la Herăstrău a fost împărțit în loturi pentru funcționarii ministerului." },
    { q: "Ce stație de metrou este cea mai aproape de Domenii?", a: "Grivița, pe magistrala M4, la circa 0,9 km de Piața Domenii în linie dreaptă. Spre Arcul de Triumf, mai comodă poate fi stația Aviatorilor, pe M2." },
    { q: "Se poate construi un bloc în Domenii?", a: "Parcelarea are un regim de protecție, cu limite de înălțime și de ocupare a terenului. Unele blocuri noi au fost aprobate prin planuri urbanistice separate. Pentru un teren anume, răspunsul îl dă certificatul de urbanism." },
  ],
  sources: [
    { label: "bucharest.ro: istoria cartierului Domenii", href: "https://www.bucharest.ro/articles/the-history-of-the-domenii-neighborhood-the-elite-area-of-20th-century-bucharest-with-art-deco-and-neo-romanian-villas-791" },
    { label: "HotNews: blocurile noi din Domenii și regulamentul parcelării", href: "https://hotnews.ro/?p=715956" },
    src.monuments, src.heritageLaw, src.markets, src.mihalache, src.m6, src.m6Deadline, src.metroStations,
  ],
};
