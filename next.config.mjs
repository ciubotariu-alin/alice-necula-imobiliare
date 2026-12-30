import { readFileSync } from "node:fs";
import path from "node:path";
import { heroTone } from "./scripts/hero-tone.mjs";

// Culoarea textului de pe prima pagină depinde de poza aleasă în /admin.
// O calculăm la build: fiecare salvare din CMS pornește oricum un build nou.
async function getHeroTone() {
  try {
    const { hero } = JSON.parse(readFileSync("content/media.json", "utf8"));
    return await heroTone(path.join("public", decodeURI(hero)));
  } catch (error) {
    console.warn("Nu am putut analiza poza principală; folosesc text alb.", error);
    return { top: "dark", wide: "dark", narrow: "dark" };
  }
}

/** @returns {Promise<import('next').NextConfig>} */
export default async function config() {
  const tone = await getHeroTone();
  return {
    reactStrictMode: true,
    env: { HERO_TONE_TOP: tone.top, HERO_TONE_WIDE: tone.wide, HERO_TONE_NARROW: tone.narrow },
    async rewrites() {
      return [
        // Panoul de administrare (fișier static din public/admin/)
        { source: "/admin", destination: "/admin/index.html" },
      ];
    },
  };
}
