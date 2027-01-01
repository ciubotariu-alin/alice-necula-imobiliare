// Ghidul cartierului Bucureștii Noi. Fiecare cifră are sursa în lista `sources`, de la finalul paginii.
// La actualizare: schimbă cifra, data din `updated` și rândul din `sources`.

export const updated = { iso: "2027-01-01", label: "ianuarie 2027" };

export const video = {
  title: "Afacerea Bucureștii Noi: povestea cartierului",
  url: "https://www.tiktok.com/@alicenecula/video/7677661548726422807",
  image: "/images/cartiere/bucurestii-noi-video.webp",
};

export const facts = [
  { value: "4", label: "stații de metrou", note: "pe magistrala M4" },
  { value: "1898", label: "începe parcelarea", note: "moșia lui Nicolae Bazilescu" },
  { value: "3.041", label: "arbori în parc", note: "Primăria Sectorului 1, 2026" },
  { value: "2.378 €", label: "pe m² util, preț cerut", note: "apartamente, ianuarie 2027" },
];

export const keyPoints = [
  "Străzi drepte, în grilă, cu parcele de circa 300 m² pentru case și vile mici.",
  "Case și vile din anii 1930, blocuri din anii 1950 și 1960, plus construcții noi.",
  "Parcul Bazilescu, în centrul cartierului, păstrează arbori din vechii Codri ai Vlăsiei.",
  "Parcelarea Bazilescu este pe lista monumentelor istorice. Contează dacă renovezi sau vinzi.",
  "Pe Bd. Bucureștii Noi se refac liniile de tramvai, din aprilie 2026.",
];

export const housing = [
  {
    image: "/images/cartiere/bucurestii-noi-casa.webp",
    alt: "Casă cu acoperiș de țiglă și curte pe Strada Neajlovului",
    period: "Din anii 1930",
    title: "Case și vile cu curte",
    text: "Predomină în cartier. Îmbină stilurile epocii: neoromânesc, Art Deco și mauro-florentin. Multe au fost ridicate fără arhitect.",
  },
  {
    image: "/images/cartiere/bucurestii-noi-blocuri-1950.webp",
    alt: "Vedere aeriană din anii 1950 cu ansamblul de blocuri de pe Bulevardul Bucureștii Noi",
    period: "1954–1958",
    title: "Blocurile de pe bulevard",
    text: "Ansamblul „Înfrățirea între popoare”, în stilul realismului socialist, proiectat de N. Porumbescu, D. Bacalu și T. Stănescu.",
  },
  {
    image: "/images/cartiere/bucurestii-noi-blocuri-1960.webp",
    alt: "Blocuri înalte din anii 1960 pe Bulevardul Bucureștii Noi",
    period: "1965–1970",
    title: "Blocurile cu 10 etaje",
    text: "Construcții moderniste, ridicate tot de-a lungul bulevardului, împreună cu trei blocuri de patru etaje.",
  },
];

export const timeline = [
  { year: "1898", text: "Juristul Nicolae Bazilescu începe parcelarea moșiei Măicănești-Grefoaicele. Din circa 295 ha, 155 ha sunt scoase la vânzare. Restul rămâne pentru străzi, piețe și parc." },
  { year: "1909", text: "Se încheie construcția bisericii Bazilescu, ridicată pe cheltuiala familiei." },
  { year: "1913", text: "Peste 1.400 de oameni cumpăraseră deja teren în noua așezare." },
  { year: "1925", text: "Satul intră în comuna Grivița–Bucureștii Noi." },
  { year: "Anii 1950", text: "Cartierul este inclus în București. Apar Teatrul de Vară (1953) și primele blocuri." },
  { year: "2004", text: "Parcelarea Bazilescu este înscrisă pe lista monumentelor istorice." },
  { year: "2011", text: "Se deschid stațiile de metrou Jiului și Parc Bazilescu." },
  { year: "2017", text: "Metroul ajunge la Laminorului și Străulești." },
];

export const metro = [
  { name: "Jiului", note: "deschisă în 2011" },
  { name: "Parc Bazilescu", note: "deschisă în 2011, lângă parc" },
  { name: "Laminorului", note: "deschisă în 2017" },
  { name: "Străulești", note: "capăt de linie, cu parcare Park & Ride" },
];

// Linie dreaptă de la stația Parc Bazilescu, calculată din coordonatele OpenStreetMap.
export const distances = [
  { name: "Colosseum Mall", v: 1.7 },
  { name: "Aeroportul Băneasa", v: 3.5 },
  { name: "Arcul de Triumf", v: 3.9 },
  { name: "Băneasa Shopping City", v: 4.7 },
  { name: "Gara de Nord", v: 5.2 },
  { name: "Piața Victoriei", v: 5.5 },
  { name: "Piața Universității", v: 7.6 },
  { name: "Aeroportul Otopeni", v: 10.1 },
];

