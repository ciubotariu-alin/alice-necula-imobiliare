import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/seo";
import { site } from "./site";

// Conținutul paginii /casa-cu-teren. Regulile despre construcții vin din Legea 169/2026 (în vigoare din
// 25 august 2026), care a înlocuit Legea 50/1991. Termenul de un an de la art. 301 alin. (7) expiră în
// august 2027: textele de la `rules` și `landFaqs` trebuie revizuite atunci.
const title = "Vinzi o casă cu teren în București? Acte și preț";
const description =
  "Casa și terenul se evaluează împreună. Vezi ce acte pregătești, când ajută certificatul de urbanism și ce faci cu o construcție neînscrisă.";

// Un openGraph propriu înlocuiește tot ce vine din layout, inclusiv imaginea, deci o repetăm aici.
const shareImage = "/opengraph-image";

export const landMeta: Metadata = {
  title,
  description,
  alternates: { canonical: "/casa-cu-teren" },
  openGraph: { title, description, url: "/casa-cu-teren", siteName: site.name, type: "website", locale: "ro_RO", images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

/** Data ultimei verificări a textelor și a surselor; se schimbă la fiecare revizie. */
export const landReviewed = { iso: "2027-01-02", label: "ianuarie 2027" };

export const landPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: title,
  url: absoluteUrl("/casa-cu-teren"),
  inLanguage: "ro-RO",
  dateModified: landReviewed.iso,
  publisher: { "@id": absoluteUrl("/#agent") },
};

/** Serviciul, pentru Google și motoarele AI. */
export const landServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Vânzarea unei case cu teren în București",
  serviceType: "Reprezentarea vânzătorului",
  description,
  url: absoluteUrl("/casa-cu-teren"),
  provider: { "@id": absoluteUrl("/#agent") },
  areaServed: { "@type": "City", name: "București" },
  audience: { "@type": "Audience", audienceType: "Proprietari care vând o casă cu teren" },
};

/** Răspunsul scurt: trebuie să se înțeleagă și citat singur. */
export const landAnswer = {
  q: "Cum se vinde o casă cu teren în București?",
  a: "Ca un singur produs, nu ca două. Prețul pornește de la cât valorează casa și terenul împreună pentru cel mai potrivit cumpărător. Înainte de anunț, Alice Necula, agent imobiliar în nordul Bucureștiului, compară actele cu ce este pe teren: suprafața, construcțiile neînscrise și lucrările fără autorizație.",
};

type Item = { title: string; text: string };

/** Ce cumpără omul, după starea casei. */
export const states = [
  { title: "Se poate locui în ea", who: "Cine caută o casă cu curte", looks: "Camerele, lumina, grădina, liniștea", paper: "Autorizația de construire" },
  { title: "Cere lucrări mari", who: "Cine vrea să o refacă pe gustul lui", looks: "Structura, acoperișul, cât se poate extinde", paper: "Autorizația și planurile casei" },
  { title: "Este demolabilă", who: "Cine vrea să construiască altceva", looks: "Terenul, accesul și ce se poate ridica pe el", paper: "Certificatul de urbanism" },
];

/** Exemplu inventat: ce nu se potrivește între acte și curte. */
export const gaps = [
  { what: "Terenul", paper: "500 mp", real: "485 mp măsurați" },
  { what: "Casa", paper: "Parter, 90 mp", real: "Parter, 90 mp" },
  { what: "Extinderea", paper: "Nu apare", real: "O cameră și o baie" },
  { what: "Garajul", paper: "Nu apare", real: "24 mp, lângă gard" },
];

export const papers: Item[] = [
  { title: "Actul de proprietate", text: "Arată cum a ajuns casa la tine: cumpărare, moștenire, donație." },
  { title: "Documentația cadastrală", text: "Arată limitele terenului, suprafața măsurată și construcțiile înscrise." },
  { title: "Autorizația de construire", text: "Pentru casă și pentru tot ce s-a adăugat după aceea." },
  { title: "Certificatul de urbanism", text: "Ajută foarte mult când casa e demolabilă: arată ce se poate construi după regulile de acum." },
];

