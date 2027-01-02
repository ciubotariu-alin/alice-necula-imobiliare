import neighborhoods from "../../content/neighborhoods.json";

// Citește un anunț de pe neculaimobiliare.ro, pentru pagina „Importă din link” din /admin.

const HOST = "neculaimobiliare.ro";
const MAX_PHOTO_BYTES = 15_000_000;

export type Listing = {
  id: string;
  url: string;
  title: string;
  originalTitle: string;
  location: string;
  price: string;
  rooms: number;
  baths: number;
  surface: number;
  exclusive: boolean;
  zeroCommission: boolean;
  /** Eticheta din anunț: „vandut”, „retras”, „inchiriat” sau gol, dacă e activ. */
  status: string;
  photos: string[];
};

/** Eroare cu mesaj potrivit pentru a fi arătat în panou. */
export class ImportError extends Error {
  constructor(message: string, readonly status = 400) {
    super(message);
  }
}

export const slugify = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Zonele din /admin, pentru lista din „Importă din link”. */
export const zones = neighborhoods.items.map(({ slug, name }) => ({ slug, name }));

// Site-ul vechi scrie fără diacritice. Cartierele din /admin au deja numele corecte.
const properNames = new Map(
  [
    ...neighborhoods.items.map((n) => n.name),
    "București", "Aviației", "Herăstrău", "Primăverii", "Ștefan cel Mare", "Romană", "Universității",
    "Piața Victoriei", "Piața Romană", "Piața Unirii", "Piața Universității", "Piața Muncii", "Piața Sudului",
    "Văcărești", "Dorobanți", "Crângași", "Cișmigiu", "Grădina Icoanei", "Armenească", "Moșilor", "Drumul Sării",
    "Sălaj", "Grozăvești", "Giulești", "Grivița", "Apărătorii Patriei", "Brâncoveanu", "Brâncuși",
    "Henri Coandă", "Mogoșoaia", "Ștefăneștii de Jos", "Afumați", "Dobroești", "Măgurele", "Popești-Leordeni", "Balotești",
  ].map((name) => [slugify(name), name]),
);
const properName = (text: string) => properNames.get(slugify(text).replace(/^p-ta-/, "piata-")) ?? text;

/** Acceptă doar pagini de anunț de pe site-ul vechi; întoarce adresa refăcută și numărul anunțului. */
export function parseListingUrl(input: unknown) {
  let url: URL;
  try {
    url = new URL(String(input).trim());
  } catch {
    throw new ImportError("Linkul nu este valid. Copiază-l întreg din bara de adrese.");
  }
  const path = url.pathname.match(/^\/([a-z0-9-]+-(\d+))\/?$/i);
  if (url.hostname.replace(/^www\./, "") !== HOST || !path) {
    throw new ImportError(`Merg doar linkurile de anunț de pe ${HOST}.`);
  }
  return { url: `https://${HOST}/${path[1]}`, slug: path[1], id: path[2] };
}

const entities: Record<string, string> = { amp: "&", quot: '"', lt: "<", gt: ">", nbsp: " ", ndash: "–", mdash: "—" };
const clean = (html = "") =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&#(x?)([\da-f]+);/gi, (_, hex, code) => String.fromCodePoint(parseInt(code, hex ? 16 : 10)))
    .replace(/&([a-z]+);/gi, (all, name) => entities[name.toLowerCase()] ?? all)
    .replace(/\s+/g, " ")
    .trim();

function describeType(slug: string) {
  const [type] = slug.split(/-de-(?:vanzare|inchiriat)-/);
  const rooms = Number(type.match(/-(\d+)-camer/)?.[1] ?? 0);
  const kind = type.replace(/-\d+-camer.*/, "");
  const name = { apartament: "apartament", "casa-vila": "casă", teren: "teren" }[kind] ?? kind.replace(/-/g, " ");
  if (kind === "apartament" && rooms === 1) return "garsonieră";
  return rooms ? `${name} ${rooms} ${rooms === 1 ? "cameră" : "camere"}` : name;
}

export function parseListing(html: string, { url, slug, id }: ReturnType<typeof parseListingUrl>): Listing {
  const pick = (pattern: RegExp) => clean(html.match(pattern)?.[1]);
  const originalTitle = pick(/property-show-title">([\s\S]*?)<\/h1>/);
  if (!originalTitle) throw new ImportError("Nu am găsit un anunț la acest link.", 404);

  const details = new Map(
    [...html.matchAll(/<li>([^<]*):<span>([\s\S]*?)<\/span><\/li>/g)].map((m) => [clean(m[1]), clean(m[2])]),
  );
  const number = (label: string) => Math.round(parseFloat(details.get(label) ?? "") || 0);
  const labels = [...html.matchAll(/class="label label-[^"]*">([\s\S]*?)<\/span>/g)].map((m) => clean(m[1]).toLowerCase());

  const [city = "", zone = ""] = pick(/property-show-zone">([\s\S]*?)<\/h3>/).split(",").map((s) => properName(s.trim()));
  // În afara Bucureștiului „zona” e ceva de felul „Central”, deci localitatea spune mai mult.
  const place = city === "București" && zone ? zone : city;

  const photoPattern = new RegExp(`https://${HOST}/oferte/${id}/big__[\\w-]+\\.(?:jpe?g|png|webp)`, "gi");

  return {
    id,
    url,
    title: [place, describeType(slug)].filter(Boolean).join(" – "),
    originalTitle,
    location: [city, zone].filter(Boolean).join(", "),
    price: pick(/property-show-price">([\s\S]*?)<\/span>/).replace(/\s*€/, " €"),
    rooms: number("Nr. camere"),
    baths: number("Nr. bai"),
    surface: number("S. utila") || number("S. teren"),
    exclusive: labels.includes("exclusivitate"),
    zeroCommission: labels.includes("0% comision"),
    status: labels.find((l) => ["vandut", "retras", "inchiriat"].includes(l)) ?? "",
    photos: [...new Set(html.match(photoPattern) ?? [])],
  };
}

async function get(url: string) {
  let res: Response;
  try {
    res = await fetch(url, { redirect: "manual", cache: "no-store", signal: AbortSignal.timeout(15_000) });
  } catch {
    throw new ImportError(`${HOST} nu răspunde acum. Încearcă din nou peste câteva minute.`, 502);
  }
  if (res.status === 404) throw new ImportError("Anunțul nu mai există la acest link.", 404);
  if (!res.ok) throw new ImportError(`${HOST} a răspuns cu o eroare (${res.status}).`, 502);
  return res;
}

export async function readListing(input: unknown) {
  const target = parseListingUrl(input);
  return parseListing(await (await get(target.url)).text(), target);
}

/** Descarcă o poză, dar numai dacă face parte din anunțul dat. */
export async function readPhoto(photo: string, listing: Listing) {
  if (!listing.photos.includes(photo)) throw new ImportError("Poza aleasă nu face parte din anunț.");
  const data = Buffer.from(await (await get(photo)).arrayBuffer());
  if (data.length > MAX_PHOTO_BYTES) throw new ImportError("Poza este prea mare.");
  return data;
}
