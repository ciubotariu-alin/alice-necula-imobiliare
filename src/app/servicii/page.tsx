import type { Metadata } from "next";
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";
import Stats from "@/components/Stats";
import { getReviews } from "@/lib/googleReviews";
import { whyClients, exclusiveReasons, whyHireMe, financialOffer } from "@/data/services";

export const metadata: Metadata = {
  title: "Servicii",
  alternates: { canonical: "/servicii" },
  description:
    "Servicii pentru proprietari: reprezentare exclusivă, evaluare corectă, strategie de preț și gestionarea integrală a vânzării locuinței.",
};

export default async function ServiciiPage() {
  const { rating, total } = await getReviews();
  return (
    <>
      <section className="page-hero with-stats">
        <div className="container">
          <h1>
            Servicii în <em>București Nord, <span className="nowrap">Sector 1</span></em>
          </h1>
          <p>
            Atunci când îți scoți casa la vânzare, <span className="nowrap">n-ar</span>{" "}
            trebui <span className="nowrap">să-ți</span> dai și viața peste cap.
          </p>
        </div>
      </section>

      <div className="container">
        <Stats rating={rating} total={total} />
      </div>

      <section className="section">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: "start", gap: 48 }}>
            <div>
              <SectionTitle eyebrow="De ce" title="De ce ajung clienții la mine" />
              <ul className="check-list">
                {whyClients(rating).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="panel accent">
              <SectionTitle
                eyebrow="Exclusivitate"
                title="De ce un agent imobiliar exclusiv"
              />
              <p>
                Un singur interes în tranzacție — al tău. Vânzarea locuinței este una dintre
                cele mai mari decizii din viața ta. Merită un specialist doar de partea ta,
                care nu pendulează între interese.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="num-list">
            {exclusiveReasons.map((r, i) => (
              <div className="num-item" key={r.title}>
                <span className="num-badge">{i + 1}</span>
                <div>
                  <h4>{r.title}</h4>
                  <p>{r.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: "start", gap: 48 }}>
            <div>
              <SectionTitle eyebrow="Angajament" title="Pentru ce mă angajezi" />
              <ul className="check-list">
                {whyHireMe.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="panel">
              <SectionTitle eyebrow="Transparent" title="Oferta financiară" />
              <ul className="check-list">
                {financialOffer.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="cta-band">
            <h2 className="section-title">Pregătit să discutăm despre vânzarea ta?</h2>
            <p style={{ maxWidth: 620, margin: "0 auto 24px", color: "#d6d6d6" }}>
              Vânzarea începe cu o conversație. Programează o sesiune consultativă fără
              obligații.
            </p>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/contact" className="btn btn-primary">
                Contactează-mă
              </Link>
              <Link href="/experienta-de-vanzare" className="btn btn-outline">
                Experiența clientului
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
