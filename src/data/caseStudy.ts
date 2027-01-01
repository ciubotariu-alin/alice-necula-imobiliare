/**
 * Studiul de caz „O casă din Primăverii”.
 *
 * Cât timp lipsește cel puțin o valoare din `storyFacts`, pagina arată „de completat”,
 * are un anunț de ciornă și nu este indexată de Google. Completează doar cu date reale.
 */
export const storyFacts: { label: string; value: string }[] = [
  { label: "Casa", value: "" }, // ex: tip, suprafață, an
  { label: "Timp până la vânzare", value: "" },
  { label: "Vizionări", value: "" },
  { label: "Preț obținut față de cel cerut", value: "" },
];

/** Cuvintele proprietarilor, cu acordul lor. Gol = citatul nu apare. */
export const storyQuote = { text: "", author: "" };

export const storyIsDraft = storyFacts.some((f) => !f.value);

export type Chapter = { title: string; text: string[]; alice: string };

export const chapters: Chapter[] = [
  {
    title: "Întâi, o conversație",
    text: [
      "Mă așteptam la un aparat foto și la o ruletă. A venit o întrebare.",
      "Alice s-a așezat la masă cu oamenii mei și a vorbit mai întâi despre ei: unde vor să ajungă, până când și ce ar însemna, pentru ei, o vânzare bună. Abia apoi s-a uitat la mine.",
    ],
    alice: "A stabilit cu proprietarii obiectivul, termenul și condițiile care pot influența vânzarea.",
  },
  {
    title: "Cât valorează o amintire",
    text: [
      "Pentru ai mei, scara avea prețul primilor pași, iar bucătăria, pe cel al tuturor duminicilor. Piața nu știe să citească așa ceva.",
      "Alice nu le-a contrazis amintirile. Le-a pus alături date: cu cine concurez, ce s-a vândut în jur și cine ar putea locui aici. Decizia a rămas a lor.",
    ],
    alice: "A construit strategia de preț pe competiția directă și pe tranzacții relevante.",
  },
  {
    title: "Mă pregătesc de musafiri",
    text: [
      "Au urmat actele, micile reparații și o curățenie cum nu mai văzusem de mult. Unele lucruri au plecat, iar lumina a avut, în sfârșit, loc să intre.",
      "Nu m-au transformat în altceva. M-au ajutat să mă văd bine.",
    ],
    alice: "A coordonat pregătirea actelor și a casei, înainte de prima fotografie.",
  },
  {
    title: "Ușa nu se deschide oricui",
    text: [
      "În Primăverii, discreția face parte din adresă. Cine mi-a trecut pragul știa deja ce caută.",
      "Telefoanele, programările și întrebările s-au oprit la Alice. La ai mei ajungea doar ce conta: cine a venit, ce a spus și ce urmează.",
    ],
    alice: "A promovat casa, a însoțit vizionările și i-a ținut pe proprietari la curent.",
  },
  {
    title: "Vocea calmă de la masă",
    text: [
      "O ofertă nu e doar un număr. Are termene, condiții și, uneori, riscuri scrise mic.",
      "Alice le-a luat pe rând. La masă era cineva care apăra un singur interes: al oamenilor mei.",
    ],
    alice: "A analizat prețul, condițiile și riscurile și a negociat doar pentru vânzători.",
  },
  {
    title: "Cheia",
    text: [
      "În ultima zi, casa a fost goală și plină în același timp. S-a mai auzit o dată ușa, apoi cheia a trecut dintr-o mână în alta.",
      "Nu a fost un sfârșit. Doar s-au aprins din nou luminile, pentru altcineva.",
    ],
    alice: "A coordonat actele și predarea, până la ultimul detaliu.",
  },
];
