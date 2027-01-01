import { NextResponse, type NextRequest } from "next/server";
import { requireEditor } from "@/lib/contentRepo";
import { ImportError, readListing } from "@/lib/importListing";

// Pasul 1 din „Importă din link”: citește anunțul, fără să salveze nimic.
export async function POST(req: NextRequest) {
  try {
    await requireEditor(req);
    const body = await req.json().catch(() => ({}));
    return NextResponse.json(await readListing(body?.url));
  } catch (error) {
    if (error instanceof ImportError) return NextResponse.json({ error: error.message }, { status: error.status });
    console.error("Import: citire eșuată", error);
    return NextResponse.json({ error: "Ceva n-a mers. Încearcă din nou." }, { status: 500 });
  }
}
