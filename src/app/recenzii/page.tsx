import type { Metadata } from "next";
import Link from "next/link";
import Reviews from "@/components/Reviews";

export const metadata: Metadata = {
  title: "Recenzii",
  alternates: { canonical: "/recenzii" },
  description: "Ce spun clienții despre colaborarea cu Alice Necula, agent imobiliar în zona de nord a Bucureștiului.",
};

export default function RecenziiPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="pill" style={{ marginBottom: 16 }}>Despre</div>
          <h1>Recenzii</h1>
          <p>Ce spun oamenii cu care am lucrat.</p>
        </div>
      </section>

      <section className="section">
        <div className="container reviews-page">
          <Reviews limit={12} />
          <div style={{ marginTop: 40, textAlign: "center" }}>
            <Link href="/povestile-clientilor" className="btn btn-primary">Poveștile clienților</Link>
          </div>
        </div>
      </section>
    </>
  );
}
