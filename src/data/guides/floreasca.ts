import { src } from "./common";
import type { Guide } from "./types";

export const floreasca: Guide = {
  slug: "floreasca",
  name: "Floreasca",
  inName: "în Floreasca",
  description: "Ghidul cartierului Floreasca: lacul, parcurile, blocurile din anii 1950, prețurile din ianuarie 2027, școli și ce verifici înainte să vinzi.",
  tagline: "Un cartier verde pe malul lacului, cu blocuri joase, parcuri și restaurante.",
  hero: "/images/cartiere/floreasca-lac.webp",
  facts: [
    { value: "70 ha", label: "are Lacul Floreasca", note: "amenajat în 1936" },
    { value: "100+", label: "blocuri cu patru etaje", note: "construite după 1950" },
    { value: "1935", label: "se deschide Uzina Ford", note: "azi ansamblu monument istoric" },
  ],
  intro: [
    "Floreasca se întinde între Calea Floreasca, Bulevardul Barbu Văcărescu și lacul cu același nume. Cea mai mare parte este în Sectorul 1, iar spre est ajunge în Sectorul 2.",
    "Numele vine de la boierii Florescu, care au avut aici moșia. Cartierul de azi s-a format mai ales după 1950, când au fost construite blocurile joase, școlile și parcurile.",
  ],
  keyPoints: [
    "Blocuri cu patru etaje, pe străzi cu nume de compozitori.",
    "Lac, Parcul Floreasca și alte parcuri mici, la câțiva pași de case.",
    "Clădiri noi, la prețuri mult peste cele din blocurile vechi.",
    "Metroul nu intră în cartier. Cea mai apropiată stație este Aviatorilor.",
  ],
  housing: [
    { period: "Interbelic", title: "Case din vechile parcelări", text: "Locuințe în stil neoromânesc, proiectate de Dimitrie Mohor și Ion D. Trajanescu, și Parcelarea Negroponte, monument istoric." },
    { period: "Anii 1950–1960", title: "Blocuri cu patru etaje", text: "Peste 100 de clădiri joase, cu multă verdeață între ele. Au fost gândite împreună cu școli, magazine și cinematograf." },
    { period: "După 2010", title: "Clădiri noi", text: "Apartamente lângă lac și pe Calea Floreasca. În ianuarie 2027 se cereau, în medie, cu circa 48% mai scump pe metru pătrat decât cele vechi." },
  ],
  history: {
    title: "Moșie, groapă, cartier-model",
    items: [
      { year: "Sec. XVII", text: "Pe locul cartierului se află satul Florești, moșia boierilor Florescu." },
      { year: "1922", text: "Banca Chrissoveloni vinde moșia pe loturi." },
      { year: "1935", text: "Ford deschide uzina de pe Calea Floreasca, prima mare linie de montaj a companiei din estul Europei." },
      { year: "1936", text: "Este amenajat Lacul Floreasca." },
      { year: "După 1950", text: "Gropile și casele improvizate dispar. Se ridică peste 100 de blocuri cu patru etaje." },
      { year: "După 2010", text: "Pe Calea Floreasca apar turnuri de birouri și ansambluri rezidențiale." },
    ],
    photo: { image: "/images/cartiere/floreasca-ford.webp", alt: "Fotografie veche, alb-negru, cu uzina Ford din Floreasca", caption: "Uzina Ford în 1935. Clădirea de pe Calea Floreasca 159 este monument istoric" },
  },
  transport: {
    lead: "Cartierul se parcurge ușor pe jos, iar stațiile de metrou sunt la marginile lui.",
    stations: [
      { name: "Aviatorilor (M2)", note: "la circa 0,9 km de Parcul Floreasca" },
      { name: "Ștefan cel Mare (M1)", note: "la circa 1,4 km" },
      { name: "Aurel Vlaicu (M2)", note: "la circa 1,6 km" },
    ],
    text: "Pe Bd. Barbu Văcărescu circulă din nou tramvaiul 5, din 8 martie 2026, după refacerea liniei.",
    from: "din Parcul Floreasca",
    distances: [
      { name: "Promenada Mall", v: 1.6 },
      { name: "Arcul de Triumf", v: 1.6 },
      { name: "Piața Victoriei", v: 1.7 },
      { name: "Gara de Nord", v: 2.8 },
      { name: "Piața Universității", v: 3.3 },
      { name: "Aeroportul Băneasa", v: 3.7 },
      { name: "Aeroportul Otopeni", v: 11.9 },
    ],
  },
  daily: [
    { title: "Școli", items: ["Școala Gimnazială „Maria Rosetti”, Str. Giuseppe Garibaldi 3", "Liceul Teoretic „C.A. Rosetti”, Str. Giuseppe Garibaldi 11", "Liceul Teoretic „Alexandru Vlahuță”, Str. Școala Floreasca 5"] },
    { title: "Grădinițe", items: ["Grădinița nr. 12 „Albinuța”, Str. Dinu Lipatti", "Paradisul Copiilor, Str. Rahmaninov 25"] },
    { title: "Cumpărături", items: ["Piața Floreasca, Calea Floreasca 111-113", "Kaufland, Lidl și Carrefour Market, Bd. Barbu Văcărescu", "One Gallery, Calea Floreasca 159"] },
    { title: "Timp liber", items: ["Lacul și Parcul Floreasca", "Parcul Verdi", "Muzeul „George Călinescu”, Str. George Călinescu 53"] },
  ],
  nearby: ["aviatiei", "domenii", "victoriei", "baneasa"],
  projects: [
    { title: "Liceul „Alexandru Vlahuță”", status: "Licitație în mai 2026", text: "Clădirea va fi consolidată și extinsă prin mansardare. Lucrările sunt estimate la 24 de luni, timp în care elevii vor învăța în spații modulare." },
    { title: "Piața Dorobanți", status: "Redeschisă în aprilie 2026", text: "După mai bine de șase ani, piața de pe Str. Radu Beller funcționează din nou, cu 12 tarabe pentru producători, zilnic între 8:00 și 20:00." },
  ],
  checks: [
    { title: "Casa e în Parcelarea Negroponte?", text: "Zona dintre Calea Floreasca, Str. Glucozei, Str. Rahmaninov și Str. Grădiștea Floreștilor este monument istoric (cod B-II-s-B-17921). Certificatul de urbanism arată ce reguli se aplică la adresa ta. Întreabă notarul și dacă statul are drept de preempțiune." },
    { title: "Cum e situația terenului?", text: "În Floreasca au existat retrocedări contestate. Cumpărătorii și băncile cer istoricul complet al proprietății, așa că strânge actele din timp." },
  ],
  faqs: [
    { q: "În ce sector este Floreasca?", a: "Mare parte în Sectorul 1, iar o parte în Sectorul 2. Adresa exactă contează pentru taxele locale și pentru școală." },
    { q: "Ce metrou este aproape de Floreasca?", a: "Aviatorilor, pe M2, la circa 0,9 km de Parcul Floreasca în linie dreaptă. Pentru sudul cartierului este utilă și stația Ștefan cel Mare, pe M1." },
    { q: "De ce diferă atât de mult prețurile în Floreasca?", a: "Din cauza vechimii. În ianuarie 2027 se cereau, în medie, 4.284 € pe metru pătrat în clădirile construite din 2010 și 2.888 € în cele mai vechi." },
  ],
  sources: [
    { label: "bucuresti.ro: istoria cartierului Floreasca", href: "https://www.bucuresti.ro/articole/cartierul-floreasca-o-istorie-ca-n-filme-de-la-groapa-de-gunoi-a-bucurestiului-la-mosia-boiereasca-si-zona-luxoasa-de-astazi-608" },
    { label: "Wikipedia: Floreasca", href: "https://ro.wikipedia.org/wiki/Floreasca" },
    { label: "Edupedu: modernizarea Liceului „Alexandru Vlahuță”", href: "https://www.edupedu.ro/liceul-teoretic-alexandru-vlahuta-din-bucuresti-va-fi-modernizat-si-extins-anunta-primaria-sectorului-1-am-lansat-licitatia-elevii-parintii-vor-fi-informati-din-timp-privind-relocarea/amp/" },
    { label: "Financiarul: redeschiderea Pieței Dorobanți", href: "https://financiarul.ro/agricultura/piata-dorobanti-se-redeschide-dupa-6-ani-cu-12-tarabe-pentru-fermierii-romani/" },
    src.monuments, src.heritageLaw, src.trams, src.metroStations,
  ],
};
