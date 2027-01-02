import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/seo";
import { site } from "./site";

// Conținutul paginii /am-incercat-deja: proprietari care au încercat să vândă, singuri sau cu alte agenții.
const title = "Nu se vinde casa în București? Ce schimbi acum";
const description =
  "Ai încercat să vinzi singur sau cu mai mulți agenți? Vezi cum reluăm vânzarea: preț pe date, anunțuri vechi scoase, vizite programate și feedback.";

// Un openGraph propriu înlocuiește tot ce vine din layout, inclusiv imaginea, deci o repetăm aici.
const shareImage = "/opengraph-image";

export const retryMeta: Metadata = {
  title,
  description,
  alternates: { canonical: "/am-incercat-deja" },
  openGraph: { title, description, url: "/am-incercat-deja", siteName: site.name, type: "website", locale: "ro_RO", images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

/** Data ultimei verificări a textelor și a surselor; se schimbă la fiecare revizie. */
export const retryReviewed = { iso: "2027-01-02", label: "ianuarie 2027" };

export const retryPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: title,
  url: absoluteUrl("/am-incercat-deja"),
  inLanguage: "ro-RO",
  dateModified: retryReviewed.iso,
  publisher: { "@id": absoluteUrl("/#agent") },
};

/** Serviciul, pentru Google și motoarele AI. */
export const retryServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Reluarea vânzării unei locuințe din București",
  serviceType: "Reprezentarea vânzătorului",
  description,
  url: absoluteUrl("/am-incercat-deja"),
  provider: { "@id": absoluteUrl("/#agent") },
  areaServed: { "@type": "City", name: "București" },
  audience: { "@type": "Audience", audienceType: "Proprietari care au încercat deja să vândă" },
};

/** Răspunsul scurt: trebuie să se înțeleagă și citat singur. */
export const retryAnswer = {
  q: "Ce faci dacă locuința nu se vinde?",
  a: "Nu repui același anunț. Reiei procesul în ordine: evaluare, profilul cumpărătorului, preț stabilit pe datele din piață, anunțuri vechi scoase, marketing refăcut și abia apoi promovare. Alice Necula, agent imobiliar în nordul Bucureștiului, conduce toate aceste etape și îți spune după fiecare vizită cum a reacționat cumpărătorul.",
};

type Item = { title: string; text: string };

export const restart: Item[] = [
  { title: "Evaluăm casa", text: "O văd ca și cum ar ieși acum pe piață și stabilim cui i se potrivește: profilul cumpărătorului." },
  { title: "Stabilim prețul", text: "Pornim de la datele din piață, nu de la prețul din anunțul vechi. Hotărârea rămâne a ta." },
  { title: "Scoatem anunțurile vechi", text: "Mă ocup eu de ele, ca nimeni să nu mai găsească aceeași casă cu alte poze și alt preț." },
  { title: "Refacem marketingul", text: "Fotografii, texte și prezentare noi, gândite pentru cumpărătorul pe care îl căutăm." },
  { title: "Începem promovarea", text: "Către publicul larg și către agențiile care reprezintă cumpărători." },
];

export const visits: Item[] = [
  { title: "Programate din timp", text: "Știi dinainte ziua și ora. Nu te sună nimeni de la poartă." },
  { title: "Cu cumpărători calificați", text: "Vorbesc cu fiecare înainte. La tine în casă ajung cei cărora li se potrivește." },
  { title: "Cu mine de față", text: "Sunt prezentă la toate vizitele. Nu e nevoie să fii acasă." },
  { title: "Cu un răspuns după", text: "Afli ce s-a întâmplat cu fiecare cumpărător: ce i-a plăcut, ce l-a oprit, ce a întrebat." },
];

export const agencies: Item[] = [
  { title: "Întâi închei ce e început", text: "Nu preiau o casă care are contracte în desfășurare cu alte agenții. Ți-ar putea face rău tocmai ție." },
  { title: "Îmi dai lista vizitelor", text: "Dacă ai avut contract de exclusivitate, îți cer lista celor care au văzut casa. Așa știm pentru cine ar putea cere comision agenția veche." },
  { title: "Apoi începem noi", text: "Un singur contract, un singur om care răspunde de preț, de anunț și de vizite." },
  { title: "Celelalte agenții rămân aproape", text: "Colaborez deschis cu toate agențiile care reprezintă un cumpărător și le prezint și lor casa." },
];

