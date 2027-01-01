import prices from "./prices.json";

export type Link = { label: string; href: string };
export type Photo = { image: string; alt: string; caption: string };

/** Ghidul unei zone. Secțiunile opționale lipsesc din pagină când nu avem surse pentru ele. */
export type Guide = {
  slug: string;
  name: string;
  /** Numele cu prepoziție: „în Domenii”, „în zona Victoriei”. */
  inName: string;
  description: string;
  tagline: string;
  /** Poza din antet, din photos.json. Fără ea rămâne fundalul obișnuit al site-ului. */
  hero?: string;
  /** Primele cifre de sub antet. Prețul se adaugă singur, din prices.json. */
  facts: { value: string; label: string; note: string }[];
  intro: string[];
  keyPoints: string[];
  housing?: { period: string; title: string; text: string }[];
  history?: { title: string; items: { year: string; text: string }[]; photo?: Photo };
  places?: { id: string; menu: string; title: string; text: string[]; photo?: Photo };
  transport: {
    lead: string;
    stations: { name: string; note: string }[];
    text?: string;
    from: string;
    distances: { name: string; v: number }[];
  };
  daily: { title: string; items: string[] }[];
  /** Zonele cu care comparăm prețul, după cheia din prices.json. */
  nearby: (keyof typeof prices)[];
  projects?: { title: string; status: string; text: string }[];
  checks: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  sources: Link[];
};
