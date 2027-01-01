/** Parcursul profesional al lui Alice (sursa: neculaimobiliare.ro/alice-necula). */
export type CareerItem = { period: string; text: string };

export const specializations = [
  { code: "SRS®", title: "Reprezentarea vânzătorului", name: "Seller Representative Specialist", years: "2015, 2018, 2019" },
  { code: "RENE®", title: "Negociere imobiliară", name: "Real Estate Negotiation Expert", years: "2018" },
  { code: "ABR®", title: "Reprezentarea cumpărătorului", name: "Accredited Buyer’s Representative", years: "2015" },
  { code: "C-RETS", title: "Echipe imobiliare", name: "Certified Real Estate Team Specialist", years: "2019" },
];

export const career: { title: string; items: CareerItem[] }[] = [
  {
    title: "Experiență",
    items: [
      { period: "2016 – prezent", text: "Owner, Real Estate Society SRL (Necula Imobiliare)" },
      { period: "2019 – 2020", text: "Franciza REALPRO®, București" },
      { period: "2015 – 2017", text: "Agent imobiliar, Otho Estate" },
      { period: "2014 – 2015", text: "Marketing Manager, Palace Estate" },
    ],
  },
  {
    title: "Implicare în industrie",
    items: [
      {
        period: "2015 – 2024",
        text: "Realtor®, membru al Asociației Profesionale a Agenților Imobiliari din România (APAIR)",
      },
      { period: "2015 – 2024", text: "Membru al Serviciului de Listare Multiplă Flexmls" },
      { period: "2019 – 2020", text: "Membru în Comisia de Reclamații, APAIR" },
      { period: "2018 – 2019", text: "Prim-vicepreședinte, Consiliul Director APAIR" },
      { period: "2016 – 2018", text: "Vicepreședinte, Consiliul Director APAIR" },
    ],
  },
  {
    title: "Alte cursuri și acreditări",
    items: [
      { period: "2015 – 2024", text: "Pregătire anuală continuă APAIR, Codul Etic al REALTORILOR®" },
      { period: "2018", text: "reBootcamp APAIR" },
      { period: "2015", text: "Curs Top Agent®, „Reprezentarea de la A la Z”" },
      { period: "2015", text: "Acreditare ANC, agent imobiliar" },
    ],
  },
];

/** Din textul lui Alice de pe pagina „Despre”. */
export const personally: { text: string; note?: string }[] = [
  { text: "Vizitez locuința și verificăm actele" },
  { text: "Îți arăt pe ce mă bazez când recomand un preț" },
  { text: "Promovarea, discuțiile cu cei interesați și vizionările", note: "Chiar dacă locuiești în altă țară" },
  { text: "Negocierea în numele tău", note: "În limitele pe care le stabilim împreună" },
  { text: "Îți explic opțiunile și ce îți recomand", note: "Ai ultimul cuvânt" },
  { text: "Coordonez tranzacția până la predarea cheilor" },
];

export const aboutFaqs = [
  {
    q: "Lucrez direct cu tine?",
    a: "Da. Accept doar atâtea mandate de reprezentare exclusivă câte pot onora personal.",
  },
  {
    q: "Reprezinți și cumpărătorul?",
    a: "Astăzi reprezint exclusiv proprietarii care vând. Lucrez pentru tine și sunt plătită doar de tine.",
  },
  { q: "În ce zone lucrezi?", a: "În Sectorul 1 și în nordul Bucureștiului, cu case și apartamente." },
  {
    q: "Pot să vând dacă locuiesc în altă țară?",
    a: "Da. Mă ocup de promovare, de discuțiile cu cei interesați și de vizionări și coordonez tranzacția până la predarea cheilor.",
  },
  {
    q: "Cine decide prețul?",
    a: "Tu. Îți arăt pe ce mă bazez când îți recomand un preț, iar ultimul cuvânt este al tău.",
  },
];