/** Exemplu inventat, ca să se vadă cum arată centralizarea după vizite. */
export const report = [
  { who: "Familie cu doi copii", liked: "Parcul și școala aproape", stopped: "Bucătăria închisă", next: "Revine cu un arhitect" },
  { who: "Cuplu, prima locuință", liked: "Lumina din living", stopped: "Prețul", next: "Așteaptă răspunsul băncii" },
  { who: "Cumpărător pentru investiție", liked: "Zona", stopped: "Etajul", next: "Nu continuă" },
  { who: "Familie care se mută din zonă", liked: "Curtea interioară", stopped: "Prețul", next: "A cerut actele" },
];

export const reading: Item[] = [
  { title: "Același motiv revine", text: "Dacă mai mulți se opresc la același lucru, nu mai e o părere. E reacția pieței." },
  { title: "Vin puțini", text: "Ne uităm la preț, la fotografii și la locurile în care apare anunțul." },
  { title: "Vin mulți, nu oferă", text: "Anunțul promite altceva decât găsesc la vizită sau prețul nu se susține pe loc." },
  { title: "Repoziționăm", text: "Îți arăt ce am strâns și ce recomand: alt preț, altă prezentare sau alt public." },
];

export const retryFaqs = [
  {
    q: "Pot lucra cu tine dacă am contract cu altă agenție?",
    a: "Nu cât timp contractul este în desfășurare. Aceeași casă promovată în paralel, cu prețuri și povești diferite, îți poate dăuna. Închei întâi relația cu celelalte agenții, apoi semnăm un contract nou.",
  },
  {
    q: "Ce verific înainte să închei contractul cu agenția veche?",
    a: "Până când este valabil, cum se încetează, dacă este exclusiv și ce scrie despre comision după încetare. Dacă ai avut exclusivitate, cere în scris lista cumpărătorilor care au văzut casa. Dacă o clauză nu este clară, întreabă un avocat.",
  },
  {
    q: "Datorez comision agenției vechi dacă vând mai târziu?",
    a: "Se poate, dacă vinzi unui cumpărător adus de ea. Codul civil spune că intermediarul are dreptul la comision când contractul se încheie ca urmare a intermedierii sale. Contează și ce ai semnat. Dacă ai avut contract de exclusivitate, îți cer lista celor care au văzut casa înainte să începem.",
  },
  {
    q: "De ce nu e mai bine cu mai mulți agenți deodată?",
    a: "Pentru că aceeași casă ajunge să apară de mai multe ori, cu prețuri și fotografii diferite. Cumpărătorul se întreabă ce nu e în regulă sau caută prețul cel mai mic. Eu prezint casa și celorlalte agenții, dar prețul, anunțul și vizitele trec printr-un singur loc.",
  },
  {
    q: "Trebuie să scad prețul?",
    a: "Nu neapărat. Întâi vedem ce spun datele din piață și ce s-a întâmplat până acum: câți au sunat, câți au venit și ce i-a oprit. Uneori problema este prețul, alteori prezentarea sau publicul căruia i-a fost arătată casa.",
  },
  {
    q: "Trebuie să fiu acasă la vizite?",
    a: "Nu. Sunt prezentă la toate vizitele și îți povestesc după fiecare ce s-a întâmplat. Vizitele sunt programate din timp, cu cumpărători calificați, ca să îți poți vedea de viață.",
  },
  {
    q: "Cine se ocupă de anunțurile vechi?",
    a: "Eu. Căutăm unde mai apare casa și mă ocup să fie scoase anunțurile, inclusiv cele puse de alte agenții, înainte să publicăm unul nou.",
  },
  {
    q: "Cât costă serviciul?",
    a: "Comisionul este de 3% din prețul de vânzare și se achită la finalizarea tranzacției. La comision nu se adaugă TVA. La semnarea contractului se plătește o taxă de listare de 1000 de lei, care se scade din comision la vânzare și nu se returnează dacă proprietatea nu se vinde.",
  },
];

const civil = "https://avocatcivil.net/ncc-actualizat-comentat/art-";
export const retrySources = [
  { label: "Codul civil, art. 2097: când se datorează comisionul", href: `${civil}2097` },
  { label: "art. 2099: comisionul când sunt mai mulți intermediari", href: `${civil}2099` },
];
