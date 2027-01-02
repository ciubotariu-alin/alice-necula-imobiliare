import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/seo";
import { site } from "./site";

// Conținutul paginii /casa-mostenita: vânzarea unei locuințe primite prin moștenire.
const title = "Vânzare casă moștenită București: acte, impozit";
const description =
  "Cum vinzi o casă sau un apartament moștenit în București: ce acte trebuie, cine semnează, ce impozit plătești și de ce mă ocup eu.";

// Un openGraph propriu înlocuiește tot ce vine din layout, inclusiv imaginea, deci o repetăm aici.
const shareImage = "/opengraph-image";

export const inheritedMeta: Metadata = {
  title,
  description,
  alternates: { canonical: "/casa-mostenita" },
  openGraph: { title, description, url: "/casa-mostenita", siteName: site.name, type: "website", locale: "ro_RO", images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

/** Serviciul, pentru Google și motoarele AI. */
export const inheritedServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Vânzarea unei locuințe moștenite în București",
  serviceType: "Reprezentarea vânzătorului",
  description,
  url: absoluteUrl("/casa-mostenita"),
  provider: { "@id": absoluteUrl("/#agent") },
  areaServed: { "@type": "City", name: "București" },
  audience: { "@type": "Audience", audienceType: "Moștenitori care vând o locuință" },
};

/** Răspunsul scurt: trebuie să se înțeleagă și citat singur. */
export const inheritedAnswer = {
  q: "Cum se vinde o casă moștenită în București?",
  a: "Întâi se face succesiunea la notar, apoi moștenitorii își înscriu dreptul în cartea funciară. După aceea, casa se poate vinde cu acordul tuturor. Impozitul la vânzare este de 3% în primii trei ani de la succesiune și de 1% după aceea. Alice Necula, agent imobiliar în nordul Bucureștiului, face evaluarea când actele sunt gata, este prezentă la toate vizitele și ține legătura permanent cu toți moștenitorii.",
};

/** Data ultimei verificări a textelor și a surselor; se schimbă la fiecare revizie. */
export const inheritedReviewed = { iso: "2027-01-02", label: "ianuarie 2027" };

export const inheritedPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: title,
  url: absoluteUrl("/casa-mostenita"),
  inLanguage: "ro-RO",
  dateModified: inheritedReviewed.iso,
  publisher: { "@id": absoluteUrl("/#agent") },
};

type Item = { title: string; text: string };

/** Primele două se numără de la deces, al treilea de la succesiune. */
export const terms = [
  { value: "1 an", title: "Accepți sau renunți", text: "Termenul în care moștenitorii aleg dacă primesc moștenirea." },
  { value: "2 ani", title: "Închizi succesiunea", text: "Dacă se termină la timp, nu plătești impozitul de 1% pe moștenire." },
  { value: "3 ani", title: "Scade impozitul la vânzare", text: "Este de 3% în primii trei ani și de 1% după aceea." },
];

export const notaryItems: Item[] = [
  { title: "Notarul potrivit", text: "Succesiunea se face la un notar din zona în care persoana decedată a avut ultimul domiciliu." },
  { title: "Actele familiei", text: "Certificatul de deces, actele de identitate și de stare civilă ale moștenitorilor și testamentul, dacă există." },
  { title: "Actele casei", text: "Actul prin care a fost cumpărată sau primită casa, cadastrul, extrasul de carte funciară și certificatul fiscal." },
  { title: "Cartea funciară", text: "După certificatul de moștenitor, casa se înscrie pe numele vostru. Notarul vă spune dacă se face înainte de vânzare sau odată cu ea." },
];

export const family: Item[] = [
  { title: "Cum vorbim", text: "Un grup de WhatsApp cu toți moștenitorii. Fiecare vede aceleași informații, în același timp." },
  { title: "Prețul", text: "Cu ce sumă ieșim pe piață și sub ce prag nu coborâm fără acordul tuturor." },
  { title: "Cheltuielile", text: "Cine plătește întreținerea, actele și pregătirea casei până la vânzare." },
  { title: "Lucrurile", text: "Ce păstrează fiecare și până când ridică." },
  { title: "Semnarea", text: "Cine vine la notar și cine are nevoie de procură." },
];

export const sorting = [
  { title: "Păstrați", text: "Înainte să intre altcineva în casă.", items: ["Fotografii și scrisori", "Bijuterii și obiecte de familie", "Acte, decorații, diplome", "Ce a cerut fiecare dintre voi"] },
  { title: "Dați mai departe", text: "Cât timp se lucrează la acte.", items: ["Haine și încălțăminte", "Cărți și vase", "Electrocasnice care merg", "Mobilă pe care nu o ia nimeni"] },
  { title: "Lăsați în casă", text: "Hotărâm împreună, după ce o văd.", items: ["Mobila făcută pe comandă", "Corpurile de iluminat", "Sobe, uși și parchet vechi", "Ce ajută casa să arate locuită"] },
];