export const daily = [
  {
    title: "Școli",
    items: [
      "Școala Gimnazială nr. 179, Str. Ardealului 34",
      "Școala Gimnazială nr. 181, Str. Nazarcea 30",
      "Colegiul Național „Constantin Brâncoveanu”, Str. Pajurei 9, în Pajura",
    ],
  },
  {
    title: "Grădinițe",
    items: ["Grădinița nr. 44, Str. Bârlogeni 24", "Grădinița nr. 47, Str. Mitropolit Varlaam 130"],
  },
  {
    title: "Cumpărături",
    items: [
      "Piața 16 Februarie, Str. Pieței",
      "Kaufland, Lidl, Penny și Mega Image pe Bd. Bucureștii Noi",
      "Colosseum Mall, pe Șos. Chitilei",
    ],
  },
  {
    title: "Cultură și comunitate",
    items: ["Biblioteca „Dimitrie Bolintineanu”, Bd. Bucureștii Noi 105", "Clubul Copiilor Sector 1, în Parcul Bazilescu"],
  },
];

export const prices = [
  { type: "Apartamente, toate", avg: "138.300 €", sqm: "2.378 €", range: "2.132 – 2.598 €", n: 45 },
  { type: "Apartamente cu 2 camere", avg: "125.500 €", sqm: "2.345 €", range: "2.059 – 2.558 €", n: 28 },
  { type: "Apartamente cu 3 camere", avg: "201.400 €", sqm: "2.483 €", range: "2.277 – 2.640 €", n: 13 },
  { type: "Construite din 2010", avg: "155.000 €", sqm: "2.491 €", range: "2.274 – 2.671 €", n: 27 },
  { type: "Construite până în 2009", avg: "103.600 €", sqm: "2.197 €", range: "2.050 – 2.353 €", n: 13 },
  { type: "Case și vile", avg: "308.700 €", sqm: "2.334 €", range: "1.456 – 2.871 €", n: 15 },
];

export const priceHistory = [
  { name: "Ian. 2024", v: 1947 },
  { name: "Ian. 2025", v: 2213 },
  { name: "Ian. 2026", v: 2382 },
  { name: "Ian. 2027", v: 2378, hi: true },
];

export const nearby = [
  { name: "Domenii", v: 3207 },
  { name: "Băneasa", v: 3003 },
  { name: "Dămăroaia", v: 2985 },
  { name: "Pajura", v: 2481 },
  { name: "Bucureștii Noi", v: 2378, hi: true },
  { name: "Media București", v: 2309 },
  { name: "Străulești", v: 2275 },
  { name: "1 Mai", v: 2251 },
];

export const projects = [
  {
    title: "Liniile de tramvai",
    status: "În lucru",
    text: "Din aprilie 2026 se refac șinele de pe Bd. Bucureștii Noi, Bd. Gloriei și Str. Piatra Morii. Fac parte dintr-un lot de 6,7 km, între Piața Victoriei și Dămăroaia. Linia 53 are traseul scurtat.",
  },
  {
    title: "Teatrul de Vară",
    status: "Promis în primăvara lui 2027",
    text: "Lucrările erau gata în proporție de 98% în septembrie 2026. În noiembrie, bugetul a crescut la 51 de milioane de lei, pentru dotări și intervenții suplimentare.",
  },
  {
    title: "Parcul Bazilescu",
    status: "Aprobat în februarie 2026",
    text: "Alei refăcute, trasee pentru biciclete și alergare, locuri de joacă și terenuri de sport noi. Spațiul verde ar crește la 9,52 ha, iar arborii la circa 3.500.",
  },
  {
    title: "Fostul cinema „Înfrățirea”",
    status: "Licitație în noiembrie 2026",
    text: "Clădirea de la nr. 66, cunoscută și ca Teatrul Masca, ar urma să devină muzeu interactiv de artă și știință, cu sală de spectacole.",
  },
  {
    title: "Metroul spre Otopeni",
    status: "În lucru",
    text: "Viitoarea magistrală M6 pornește din stația 1 Mai, prima după Jiului, spre centru. Structura ar trebui să fie gata în prima parte a lui 2029. Circulația trenurilor vine după aceea.",
  },
];

