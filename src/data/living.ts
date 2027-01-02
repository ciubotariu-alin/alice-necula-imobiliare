import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/seo";
import { site } from "./site";

// Conținutul paginii /locuiesc-in-casa: proprietari care locuiesc în casa pe care o vând sau nu au timp de vânzare.
const title = "Vinzi casa în care locuiești? Vizite fără deranj";
const description =
  "Poți vinde casa din București cât încă stai în ea. Vezi cum se programează vizitele, ce pregătești, ce preia agentul și când predai locuința.";

// Un openGraph propriu înlocuiește tot ce vine din layout, inclusiv imaginea, deci o repetăm aici.
const shareImage = "/opengraph-image";

export const livingMeta: Metadata = {
  title,
  description,
  alternates: { canonical: "/locuiesc-in-casa" },
  openGraph: { title, description, url: "/locuiesc-in-casa", siteName: site.name, type: "website", locale: "ro_RO", images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

/** Data ultimei verificări a textelor și a surselor; se schimbă la fiecare revizie. */
export const livingReviewed = { iso: "2027-01-02", label: "ianuarie 2027" };

export const livingPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: title,
  url: absoluteUrl("/locuiesc-in-casa"),
  inLanguage: "ro-RO",
  dateModified: livingReviewed.iso,
  publisher: { "@id": absoluteUrl("/#agent") },
};

/** Serviciul, pentru Google și motoarele AI. */
export const livingServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Vânzarea unei locuințe în care proprietarul încă locuiește",
  serviceType: "Reprezentarea vânzătorului",
  description,
  url: absoluteUrl("/locuiesc-in-casa"),
  provider: { "@id": absoluteUrl("/#agent") },
  areaServed: { "@type": "City", name: "București" },
  audience: { "@type": "Audience", audienceType: "Proprietari care locuiesc în casa pe care o vând" },
};

/** Răspunsul scurt: trebuie să se înțeleagă și citat singur. */
export const livingAnswer = {
  q: "Poți vinde casa cât încă locuiești în ea?",
  a: "Da. Vizitele se programează din timp, cu cumpărători calificați, și nu trebuie să fii acasă. Alice Necula, agent imobiliar în nordul Bucureștiului, este prezentă la toate și îți spune după fiecare cum a reacționat cumpărătorul. Data la care predai casa se stabilește înainte de semnare și se scrie în contract.",
};

type Item = { title: string; text: string };

/** Exemplu de săptămână, cu vizitele grupate în două intervale. */
export const week: { day: string; text: string; visit?: string }[] = [
  { day: "Luni", text: "Serviciu, școală, cină acasă" },
  { day: "Marți", text: "Voi sunteți la bunici", visit: "17 – 19" },
  { day: "Miercuri", text: "Serviciu, antrenament, teme" },
  { day: "Joi", text: "Voi sunteți la film", visit: "17 – 19" },
  { day: "Vineri", text: "Prieteni la masă" },
];

export const prepare: Item[] = [
  { title: "Pui deoparte", text: "Acte, bijuterii, bani și medicamente. Într-un loc încuiat sau la cineva de încredere." },
  { title: "Strângi", text: "Fotografii de familie, lucruri de pe blaturi, jucării. Cumpărătorul trebuie să vadă camera." },
  { title: "Lași așa", text: "Mobila, cărțile, plantele. O casă locuită arată cum se trăiește în ea. Nu îți cer să renovezi." },
  { title: "Îmi spui", text: "Ce nu vrei să apară în fotografii și ce cameră arătăm ultima, de exemplu cea în care doarme copilul." },
];

export const busy: Item[] = [
  { title: "Telefoanele vin la mine", text: "Cumpărătorii și agențiile vorbesc cu mine. Pe tine nu te sună nimeni în ședință." },
  { title: "Un singur loc pentru noutăți", text: "Alegi cum vorbim, de exemplu pe WhatsApp, și când e bine să te sun." },
  { title: "Întrebări cu răspuns scurt", text: "Îți spun despre ce e vorba, ce recomand și până când am nevoie de un răspuns." },
  { title: "Hotărârile rămân la tine", text: "Prețul, oferta acceptată și data predării. Restul duc eu." },
];

export const handover: Item[] = [
  { title: "Data", text: "O negociem odată cu prețul. Dacă nu e scrisă, cumpărătorul poate cere, de regulă, casa imediat ce a plătit." },
  { title: "Zilele de după semnare", text: "Dacă ai nevoie de timp ca să te muți, trecem în contract câte zile și în ce condiții." },
  { title: "Ce rămâne în casă", text: "Legea cere să predai locuința fără lucrurile tale. Ce lași cumpărătorului se scrie pe o listă." },
];

export const livingFaqs = [
  {
    q: "Trebuie să fiu acasă la vizite?",
    a: "Nu. Sunt prezentă la toate vizitele. Cumpărătorii se uită și întreabă mai liber când proprietarul nu e de față, iar tu afli după aceea ce au spus.",
  },
  {
    q: "Cum intri în casă dacă eu sunt plecat?",
    a: "Cum îți e mai ușor: îmi lași un rând de chei sau ne vedem la ușă înainte de vizită. Nimeni nu intră fără mine și fără să știi.",
  },
  {
    q: "Pot muta sau refuza o vizită?",
    a: "Da, când ai un motiv serios: cineva e bolnav sau a apărut o urgență. Îmi spui și vorbesc eu cu cumpărătorul. În rest, merită să îți potrivești programul cu al cumpărătorilor. Cine nu poate vedea casa ta merge la următoarea.",
  },
  {
    q: "Ce fac cu copiii și cu animalele în timpul vizitei?",
    a: "Copiii e mai bine să iasă cu tine. Animalele nu rămân în casă la vizite: le iei cu tine sau le lași la cineva apropiat. Vrem ca atenția cumpărătorului să rămână la casă.",
  },
  {
    q: "E mai bine să mă mut înainte să vând?",
    a: "Nu e obligatoriu. O casă locuită se poate vinde, iar mutarea înainte înseamnă adesea două rânduri de cheltuieli. Dacă vinzi ca să cumperi alta, calculăm întâi ce îți rămâne.",
  },
  {
    q: "Cât mai pot sta în casă după ce semnez?",
    a: "Cât stabiliți în contract. Fără un termen, Codul civil îi permite, de regulă, cumpărătorului să ceară predarea imediat ce a plătit prețul. De aceea vorbim despre mutare înainte să accepți oferta, iar notarul trece termenul în contract.",
  },
  {
    q: "Trebuie să renovez înainte de vânzare?",
    a: "Nu. Nu recomand renovarea înainte de vânzare. Curățenie, ordine și lumină sunt de ajuns ca să se vadă casa așa cum este.",
  },
  {
    q: "Cât costă serviciul?",
    a: "Comisionul este de 3% din prețul de vânzare și se achită la finalizarea tranzacției. La comision nu se adaugă TVA. La semnarea contractului se plătește o taxă de listare de 1000 de lei, care se scade din comision la vânzare și nu se returnează dacă proprietatea nu se vinde.",
  },
];

const civil = "https://avocatcivil.net/ncc-actualizat-comentat/art-";
export const livingSources = [
  { label: "Codul civil, art. 1687: predarea locuinței, liberă de bunurile vânzătorului", href: `${civil}1687` },
  { label: "art. 1693: când se predă", href: `${civil}1693` },
];
