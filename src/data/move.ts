import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/seo";
import { site } from "./site";

// Conținutul paginii /vand-si-cumpar: proprietari care vând ca să poată cumpăra altă locuință.
const title = "Vând și cumpăr casă în București: ce fac întâi";
const description =
  "Vinzi apartamentul ca să cumperi altul în București? Vezi ce faci întâi, cum legi avansurile și termenele și cu ce bani rămâi după vânzare.";

// Un openGraph propriu înlocuiește tot ce vine din layout, inclusiv imaginea, deci o repetăm aici.
const shareImage = "/opengraph-image";

export const moveMeta: Metadata = {
  title,
  description,
  alternates: { canonical: "/vand-si-cumpar" },
  openGraph: { title, description, url: "/vand-si-cumpar", siteName: site.name, type: "website", locale: "ro_RO", images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

/** Data ultimei verificări a textelor și a surselor; se schimbă la fiecare revizie. */
export const moveReviewed = { iso: "2027-01-02", label: "ianuarie 2027" };

export const movePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: title,
  url: absoluteUrl("/vand-si-cumpar"),
  inLanguage: "ro-RO",
  dateModified: moveReviewed.iso,
  publisher: { "@id": absoluteUrl("/#agent") },
};

/** Serviciul, pentru Google și motoarele AI. */
export const moveServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Vânzarea locuinței din București pentru proprietari care cumpără alta",
  serviceType: "Reprezentarea vânzătorului",
  description,
  url: absoluteUrl("/vand-si-cumpar"),
  provider: { "@id": absoluteUrl("/#agent") },
  areaServed: { "@type": "City", name: "București" },
  audience: { "@type": "Audience", audienceType: "Proprietari care vând o locuință ca să cumpere alta" },
};

/** Răspunsul scurt: trebuie să se înțeleagă și citat singur. */
export const moveAnswer = {
  q: "Cum vinzi un apartament ca să cumperi altul?",
  a: "Dacă ai nevoie de banii din vânzare, vinde întâi: afli ce buget ai și abia apoi te angajezi la casa nouă. Dacă ții casa veche și iei credit în lei pentru alta, avansul minim este de 25%, față de 15% la prima locuință. Alice Necula, agent imobiliar în nordul Bucureștiului, se ocupă exclusiv de vânzare și negociază avansul, data semnării și data predării, ca să ai timp să te muți.",
};

type Item = { title: string; text: string };

export const paths = [
  { title: "Vinzi întâi", text: "Știi exact ce bani ai și negociezi liniștit.", good: "Ai nevoie de bani din vânzare pentru casa nouă.", care: "Poate ai nevoie de o locuință pentru câteva luni." },
  { title: "Le legi între ele", text: "Două promisiuni, cu termene care se potrivesc.", good: "Ai găsit ce vrei și ai deja un cumpărător serios.", care: "Dacă o vânzare întârzie, întârzie și cealaltă." },
  { title: "Cumperi întâi", text: "Te muți o singură dată și vinzi casa goală.", good: "Ai avansul și poți duce o vreme ambele case.", care: "Graba de a vinde se vede în preț." },
];

export const questions: Item[] = [
  { title: "Mai ai credit?", text: "Banca îți spune în scris cât ai de rambursat și în ce condiții acceptă vânzarea." },
  { title: "Ai bani de avans?", text: "Dacă avansul vine din vânzare, casa nouă trebuie să aștepte prima promisiune." },
  { title: "Unde stai între timp?", text: "La rude, în chirie sau în casa vândută, dacă noul proprietar acceptă." },
  { title: "Cât de repede se vinde?", text: "Îți spun după ce văd casa și ce se mai vinde în zonă. De aici pornește calendarul." },
];

export const agreed: Item[] = [
  { title: "Avansul", text: "Cât primești la promisiune și dacă îți ajunge pentru casa nouă." },
  { title: "Semnarea", text: "O dată care îți lasă timp să găsești și să verifici ce cumperi." },
  { title: "Predarea", text: "Câte zile mai poți sta în casă după semnare și în ce condiții." },
  { title: "Întârzierile", text: "Ce se întâmplă dacă banca sau casa nouă cere câteva săptămâni în plus." },
  { title: "Lucrurile", text: "Ce rămâne în casa vândută și ce iei cu tine." },
];