export const drawers: Item[] = [
  { title: "Actul casei", text: "Contract de vânzare, donație, certificat de moștenitor mai vechi sau titlu de proprietate." },
  { title: "Planuri și autorizații", text: "Schița casei, cadastrul, autorizația de construire sau actele pentru o extindere." },
  { title: "Facturi și contracte", text: "Curent, gaze, apă, asociație. Arată ce e de plătit și pe numele cui sunt contractele." },
  { title: "Un testament", text: "Dacă găsiți unul, chiar și scris de mână, duceți-l la notar așa cum este." },
];

export const handled: Item[] = [
  { title: "Evaluarea", text: "Văd casa și vă spun la ce preț s-ar putea vinde, cu argumente pe care le poate citi toată familia. O fac când actele sunt gata." },
  { title: "Lista de acte", text: "Țin evidența: ce avem, ce lipsește și ce trebuie reînnoit înainte de semnare." },
  { title: "Pregătirea", text: "Nu vă cer să renovați. Curățenie, ordine și lumină, cât să se vadă casa așa cum este." },
  { title: "Vizitele", text: "Sunt prezentă la toate, fără familie. Cumpărătorii întreabă mai liber, iar voi nu treceți prin asta." },
  { title: "Negocierea", text: "Fiecare ofertă ajunge la toți moștenitorii odată. Răspunsul îl dați împreună." },
];

export const inheritedFaqs = [
  {
    q: "Pot vinde casa înainte să fie gata succesiunea?",
    a: "Vânzarea se semnează după ce moștenitorii au certificatul de moștenitor. Notarul vă spune și când se face înscrierea în cartea funciară. Până atunci facem lista de acte, iar familia își alege lucrurile din casă. Evaluarea o fac când actele sunt gata, ca prețul să fie cel de la momentul vânzării.",
  },
  {
    q: "Ce se întâmplă dacă un moștenitor nu vrea să vândă?",
    a: "Casa întreagă se poate vinde doar cu acordul tuturor. Cine vrea să iasă din situația asta își poate vinde cota sau poate cere partajul, la notar dacă vă înțelegeți ori în instanță dacă nu. De multe ori ajută ca toată lumea să vadă aceeași evaluare înainte de discuție.",
  },
  {
    q: "Ce impozit se plătește la vânzarea unei case moștenite?",
    a: "Impozitul la vânzare este de 3% dacă ai casa de cel mult trei ani și de 1% dacă au trecut mai mult de trei ani. La o moștenire, cei trei ani se numără de la succesiune. Notarul confirmă data exactă, stabilește cota și reține impozitul la semnare.",
  },
  {
    q: "Ce se întâmplă dacă trec doi ani și succesiunea nu e făcută?",
    a: "Succesiunea se poate face și după doi ani, dar se plătește un impozit de 1% pentru imobilele moștenite. Este separat de impozitul de la vânzare. Dacă a trecut mai mult de un an și nu ai făcut niciun pas, întreabă notarul cum dovedești că ai acceptat moștenirea.",
  },
  {
    q: "Ce acte trebuie pentru vânzarea unei case moștenite?",
    a: "De obicei: certificatul de moștenitor, actul prin care a fost dobândită casa, documentația cadastrală, extrasul de carte funciară, certificatul fiscal, certificatul de performanță energetică și actele de identitate ale tuturor moștenitorilor. La apartamente se adaugă adeverința de la asociație. Notarul poate cere și altele.",
  },
  {
    q: "Cum ținem legătura dacă suntem mai mulți moștenitori?",
    a: "Permanent și cu toți odată, de exemplu într-un grup de WhatsApp. Acolo ajung noutățile despre acte, ce s-a discutat la vizite și fiecare ofertă. Nimeni nu află mai târziu sau de la altcineva.",
  },
  {
    q: "Trebuie să golim casa înainte de vizite?",
    a: "Nu neapărat. Luați întâi actele, banii, bijuteriile și lucrurile personale. Pentru mobilă hotărâm împreună, după ce văd casa: uneori ajută, alteori face camerele să pară mai mici.",
  },
  {
    q: "Trebuie să renovăm casa înainte de vânzare?",
    a: "Nu. Nu recomand renovarea unei case moștenite înainte de vânzare: costă, durează, iar noul proprietar va vrea să aleagă singur. Ajung curățenia, ordinea și lumina.",
  },
  {
    q: "Cât costă serviciul?",
    a: "Comisionul este de 3% din prețul de vânzare și se achită la finalizarea tranzacției. La semnarea contractului se plătește o taxă de listare de 1000 de lei, care se scade din comision la vânzare și nu se returnează dacă proprietatea nu se vinde. Notarul, impozitele și actele se plătesc separat.",
  },
];

const civil = "https://avocatcivil.net/ncc-actualizat-comentat/art-";
export const inheritedSources = [
  { label: "Codul civil, art. 1103: termenul de un an", href: `${civil}1103` },
  { label: "art. 641: acordul tuturor proprietarilor", href: `${civil}641` },
  { label: "art. 669: partajul", href: `${civil}669` },
  { label: "Normele Codului fiscal: impozitul pe succesiune", href: "https://lege5.ro/Gratuit/ha4tomrvge/venituri-din-transferul-proprietatilor-imobiliare-din-patrimoniul-personal-norma-metodologica?dp=ha3tgmzvgq3tg" },
  { label: "Verifi: cotele de 1% și 3% la vânzare", href: "https://verifi.ro/calculator-impozit-vanzare-imobil" },
];