export const sellerChecks = [
  {
    title: "Casa e în Parcelarea Bazilescu?",
    text: "Zona e monument istoric (cod B-II-s-B-17913) și cuprinde, între altele, Bd. Laminorului, Bd. Gloriei, Str. Neajlovului, Str. Coralilor, Str. Piatra Morii și Str. Triumfului. Certificatul de urbanism arată ce reguli se aplică la adresa ta.",
  },
  {
    title: "Are statul drept de preempțiune?",
    text: "Un monument istoric aflat în proprietate privată se vinde numai după ce statul, apoi primăria, renunță la dreptul de a-l cumpăra cu prioritate. Statul are la dispoziție cel mult 25 de zile. Întreabă notarul din timp dacă regula se aplică locuinței tale.",
  },
  {
    title: "De cât timp ești proprietar?",
    text: "Impozitul pe venitul din vânzare este de 3% dacă ai locuința de cel mult trei ani și de 1% dacă o ai de mai mult timp. Notarul îl calculează și îl reține.",
  },
  {
    title: "Ai plătit impozitul local?",
    text: "Pentru 2027, impozitul pe locuință în București este 0,1% din valoarea de calcul. Dacă plătești tot anul până la 31 martie, ai reducere de 10%.",
  },
];

export const faqs = [
  {
    q: "Unde se află cartierul Bucureștii Noi?",
    a: "În nord-vestul Bucureștiului, în Sectorul 1, de-a lungul Bulevardului Bucureștii Noi. Se învecinează cu Dămăroaia, Pajura și Străulești, iar la nord și est are Lacul Grivița.",
  },
  {
    q: "Ce stații de metrou are Bucureștii Noi?",
    a: "Patru stații de pe magistrala M4: Jiului, Parc Bazilescu, Laminorului și Străulești. De la Parc Bazilescu până la Gara de Nord sunt cinci stații.",
  },
  {
    q: "Cât costă un apartament în Bucureștii Noi?",
    a: "În ianuarie 2027, prețul mediu cerut era de 2.378 € pe metru pătrat util, adică 125.500 € pentru două camere și 201.400 € pentru trei camere, conform oferteimobiliare.ro. Sunt prețuri din anunțuri. Prețul final este de obicei mai mic.",
  },
  {
    q: "Au crescut prețurile în ultimul an?",
    a: "Aproape deloc: 2.382 € pe metru pătrat în ianuarie 2026 și 2.378 € în ianuarie 2027. Față de ianuarie 2024, prețul cerut e mai mare cu circa 22%.",
  },
  {
    q: "Dămăroaia și Pajura fac parte din Bucureștii Noi?",
    a: "Depinde de sursă. Unele descrieri le includ ca zone ale cartierului, dar anunțurile imobiliare le tratează separat, cu prețuri diferite. De aceea contează cum e încadrată o locuință aflată la limita dintre ele.",
  },
  {
    q: "Este Bucureștii Noi zonă istorică?",
    a: "O parte da. Parcelarea Bazilescu, trasată la sfârșitul secolului al XIX-lea, este pe lista monumentelor istorice, grupa B. Lucrările la clădirile din zona protejată pot avea nevoie de avizul Direcției pentru Cultură.",
  },
  {
    q: "Cât se cere pe chirie în Bucureștii Noi?",
    a: "În ianuarie 2027, chiria medie cerută era de 645 € pe lună pentru două camere și 720 € pentru trei camere, conform oferteimobiliare.ro.",
  },
];

