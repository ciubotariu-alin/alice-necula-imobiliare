import data from "../../content/neighborhoods.json";
import guidePhotos from "./guides/photos.json";

export type Neighborhood = {
  slug: string;
  name: string;
  description: string;
  intro: string;
  image?: string;
};

// Cartierele sunt editabile din panoul /admin (content/neighborhoods.json).
export const neighborhoods: Neighborhood[] = data.items as unknown as Neighborhood[];

// Cartierele care au ghid propriu, în src/app/cartiere/. Celelalte duc la lista din Proprietăți.
export const guides = [
  "bucurestii-noi", "aviatiei", "baneasa", "damaroaia", "domenii", "floreasca", "grivita", "pajura", "sisesti", "1-mai",
  "straulesti", "vatra-noua", "victoriei",
];
export const hoodHref = (slug: string) => (guides.includes(slug) ? `/cartiere/${slug}` : `/portofoliu#${slug}`);

// Pozele cu licență liberă cer numele autorului lângă ele. Cheia e calea pozei: dacă o schimbi în /admin, mențiunea dispare.
export const photoCredit: Record<string, { by: string; license: string; href: string }> = {
  ...guidePhotos,
  "/images/cartiere/bucurestii-noi-blocuri-1960.webp": {
    by: "Neoclassicism Enthusiast",
    license: "CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:View_with_apartment_buildings_from_the_1960s_on_Bulevardul_Bucure%C8%99tii_Noi_in_Bucharest,_Romania.jpg",
  },
};
