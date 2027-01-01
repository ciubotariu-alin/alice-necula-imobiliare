import type { Metadata } from "next";
import Link from "next/link";
import { listedProperties } from "@/data/properties";
import PropertyCard from "@/components/PropertyCard";

export const metadata: Metadata = {
  title: "Proprietăți active",
  alternates: { canonical: "/portofoliu/active" },
  description: "Proprietăți rezidențiale disponibile acum, reprezentate exclusiv, în zona de nord a Bucureștiului.",
};

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="pill" style={{ marginBottom: 16 }}>Proprietăți</div>
          <h1>Proprietăți active</h1>
          <p>Casele și apartamentele pe care le reprezint exclusiv în acest moment.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {listedProperties.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
          <div style={{ marginTop: 36, display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/portofoliu/vandute" className="btn btn-ghost">Vezi proprietățile vândute</Link>
            <Link href="/#evaluare" className="btn btn-primary">Evaluare gratuită</Link>
          </div>
        </div>
      </section>
    </>
  );
}
