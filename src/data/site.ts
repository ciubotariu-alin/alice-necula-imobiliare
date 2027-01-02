export const site = {
  name: "Alice Necula",
  role: "Agent imobiliar",
  tagline: "Zona de nord a Bucureștiului",
  // URL-ul de producție. Folosit pentru metadataBase, canonical, sitemap, JSON-LD.
  url: "https://www.alicenecula.ro",
  email: "contact@alicenecula.ro",
  phone: "0755.133.936",
  phoneHref: "tel:+40755133936",
  // Doar rezervă: valorile afișate vin live din Google (getReviews). Actualizate la 1 ianuarie 2027.
  googleRating: 4.7,
  googleReviews: 44,
  yearsExperience: 12,
  sinceYear: 2014,
  // Adresa biroului — folosită în schema LocalBusiness (SEO local + GEO).
  // TODO: completează cu adresa reală (stradă, oraș, cod poștal, coordonate).
  address: {
    street: "",
    city: "București",
    region: "București",
    postalCode: "",
    country: "RO",
    // Coordonate geografice (opțional, dar întăresc SEO local). Lasă 0 dacă nu le știi.
    lat: 0,
    lng: 0,
  },
  // Zonele deservite — folosite în schema RealEstateAgent (areaServed) și pentru GEO.
  areaServed: [
    "Băneasa",
    "Domenii",
    "Bucureștii Noi",
    "Aviației",
    "Herăstrău",
    "Pipera",
    "Sectorul 1, București",
  ],
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/aliceneculabroker", icon: "facebook" },
    { label: "Instagram", href: "https://www.instagram.com/alicenecula/", icon: "instagram" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/necula-imobiliare/", icon: "linkedin" },
    { label: "YouTube", href: "https://youtube.com", icon: "youtube" },
    { label: "TikTok", href: "https://www.tiktok.com/@alicenecula", icon: "tiktok" },
  ],
} as const;

export type NavLink = { label: string; href: string };
export type NavItem = NavLink & {
  children?: (NavLink & { children?: NavLink[] })[];
};

export const nav: NavItem[] = [
  { label: "Acasă", href: "/" },
  {
    label: "Vinzi",
    href: "/proprietari",
    children: [
      { label: "Vinde casa", href: "/proprietari" },
      { label: "Servicii", href: "/servicii" },
      { label: "Evaluare gratuită", href: "/#evaluare" },
      { label: "Experiența clientului", href: "/experienta-de-vanzare" },
      {
        label: "Situația ta",
        href: "/situatii",
        children: [
          { label: "Toate situațiile", href: "/situatii" },
          { label: "Vânzare din străinătate", href: "/la-distanta" },
          { label: "Casă moștenită", href: "/casa-mostenita" },
          { label: "Casă cu teren", href: "/casa-cu-teren" },
          { label: "Vând și cumpăr", href: "/vand-si-cumpar" },
          { label: "Am încercat deja", href: "/am-incercat-deja" },
          { label: "Încă locuiesc în casă", href: "/locuiesc-in-casa" },
          { label: "Vânzare discretă", href: "/discretie" },
        ],
      },
    ],
  },
  {
    label: "Proprietăți",
    href: "/portofoliu",
    children: [
      { label: "Vândute", href: "/portofoliu/vandute" },
      { label: "Active", href: "/portofoliu/active" },
    ],
  },
  {
    label: "Despre",
    href: "/despre",
    children: [
      { label: "Despre Alice", href: "/despre" },
      {
        label: "Poveștile clienților",
        href: "/povestile-clientilor",
        children: [
          { label: "Toate poveștile", href: "/povestile-clientilor" },
          { label: "Studiu de caz: o casă din Primăverii", href: "/povestile-clientilor/studiu-de-caz-primaverii" },
        ],
      },
      { label: "Recenzii", href: "/recenzii" },
      { label: "FAQ", href: "/intrebari-frecvente" },
      { label: "Blog", href: "/blog" },
    ],
  },
];

// Lista din footer: paginile principale, plus cele care nu apar în meniul de sus.
export const footerNav: NavLink[] = [
  { label: "Acasă", href: "/" },
  { label: "Vinde casa", href: "/proprietari" },
  { label: "Evaluare gratuită", href: "/#evaluare" },
  { label: "Experiența clientului", href: "/experienta-de-vanzare" },
  { label: "Situația ta", href: "/situatii" },
  { label: "Servicii", href: "/servicii" },
  { label: "Proprietăți", href: "/portofoliu" },
  { label: "Despre Alice", href: "/despre" },
  { label: "Poveștile clienților", href: "/povestile-clientilor" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