/** Construcții și extinderi fără autorizație, după regulile în vigoare din 25 august 2026. */
export const rules: Item[] = [
  { title: "Construite înainte de 1 august 2001", text: "Se pot înscrie în cartea funciară cu un certificat fiscal de la primărie și documentație cadastrală." },
  { title: "Case mici și anexe", text: "Până la 150 mp, casa cu parter sau cu parter și etaj poate primi o autorizație de regularizare, în afara zonelor protejate. La fel, anexele." },
  { title: "Alte construcții", text: "Autorizația de regularizare se poate cere doar un an de la 25 august 2026, cu taxe de zece ori mai mari." },
  { title: "Nu este automat", text: "Primăria verifică regulile de urbanism și calitatea construcției, cu expertiză tehnică. Poate și refuza." },
];

export const landFaqs = [
  {
    q: "Casa și terenul se evaluează separat?",
    a: "Nu. Sunt un singur produs. Mă uit la cât valorează împreună pentru cel mai bun cumpărător posibil. La o casă bună de locuit contează cum se trăiește în ea. La una demolabilă contează ce se poate construi în loc.",
  },
  {
    q: "Cui îi prezinți casa?",
    a: "Tuturor cumpărătorilor calificați: și celor care vor să locuiască în ea, și celor care vor să construiască. Așa aflăm cine dă cel mai mult pe casă și teren împreună.",
  },
  {
    q: "Când am nevoie de certificat de urbanism?",
    a: "Ajută cel mai mult când casa e demolabilă, pentru că arată ce se poate construi pe teren după reglementările actuale. Este un act de informare: nu dă dreptul să construiești sau să demolezi.",
  },
  {
    q: "Ce fac dacă suprafața din acte nu e cea de pe teren?",
    a: "Un cadastrist autorizat măsoară terenul și îți spune cum se corectează actele. E bine să afli înainte de anunț. Dacă prețul e stabilit pe metru pătrat și suprafața reală e mai mică decât în contract, cumpărătorul poate cere, potrivit Codului civil, un preț mai mic.",
  },
  {
    q: "Pot vinde o casă cu o extindere fără autorizație?",
    a: "Întreabă notarul înainte de anunț, pentru că răspunsul depinde de când și cum s-a făcut extinderea. Cumpărătorul trebuie să știe de ea. Dacă plătește cu credit, și banca verifică actele.",
  },
  {
    q: "Ce înseamnă o construcție neînscrisă?",
    a: "Că există în curte, dar nu apare în cartea funciară. Poate avea autorizație și să nu fi fost înscrisă niciodată sau poate să nu fi avut deloc. Sunt două situații diferite, cu pași diferiți.",
  },
  {
    q: "E mai bine să demolez casa veche înainte de vânzare?",
    a: "Nu. Demolarea cere autorizație, timp și bani, iar un cumpărător poate vrea tocmai casa. Hotărârea îi rămâne lui. Pe tine te ajută mai mult certificatul de urbanism, care arată ce se poate construi.",
  },
  {
    q: "Cât costă serviciul?",
    a: "Comisionul este de 3% din prețul de vânzare și se achită la finalizarea tranzacției. La comision nu se adaugă TVA. La semnarea contractului se plătește o taxă de listare de 1000 de lei, care se scade din comision la vânzare și nu se returnează dacă proprietatea nu se vinde.",
  },
];

export const landSources = [
  { label: "Legea 169/2026, art. 253: certificatul de urbanism", href: "https://catuc.com.ro/art/253" },
  { label: "art. 301: autorizația de regularizare", href: "https://catuc.com.ro/art/301" },
  {
    label: "construcțiile dinainte de 1 august 2001",
    href: "https://alba24.ro/constructiile-fara-acte-cum-se-intabuleaza-cele-ridicate-inainte-de-1-august-2001-si-cand-se-aplica-regularizarea-1165168.html",
  },
  { label: "Codul civil, art. 1743: diferența de suprafață", href: "https://avocatcivil.net/ncc-actualizat-comentat/art-1743" },
];
