import { m6, src, tramLot4 } from "./common";
import type { Guide } from "./types";

export const pajura: Guide = {
  slug: "pajura",
  name: "Pajura",
  inName: "în Pajura",
  description: "Ghidul cartierului Pajura, Sector 1: blocuri joase între copaci, metrou Jiului, prețurile din ianuarie 2027, școli și ce verifici înainte să vinzi.",
  tagline: "Blocuri joase din cărămidă, ascunse între copaci, la 500 de metri de metrou.",
  facts: [
    { value: "1959", label: "încep blocurile joase", note: "trei etaje, acoperiș de țiglă" },
    { value: "0,5 km", label: "până la metrou Jiului", note: "din Piața Pajura, linie dreaptă" },
    { value: "M6", label: "stație nouă, Pajura", note: "în construcție" },
  ],
  intro: [
    "Pajura se află în Sectorul 1, între Bucureștii Noi, Dămăroaia și calea ferată București–Constanța. Tocmai calea ferată a ținut mult timp traficul departe de cartier.",
    "Este cunoscută pentru distanțele mari dintre blocuri și pentru copacii care, pe alocuri, ajung la înălțimea acoperișurilor.",
  ],
  keyPoints: [
    "Blocuri de cărămidă cu trei etaje și, separat, blocuri înalte din panouri.",
    "Mult spațiu între clădiri și grădini în fața blocurilor.",
    "Apartamentele vechi sunt, în general, mici ca suprafață.",
    "Piață, școli și liceu, toate în interiorul cartierului.",
  ],
  housing: [
    { period: "1959–1961", title: "Pajura veche", text: "Blocuri de cărămidă cu trei etaje și acoperiș de țiglă roșie. Inițial, apartamentele aveau sobe." },
    { period: "După 1964", title: "Jiului–Scânteia", text: "Blocuri din panouri de beton, unele cu zece etaje. Cu timpul, și această parte a primit numele Pajura." },
    { period: "După 1990", title: "Ansambluri noi", text: "Apărute pe locul fostelor fabrici din zonă: Marmura, Dacia și Tableta." },
  ],
  history: {
    title: "De la moșia Stoicescu la cartier",
    items: [
      { year: "1921–1923", text: "O parte din moșia familiei Stoicescu este expropriată pentru veteranii de război. Așa apare vecinul Dămăroaia." },
      { year: "1954–1958", text: "Se construiesc primele șapte blocuri muncitorești, mai ales spre Bd. Bucureștii Noi." },
      { year: "1959–1961", text: "Apar blocurile de cărămidă care dau caracterul cartierului. Mulți locatari lucrau la tipografia Casei Scânteii." },
      { year: "1964", text: "Cartierul se extinde cu ansamblul Jiului–Scânteia." },
      { year: "2011", text: "Se deschide stația de metrou Jiului." },
    ],
  },
  transport: {
    lead: "Metroul M4 este la marginea cartierului, iar M6 va avea o stație care îi poartă numele.",
    stations: [
      { name: "Jiului (M4)", note: "la circa 0,5 km de Piața Pajura" },
      { name: "Parc Bazilescu (M4)", note: "la circa 0,9 km" },
      { name: "Pajura (M6)", note: "în construcție, structura gata în proporție de 71% la finalul lui noiembrie 2026" },
    ],
    from: "din Piața Pajura",
    distances: [
      { name: "Arcul de Triumf", v: 3.0 },
      { name: "Aeroportul Băneasa", v: 3.3 },
      { name: "Băneasa Shopping City", v: 4.3 },
      { name: "Gara de Nord", v: 4.5 },
      { name: "Piața Victoriei", v: 4.6 },
      { name: "Piața Universității", v: 6.8 },
      { name: "Aeroportul Otopeni", v: 10.3 },
    ],
  },
  daily: [
    { title: "Școli", items: ["Colegiul Național „Constantin Brâncoveanu”, Str. Pajurei 9", "Școala Gimnazială nr. 178", "Liceul Teoretic „Școala Europeană București”, Str. Băiculești 33"] },
    { title: "Cumpărături", items: ["Piața Pajura, Str. Pajurei 7", "Mega Image, Str. Pajurei 2A", "Profi, Str. Pajurei 24", "Kaufland, Bd. Bucureștii Noi 50B"] },
    { title: "Cultură", items: ["Biblioteca pentru copii „Petre Ispirescu”, Aleea Făurei 1"] },
  ],
  nearby: ["domenii", "damaroaia", "bucurestii-noi", "1-mai", "straulesti"],
  projects: [
    m6("De la viitoarea stație Expoziției, tunelul înaintează spre Pajura."),
    { title: "Grădinile dintre blocuri", status: "Contestat de locuitori, iulie 2026", text: "Primăria Sectorului 1 a început să înlocuiască gardurile vii cu gazon. După proteste, primarul a recunoscut că a greșit pentru că nu i-a anunțat dinainte pe locuitori." },
    tramLot4,
  ],
  checks: [
    { title: "În ce parte din Pajura ești?", text: "Blocurile de cărămidă cu trei etaje și cele din panouri, de lângă Jiului, au cumpărători diferiți. Anul construcției și materialul se trec clar în anunț." },
    { title: "Ce lucrări sunt aproape de bloc?", text: "Șantierul metroului deranjează azi, dar o stație nouă contează la preț pentru cine cumpără pe termen lung. Spune cumpărătorului exact la ce distanță ești." },
  ],
  faqs: [
    { q: "Pajura și Dămăroaia sunt același cartier?", a: "Nu. Amândouă s-au format pe fosta moșie Stoicescu, dar Dămăroaia a început ca zonă de case, iar Pajura a fost construită ca ansamblu de blocuri." },
    { q: "Ce metrou are Pajura?", a: "Azi, stația Jiului, pe M4, la circa 0,5 km de Piața Pajura în linie dreaptă. Pe M6 se construiește o stație numită chiar Pajura." },
    { q: "Când au fost construite blocurile din Pajura?", a: "Cele cu trei etaje, între 1959 și 1961. Partea dinspre Jiului, cu blocuri mai înalte, a început în 1964." },
  ],
  sources: [
    src.pajura,
    { label: "bucuresti.ro: cartierul Pajura", href: "https://www.bucuresti.ro/articole/pajura-cartierul-care-refuza-sa-fie-doar-o-gara-in-nordul-bucurestiului-1073" },
    { label: "HotNews: grădinile dintre blocurile din Pajura, iulie 2026", href: "https://hotnews.ro/?p=2307749" },
    { label: "Mediafax: deschiderea stațiilor Jiului și Parc Bazilescu", href: "https://www.mediafax.ro/?p=9798084" },
    src.m6, src.m6Deadline, src.trams,
  ],
};
