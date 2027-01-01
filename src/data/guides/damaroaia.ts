import { m6, src, tramLot4 } from "./common";
import type { Guide } from "./types";

export const damaroaia: Guide = {
  slug: "damaroaia",
  name: "Dămăroaia",
  inName: "în Dămăroaia",
  description: "Ghidul cartierului Dămăroaia, Sector 1: case cu curte aproape de lac, prețurile din ianuarie 2027, transport, școli și ce verifici înainte să vinzi.",
  tagline: "Case cu curte pe străzi liniștite, între Lacul Grivița și Pajura.",
  facts: [
    { value: "1926", label: "începe parcelarea", note: "pe fosta moșie Stoicescu" },
    { value: "1946", label: "Biserica Dămăroaia", note: "Str. Victor Daimaca 1" },
    { value: "1,4 km", label: "până la metrou", note: "Parc Bazilescu, linie dreaptă" },
  ],
  intro: [
    "Dămăroaia se află în nordul Sectorului 1, între Pajura, Bucureștii Noi și lacurile Grivița și Băneasa. A început ca zonă de case și așa a rămas în mare parte.",
    "Primii proprietari au fost veterani din Primul Război Mondial, apoi, din 1931, mulți angajați ai Căilor Ferate.",
  ],
  keyPoints: [
    "Predomină casele cu curte, pe străzi cu trafic redus.",
    "Blocuri puține, de la sfârșitul anilor 1950 și 1960.",
    "Apartamentele scoase la vânzare sunt aproape toate noi.",
    "Metroul nu e în cartier, dar stațiile M4 sunt la circa 1,5 km.",
  ],
  housing: [
    { period: "Din 1926", title: "Case cu curte", text: "Ridicate pe loturile date veteranilor și cumpărate apoi de ceferiști. Multe au fost extinse sau refăcute." },
    { period: "1950–1970", title: "Blocuri vechi", text: "Construite în două etape, la sfârșitul anilor 1950 și la sfârșitul anilor 1960, pe terenurile rămase libere." },
    { period: "După 2010", title: "Blocuri mici, noi", text: "9 din cele 11 apartamente scoase la vânzare în ianuarie 2027 erau în clădiri din 2010 sau mai noi." },
  ],
  history: {
    title: "Cartierul veteranilor și al ceferiștilor",
    items: [
      { year: "1918", text: "Statul cumpără terenul de la familia Stoicescu." },
      { year: "1926", text: "Încep împroprietăririle și vânzarea loturilor." },
      { year: "1931", text: "Se mută aici mulți angajați ai Căilor Ferate Române. Se construiește o capelă, iar în anul următor începe școala." },
      { year: "1946", text: "Pe locul capelei se ridică Biserica Dămăroaia, după planurile lui Dimitrie Ionescu-Berechet." },
      { year: "1950", text: "Zona, inclusă din 1939 în comuna Grivița, devine parte din București." },
    ],
    photo: { image: "/images/cartiere/damaroaia-biserica.webp", alt: "Biserica Dămăroaia, albă, cu pridvor cu arcade și turn-clopotniță", caption: "Biserica Dămăroaia, Str. Victor Daimaca 1" },
  },
  transport: {
    lead: "Până la metrou se ajunge cu autobuzul sau pe jos, în circa 20–25 de minute.",
    stations: [
      { name: "Parc Bazilescu (M4)", note: "la circa 1,4 km de Biserica Dămăroaia" },
      { name: "Jiului (M4)", note: "la circa 1,5 km" },
      { name: "Pajura (M6)", note: "în construcție" },
    ],
    text: "Autobuzul 331 leagă cartierul de Piața Romană. Tramvaiul 53 are capătul în Dămăroaia, dar circulă pe un traseu scurtat cât timp se refac șinele.",
    from: "de la Biserica Dămăroaia",
    distances: [
      { name: "Aeroportul Băneasa", v: 2.5 },
      { name: "Arcul de Triumf", v: 3.3 },
      { name: "Băneasa Shopping City", v: 3.4 },
      { name: "Gara de Nord", v: 5.2 },
      { name: "Piața Victoriei", v: 5.2 },
      { name: "Piața Universității", v: 7.4 },
      { name: "Aeroportul Otopeni", v: 9.2 },
    ],
  },
  daily: [
    { title: "Școli", items: ["Școala Gimnazială „Nicolae Grigorescu”", "Deutsche Schule Bukarest, Str. Coralilor 20G", "Colegiul Național „Constantin Brâncoveanu”, Str. Pajurei 9, în Pajura"] },
    { title: "Grădinițe", items: ["Grădinița nr. 44, sediul 2, Str. Izbiceni 1"] },
    { title: "Cumpărături", items: ["Piața Pajura, Str. Pajurei 7", "Lidl, Șos. Străulești 69F"] },
    { title: "Timp liber", items: ["Parcul Izbiceni", "Malul lacurilor Grivița și Băneasa"] },
  ],
  nearby: ["baneasa", "pajura", "bucurestii-noi", "sisesti", "straulesti"],
  projects: [tramLot4, m6("Cea mai apropiată stație va fi Pajura, cu structura gata în proporție de 71% la finalul lui noiembrie 2026.")],
  checks: [
    { title: "Terenul e într-un sit arheologic?", text: "Lista monumentelor cuprinde situri între Lacul Grivița, Str. Neajlovului și Str. Elocinței, între Șos. Străulești și Str. Coralilor și pe străzile Liliacului, Nufărului și Bujorului. Acolo, lucrările pot cere avizul Direcției pentru Cultură." },
    { title: "Extinderile casei au acte?", text: "Multe case au fost mărite în timp. Suprafața din cartea funciară trebuie să corespundă cu ce vede cumpărătorul. Dacă nu corespunde, actualizarea durează, așa că începe cu ea." },
  ],
  faqs: [
    { q: "De unde vine numele Dămăroaia?", a: "Conform Wikipedia, de la boieroaica Maria Damaris, care a avut o moșie pe locul cartierului." },
    { q: "Are Dămăroaia metrou?", a: "Nu în cartier. Cele mai apropiate stații sunt Parc Bazilescu și Jiului, pe M4, la circa 1,5 km de Biserica Dămăroaia în linie dreaptă." },
    { q: "Sunt mai multe case sau blocuri în Dămăroaia?", a: "Case. Blocurile vechi sunt puține, iar în ultimii ani s-au adăugat clădiri mici, cu apartamente noi." },
  ],
  sources: [
    { label: "Wikipedia: Dămăroaia", href: "https://ro.wikipedia.org/wiki/D%C4%83m%C4%83roaia" },
    { label: "Wikipedia: Biserica Dămăroaia", href: "https://en.wikipedia.org/wiki/D%C4%83m%C4%83roaia_Church" },
    { label: "TPBI: liniile 53 și 331, aprilie 2026", href: "https://tpbi.ro/lucrari-de-reabilitare-a-infrastructurii-de-tramvai-liniile-53-si-331-modificate-incepand-de-luni/" },
    src.pajura, src.monuments, src.trams, src.m6, src.m6Deadline,
  ],
};
