import type { Metadata } from "next";
import Link from "next/link";
import { soldProperties } from "@/data/properties";
import PropertyCard from "@/components/PropertyCard";

export const metadata: Metadata = {
  title: "Proprietăți vândute",
  alternates: { canonical: "/portofoliu/vandute" },
  description: "Tranzacții finalizate de Alice Necula în zona de nord a Bucureștiului.",
};

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="pill" style={{ marginBottom: 16 }}>Proprietăți</div>
          <h1>Proprietăți vândute</h1>
          <p>Tranzacții finalizate, în interesul vânzătorilor pe care i-am reprezentat.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {soldProperties.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
          <div style={{ marginTop: 36, display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/portofoliu/active" className="btn btn-ghost">Vezi proprietățile active</Link>
            <Link href="/#evaluare" className="btn btn-primary">Evaluare gratuită</Link>
          </div>
        </div>
      </section>
    </>
  );
}
