import { NextResponse, type NextRequest } from "next/server";
import { requireEditor } from "@/lib/contentRepo";
import { ImportError, readListing, slugify, zones } from "@/lib/importListing";

// Pasul 1 din „Importă din link”: citește anunțul, fără să salveze nimic.
export async function POST(req: NextRequest) {
  try {
    await requireEditor(req);
    const body = await req.json().catch(() => ({}));
    const listing = await readListing(body?.url);
    // „Piața Victoriei” ține de zona Victoriei.
    const zone = slugify(listing.location.split(",").pop() ?? "").replace(/^(piata|p-ta)-/, "");
    return NextResponse.json({ ...listing, zones, neighborhood: zones.some((z) => z.slug === zone) ? zone : "" });
  } catch (error) {
    if (error instanceof ImportError) return NextResponse.json({ error: error.message }, { status: error.status });
    console.error("Import: citire eșuată", error);
    return NextResponse.json({ error: "Ceva n-a mers. Încearcă din nou." }, { status: 500 });
  }
}