export const money: Item[] = [
  { title: "Creditul vechi", text: "Ceri băncii suma exactă pentru ziua plății. De obicei se rambursează din prețul vânzării, apoi se șterge ipoteca." },
  { title: "Avansul la un credit nou", text: "Minimum 15% la prima locuință și 25% la a doua, pentru un credit în lei. Dacă vinzi întâi, poți fi din nou la prima locuință." },
  { title: "Impozitul", text: "3% dacă ai casa de cel mult trei ani, 1% dacă o ai de mai mult timp. Îl reține notarul la vânzare." },
  { title: "Costurile casei noi", text: "Notarul, înscrierea în cartea funciară, evaluarea cerută de bancă, mutarea și primele reparații." },
];

export const handled: Item[] = [
  { title: "Prețul", text: "Îți arăt pe ce mă bazez, ca bugetul pentru casa nouă să pornească de la o cifră reală." },
  { title: "Calendarul", text: "Îmi spui până când vrei să te muți. Anunțul, vizitele și termenele se așază în funcție de asta." },
  { title: "Cumpărătorii", text: "Îi întreb din timp cum plătesc și când au nevoie de casă. Afli înainte să accepți oferta." },
  { title: "Negocierea", text: "Nu compar doar prețurile. Contează și avansul, termenul și cât poți rămâne în casă." },
  { title: "Notarul", text: "Urmăresc actele pentru vânzare și țin legătura cu notarul, ca data stabilită să rămână bună." },
];

export const moveFaqs = [
  {
    q: "Te ocupi și de casa pe care o cumpăr?",
    a: "Nu. Mă ocup exclusiv de vânzare și nu am servicii pentru cumpărători. Țin însă cont de cumpărare când negociez prețul, avansul și data predării.",
  },
  {
    q: "Pot folosi avansul primit ca să plătesc avansul la casa nouă?",
    a: "Da, dacă promisiunea nu prevede altceva, dar există un risc. Dacă vânzarea nu se mai face, s-ar putea să trebuiască să dai banii înapoi. Dacă suma a fost dată ca arvună și te răzgândești tu, cumpărătorul poate cere dublul ei. Notarul îți explică fiecare clauză înainte să semnezi.",
  },
  {
    q: "Pot vinde apartamentul dacă mai am credit ipotecar?",
    a: "Da, cu acordul băncii. Ceri în scris suma de rambursat și condițiile ei, iar o parte din preț poate merge direct la bancă. După plată, ipoteca se șterge din cartea funciară.",
  },
  {
    q: "Ce avans îmi cere banca dacă nu am vândut încă?",
    a: "Minimum 25%, pentru că este a doua locuință. La prima locuință, avansul minim este de 15%. Procentele sunt pentru credite în lei. Dacă vânzarea e în curs, întreabă banca la care dintre ele te încadrează.",
  },
  {
    q: "Pot semna vânzarea și cumpărarea în aceeași zi?",
    a: "Uneori da, dacă actele și banii sunt pregătiți pentru amândouă. Când este implicat un credit, plata poate veni la câteva zile după semnare, așa că stabilim ordinea cu notarul și cu banca.",
  },
  {
    q: "Pot rămâne în casă după ce am vândut-o?",
    a: "Da, dacă noul proprietar este de acord. Data predării, cheltuielile din perioada aceea și ce se întâmplă la întârziere se scriu în contract.",
  },
  {
    q: "Ce se întâmplă dacă noul meu cumpărător se retrage?",
    a: "Depinde de ce scrie în promisiune. Dacă a dat o arvună și nu cumpără, fără un motiv justificat, o poți păstra. De aceea verific din timp cum plătește și îți recomand să nu te angajezi la casa nouă înainte să ai o promisiune semnată.",
  },
  {
    q: "Cât costă serviciul?",
    a: "Comisionul este de 3% din prețul de vânzare și se achită la finalizarea tranzacției. La comision nu se adaugă TVA. La semnarea contractului se plătește o taxă de listare de 1000 de lei, care se scade din comision la vânzare și nu se returnează dacă proprietatea nu se vinde.",
  },
];

const civil = "https://avocatcivil.net/ncc-actualizat-comentat/art-";
export const moveSources = [
  { label: "Codul civil, art. 1669: promisiunea de vânzare", href: `${civil}1669` },
  { label: "art. 1670: avansul", href: `${civil}1670` },
  { label: "art. 1544: arvuna", href: `${civil}1544` },
  { label: "Financiarul: ce scazi din prețul apartamentului", href: "https://financiarul.ro/utile/din-pretul-apartamentului-pe-care-il-vinzi-scazi-impozitul-ce-mai-ai-de-dat-la-banca-si-cheltuielile-pe-care-le-platesti-tu/" },
  { label: "HelpCredit: avansul minim", href: "https://www.helpcredit.ro/blog/avans-minim-credit-ipotecar.html" },
];
