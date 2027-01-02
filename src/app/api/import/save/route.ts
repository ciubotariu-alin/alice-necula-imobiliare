import { NextResponse, type NextRequest } from "next/server";
import sharp from "sharp";
import { commitFiles, readFiles, requireEditor } from "@/lib/contentRepo";
import { ImportError, readListing, readPhoto, slugify, zones } from "@/lib/importListing";

type Item = { id?: string; image?: string; title: string; location: string; price?: string; surface?: number };

const FILES = { active: "content/properties.json", sold: "content/sold.json" };
const LIST_NAMES = { active: "Proprietăți active", sold: "Proprietăți vândute" };

const text = (value: unknown, max = 160) => String(value ?? "").trim().slice(0, max);
const count = (value: unknown) => Math.min(1_000_000, Math.max(0, Math.round(Number(value) || 0)));

// Pasul 2 din „Importă din link”: salvează proprietatea și poza, într-un singur commit.
export async function POST(req: NextRequest) {
  try {
    const token = await requireEditor(req);
    const body = await req.json().catch(() => ({}));
    const kind = body?.kind === "sold" ? "sold" : body?.kind === "active" ? "active" : null;
    const common = {
      title: text(body?.title),
      location: text(body?.location),
      neighborhood: zones.find((z) => z.slug === body?.neighborhood)?.slug ?? "",
      price: text(body?.price, 40),
      rooms: count(body?.rooms),
      baths: count(body?.baths),
      surface: count(body?.surface),
      exclusive: Boolean(body?.exclusive),
    };
    if (!kind) throw new ImportError("Alege dacă proprietatea este activă sau vândută.");
    if (!common.title || !common.location) throw new ImportError("Titlul și locația sunt obligatorii.");
    if (kind === "active" && !common.price) throw new ImportError("O proprietate activă are nevoie de preț.");

    const listing = await readListing(body?.url);
    const repo = await readFiles(token, FILES);
    const lists = {
      active: JSON.parse(repo.text("active")) as { items: Item[] },
      sold: JSON.parse(repo.text("sold")) as { items: Item[] },
    };

    for (const name of ["active", "sold"] as const) {
      const existing = lists[name].items.find(
        (p) =>
          p.id === `oferta-${listing.id}` ||
          p.image?.startsWith(`/images/oferta-${listing.id}-`) ||
          (p.price && p.price === common.price && p.surface === common.surface && p.location === common.location),
      );
      if (existing) {
        throw new ImportError(`Pare deja adăugată: „${existing.title}”, la ${LIST_NAMES[name]}. O poți modifica de acolo.`, 409);
      }
    }

    const files: { path: string; data: Buffer }[] = [];
    let image = "";
    if (body?.photo) {
      const photo = text(body.photo, 400);
      const original = await readPhoto(photo, listing);
      const name = `oferta-${listing.id}-${slugify(photo.match(/([^/_]+)\.\w+$/)?.[1] ?? "poza")}.jpg`;
      const data = await sharp(original)
        .rotate()
        .resize({ width: 1200, withoutEnlargement: true })
        .jpeg({ quality: 82, mozjpeg: true })
        .toBuffer();
      files.push({ path: `public/images/${name}`, data });
      image = `/images/${name}`;
    }

    const item =
      kind === "sold"
        ? { ...common, image }
        : {
            ...common,
            image,
            id: `oferta-${listing.id}`,
            status: "de-vanzare",
            zeroCommission: Boolean(body?.zeroCommission),
          };
    const list = { ...lists[kind], items: [item, ...lists[kind].items] };
    files.push({ path: FILES[kind], data: Buffer.from(`${JSON.stringify(list, null, 2)}\n`) });

    await commitFiles(token, repo.head, `Import „${common.title}” (${LIST_NAMES[kind]})`, files);
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof ImportError) return NextResponse.json({ error: error.message }, { status: error.status });
    console.error("Import: salvare eșuată", error);
    return NextResponse.json({ error: "Ceva n-a mers. Nu s-a salvat nimic." }, { status: 500 });
  }
}
