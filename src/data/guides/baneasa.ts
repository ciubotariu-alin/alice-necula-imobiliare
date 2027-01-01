import { m6, src } from "./common";
import type { Guide } from "./types";

export const baneasa: Guide = {
  slug: "baneasa",
  name: "Băneasa",
  inName: "în Băneasa",
  description: "Ghidul zonei Băneasa, Sector 1: case, ansambluri noi, pădure, viitorul metrou M6, prețurile din ianuarie 2027 și ce verifici înainte să vinzi.",
  tagline: "Case și ansambluri noi între lac, aeroport și pădure, în nordul Bucureștiului.",
  hero: "/images/cartiere/baneasa-minovici.webp",
  facts: [
    { value: "1792", label: "Biserica Sfântul Nicolae", note: "ctitorie a familiei Văcărescu" },
    { value: "2", label: "stații noi de metrou", note: "în construcție, pe M6" },
    { value: "62", label: "de oferte de vânzare", note: "apartamente, case și terenuri, ianuarie 2027" },
  ],
  intro: [
    "Băneasa ocupă o bună parte din nordul Sectorului 1, pe ambele părți ale drumului spre Ploiești. Cuprinde zone destul de diferite: satul vechi, străzile din jurul aeroportului, centrul comercial și ansamblurile de lângă pădure.",
    "De aceea adresa exactă contează mai mult decât numele cartierului. Între o casă de lângă lac și un apartament din Greenfield pot fi câțiva kilometri.",
  ],
  keyPoints: [
    "Case și vile în zona veche, ansambluri de apartamente spre pădure.",
    "Aeroportul Băneasa, gara și Băneasa Shopping City sunt în zonă.",
    "Pădurea Băneasa este cel mai mare trup de pădure legat de Capitală.",
    "Azi nu are metrou. Două stații M6 sunt în construcție.",
  ],
  housing: [
    { period: "Zona veche", title: "Case și vile", text: "Pe străzile din jurul Bd. Ion Ionescu de la Brad și al Bd. Aerogării. În ianuarie 2027, casele se cereau, în medie, cu 674.800 €." },
    { period: "După 2010", title: "Apartamente noi", text: "25 din cele 41 de apartamente scoase la vânzare în ianuarie 2027 erau în clădiri din 2010 sau mai noi." },
    { period: "Spre pădure", title: "Ansambluri rezidențiale", text: "Cartierul Greenfield, de pe Aleea Teișani, este cel mai cunoscut. Aici se pregătește și o școală nouă." },
  ],
  history: {
    title: "Satul unei bănese",
    items: [
      { year: "Sec. XVII", text: "Satul Cârstienești ajunge la soția banului Mareș. De la titlul ei, „băneasa”, vine numele de azi." },
      { year: "1792", text: "Se ridică Biserica Sfântul Nicolae, pe moșia familiei Văcărescu." },
      { year: "1866", text: "Pe 10 mai, viitorul rege Carol I primește aici cheia orașului." },
      { year: "1909", text: "Louis Blériot face zboruri demonstrative pe hipodromul Băneasa." },
      { year: "1912", text: "Se deschide prima școală de pilotaj din țară." },
      { year: "1947", text: "Începe construcția aerogării în formă de elice cu trei pale, azi monument istoric." },
    ],
    photo: { image: "/images/cartiere/baneasa-biserica.webp", alt: "Biserica Sfântul Nicolae din Băneasa, albă, cu pridvor pe coloane", caption: "Biserica Sfântul Nicolae, Șos. București–Ploiești 6-8" },
  },
  places: {
    id: "padure",
    menu: "Pădurea",
    title: "Pădurea Băneasa",
    text: [
      "Este una dintre ultimele rămășițe ale Codrilor Vlăsiei, pădurile care acopereau cândva o mare parte din câmpia Munteniei. Cresc aici stejari, carpeni, tei, ulmi și frasini, iar la marginea ei se află Grădina Zoologică.",
    ],
  },
  transport: {
    lead: "Până la deschiderea M6, drumul spre centru se face pe DN1, cu autobuzul, cu tramvaiul 5 de la Podul Băneasa sau cu trenul din Gara Băneasa.",
    stations: [
      { name: "Aurel Vlaicu (M2)", note: "la circa 2,1 km de Piața Băneasa" },
      { name: "Gara Băneasa (M6)", note: "în construcție, structura gata în proporție de 82%" },
      { name: "Aeroport Băneasa (M6)", note: "în construcție, structura gata în proporție de 86%" },
    ],
    text: "Stadiile sunt de la finalul lunii noiembrie 2026.",
    from: "din Piața Băneasa, Bd. Aerogării",
    distances: [
      { name: "Aeroportul Băneasa", v: 0.2 },
      { name: "Băneasa Shopping City", v: 1.5 },
      { name: "Promenada Mall", v: 2.4 },
      { name: "Arcul de Triumf", v: 3.1 },
      { name: "Piața Victoriei", v: 4.7 },
      { name: "Piața Universității", v: 6.7 },
      { name: "Aeroportul Otopeni", v: 8.5 },
    ],
  },
  daily: [
    { title: "Școli", items: ["Școala Gimnazială nr. 6, Str. C. Dobrogeanu-Gherea 74", "Școala Gimnazială nr. 7, Str. Neagoe Vodă 11", "Liceul Pedagogic „Anastasia Popescu”, Bd. Ficusului 38A"] },
    { title: "Grădinițe", items: ["Grădinița nr. 121, Str. Băneasa 12", "Grădinița nr. 206, Str. C. Dobrogeanu-Gherea 154"] },
    { title: "Cumpărături", items: ["Băneasa Shopping City, Șos. București–Ploiești 42D", "Piața Băneasa, Bd. Aerogării 29"] },
    { title: "Sănătate și cultură", items: ["Spitalul Băneasa Regina Maria, Str. C. Dobrogeanu-Gherea 85A", "Muzeul „Prof. Dr. Nicolae Minovici”, Str. Dr. Nicolae Minovici 1"] },
  ],
  nearby: ["aviatiei", "damaroaia", "sisesti", "domenii", "pajura"],
  projects: [
    m6("Tunelurile dintre viitoarele stații Tokyo, Aeroport Băneasa, Gara Băneasa și Piața Montreal sunt săpate."),
    { title: "Podul Băneasa", status: "Finanțare semnată în decembrie 2026", text: "Podul de pe DN1 va fi consolidat. Primăria Capitalei spune că începe lucrările doar acolo unde nu sunt alte șantiere, așa că data nu e stabilită." },
    { title: "Străzi mai sigure lângă școli", status: "Anunțat în decembrie 2026", text: "Un proiect de 18,9 milioane de lei, în jurul a 16 unități de învățământ: treceri de pietoni înălțate și iluminate, trotuare refăcute și locuri de oprire pentru părinți." },
    { title: "Școală nouă în Greenfield", status: "În pregătire", text: "Sectorul 1 cere terenul pentru strada de acces spre noua școală și grădiniță de pe Aleea Teișani. Hotărârea nu aprobă încă începerea lucrărilor." },
  ],
  checks: [
    { title: "Strada are apă și canalizare?", text: "Asociația Băneasa 21 spune că aproximativ 70 de străzi din Sectorul 1 nu au încă apă și canalizare. Dacă a ta e racordată, arată contractele. Dacă nu, spune-o de la început, pentru că oricum se va afla." },
    { title: "Cum e situația terenului?", text: "O parte din terenurile fostei Ferme Regale Băneasa a făcut obiectul unor procese de retrocedare. Dacă locuința e în zonă, pregătește istoricul complet al proprietății." },
  ],
  faqs: [
    { q: "Ce zone cuprinde Băneasa?", a: "Băneasa veche, Băneasa-sat, zona gării și a aeroportului și zona centrului comercial. Spre nord se continuă cu Vatra Nouă și cu ansamblurile de lângă pădure." },
    { q: "Când ajunge metroul în Băneasa?", a: "Stațiile Gara Băneasa și Aeroport Băneasa sunt în construcție, pe magistrala M6. Structura liniei ar trebui terminată în prima parte a lui 2029, iar trenurile vor circula după aceea." },
    { q: "De unde vine numele Băneasa?", a: "De la soția banului Mareș, stăpâna moșiei în secolul al XVII-lea. „Băneasă” era numele dat soției unui ban, unul dintre cele mai înalte ranguri boierești." },
  ],
  sources: [
    { label: "bucuresti.ro: povestea cartierului Băneasa", href: "https://www.bucuresti.ro/articole/baneasa-unul-dintre-cele-mai-vechi-cartiere-ale-bucurestiului-povestea-sotiei-banului-mares-din-secolul-al-xvii-lea-368" },
    { label: "bucuresti.ro: Pădurea Băneasa", href: "https://www.bucuresti.ro/articole/padurea-baneasa-ultimul-fragment-ramas-din-codrii-vlasiei-povestea-parcului-natural-de-la-marginea-bucurestiului-2483" },
    { label: "Economica: strada de acces spre școala din Greenfield", href: "https://www.economica.net/?p=1008870" },
    src.baneasaWiki, src.m6, src.m6Deadline, src.passages, src.trams, src.saferRoads, src.dirtRoads, src.monuments,
  ],
};