export const sources = [
  { label: "oferteimobiliare.ro: prețuri în Bucureștii Noi, ianuarie 2027", href: "https://www.oferteimobiliare.ro/indici-imobiliare/bucuresti/bucurestii-noi" },
  { label: "oferteimobiliare.ro: prețuri pe cartiere în București, ianuarie 2027", href: "https://www.oferteimobiliare.ro/indici-imobiliare/bucuresti" },
  { label: "Wikipedia: Bucureștii Noi", href: "https://ro.wikipedia.org/wiki/Bucure%C8%99tii_Noi" },
  { label: "Wikipedia: Parcul Bazilescu", href: "https://ro.wikipedia.org/wiki/Parcul_Bazilescu" },
  { label: "bucharest.ro: istoria cartierului", href: "https://www.bucharest.ro/articles/bucurestii-noi-the-bucharest-neighborhood-built-from-scratch-by-lawyer-nicolae-basilescu-657" },
  { label: "Evenimentul Zilei: fosta moșie Bazilescu", href: "https://evz.ro/fosta-mosie-bazilescu-este-bantuita-de-fantomele-trecutului.html" },
  { label: "Lista monumentelor istorice, Sectorul 1", href: "https://ro.wikipedia.org/wiki/Lista_monumentelor_istorice_din_Bucure%C8%99ti,_sector_1" },
  { label: "Legea 422/2001 privind monumentele istorice", href: "https://oar.archi/wp-content/uploads/2024/06/Legea-422_2001-privind-protejarea-monumentelor-istorice.pdf" },
  { label: "Mediafax: deschiderea stațiilor Jiului și Parc Bazilescu", href: "https://www.mediafax.ro/?p=9798084" },
  { label: "Antena 3: deschiderea stațiilor Laminorului și Străulești", href: "https://www.antena3.ro/economic/auto/metrorex-a-deschis-circulatia-in-statiile-de-metrou-laminorului-si-straulesti-406265.html" },
  { label: "TPBI: liniile 53 și 331, aprilie 2026", href: "https://tpbi.ro/lucrari-de-reabilitare-a-infrastructurii-de-tramvai-liniile-53-si-331-modificate-incepand-de-luni/" },
  { label: "bucuresti.ro: șantierele de tramvai, decembrie 2026", href: "https://www.bucuresti.ro/articole/cum-au-avansat-santierele-de-linii-de-tramvai-in-2026-cati-kilometri-au-fost-modernizati-unde-au-inceput-santiere-noi-si-ce-proiecte-au-ramas-blocate-2994" },
  { label: "Primăria Sectorului 1: proiectul Parcului Bazilescu, februarie 2026", href: "https://primariasector1.ro/proiectul-parcului-bazilescu-mai-mult-spatiu-verde-si-mai-multi-arbori-dupa-modernizare-2/" },
  { label: "bucuresti.ro: Teatrul de Vară, noiembrie 2026", href: "https://www.bucuresti.ro/articole/sectorul-1-teatrul-de-vara-din-parcul-bazilescu-tot-inchis-dupa-7-ani-si-3-primari-lucrarile-sunt-gata-dar-abia-acum-se-cumpara-dotarile-ce-promite-george-tuta-2600" },
  { label: "bucuresti.ro: fostul Teatru Masca, noiembrie 2026", href: "https://www.bucuresti.ro/articole/fostul-teatru-masca-din-bucurestii-noi-transformat-in-muzeu-interactiv-de-arta-si-stiinta-primaria-sectorului-1-a-lansat-licitatia-pentru-lucrari-de-modernizare-2525" },
  { label: "Evenimentul Zilei: stadiul magistralei M6", href: "https://evz.ro/vesti-de-ultima-ora-despre-magistrala-m6-de-metrou-ministrul-transporturilor-anunta-cat-s-a-avansat-pe-santierul-1-mai-otopeni.html" },
  { label: "Financiarul: impozitele locale din București pentru 2027", href: "https://financiarul.ro/economie/bucurestiul-pastreaza-reducerea-de-10-la-impozitele-pe-cladiri-terenuri-si-masini-datorate-pentru-intregul-an-si-platite-integral-pana-la-31-martie-2027/" },
  { label: "Verifi: impozitul la vânzare, neschimbat pentru 2027", href: "https://verifi.ro/ghid/e-proprietatea-impozit-valoare-de-piata-2027" },
  { label: "OpenStreetMap: adrese, magazine și coordonate (© contribuitorii OpenStreetMap)", href: "https://www.openstreetmap.org/copyright" },
];

const commons = "https://commons.wikimedia.org/wiki/File:";
const bySa = "CC BY-SA 4.0";
export const photoCredits = [
  { what: "Parcul Bazilescu", by: "Asybaris01", license: bySa, href: commons + "Teatrul_de_var%C4%83_din_Parcul_Bazilescu_din_Bucure%C8%99ti,_Rom%C3%A2nia_(01).jpg" },
  { what: "Teatrul de Vară", by: "Asybaris01", license: bySa, href: commons + "Teatrul_de_var%C4%83_din_Parcul_Bazilescu_din_Bucure%C8%99ti,_Rom%C3%A2nia_(19).jpg" },
  { what: "Biserica Bazilescu", by: "Neoclassicism Enthusiast", license: bySa, href: commons + "116_Bulevardul_Bucure%C8%99tii_Noi,_Bucharest_(01).jpg" },
  { what: "Casa de pe Strada Neajlovului", by: "Neoclassicism Enthusiast", license: bySa, href: commons + "5_Strada_Neajlovului,_Bucharest_(01).jpg" },
  { what: "Blocurile din anii 1960", by: "Neoclassicism Enthusiast", license: bySa, href: commons + "View_with_apartment_buildings_from_the_1960s_on_Bulevardul_Bucure%C8%99tii_Noi_in_Bucharest,_Romania.jpg" },
  { what: "Blocurile din anii 1950", by: "autor necunoscut", license: "domeniu public", href: commons + "Socialist_Realist_apartment_buildings_on_Bulevardul_Bucure%C8%99tii_Noi_in_Bucharest,_Romania,_before_the_Modernist_apartment_buildings_were_erected_across_the_boulevard.jpg" },
];
