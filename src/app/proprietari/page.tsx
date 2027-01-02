import type { Metadata } from "next";
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";
import ContactForm from "@/components/ContactForm";
import Stats from "@/components/Stats";
import { getReviews } from "@/lib/googleReviews";
import { exclusiveReasons } from "@/data/services";

export const metadata: Metadata = {
  title: "Vinde casa",
  alternates: { canonical: "/proprietari" },
  description:
    "Pentru proprietarii care vor să vândă: reprezentare exclusivă, evaluare corectă și un proces predictibil, condus în interesul tău.",
};

const steps = [
  { n: "01", t: "Discuție inițială", d: "Definim împreună obiectivul, contextul și rezultatul dorit." },
  { n: "02", t: "Evaluare & strategie", d: "Poziționăm prețul pe date reale de piață." },
  { n: "03", t: "Pregătire & marketing", d: "Casa devine „produs” și ajunge la cumpărătorii calificați." },
  { n: "04", t: "Negociere & tranzacție", d: "Îți apăr interesele până la închiderea organizată a vânzării." },
];

export default async function ProprietariPage() {
  const { rating, total } = await getReviews();
  return (
    <>
      <section className="page-hero with-stats">
        <div className="container">
          <h1>
            Vinde casa în <em>București Nord, <span className="nowrap">Sector 1</span></em>
          </h1>
          <p>Vinzi cu un specialist doar de partea ta.</p>
          <p className="hero-note">
            Vânzarea locuinței este una dintre cele mai mari decizii din viața ta.{" "}
            <span>Merită reprezentare personală, fără conflict de interese.</span>
          </p>
        </div>
      </section>

      <div className="container">
        <Stats rating={rating} total={total} />
      </div>

      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="De ce exclusiv" title="Patru motive să lucrezi cu mine" center />
          <div className="grid grid-2">
            {exclusiveReasons.map((r, i) => (
              <div className="num-item panel" key={r.title} style={{ alignItems: "center" }}>
                <span className="num-badge">{i + 1}</span>
                <div>
                  <h4 style={{ margin: "0 0 4px" }}>{r.title}</h4>
                  <p style={{ margin: 0, color: "var(--muted)" }}>{r.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionTitle eyebrow="Cum lucrăm" title="Procesul, pas cu pas" center />
          <div className="grid grid-4">
            {steps.map((s) => (
              <div className="panel" key={s.n}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", color: "var(--accent)" }}>
                  {s.n}
                </div>
                <h4 style={{ margin: "6px 0" }}>{s.t}</h4>
                <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.92rem" }}>{s.d}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 28, textAlign: "center" }}>
            <Link href="/experienta-de-vanzare" className="btn btn-primary">
              Vezi experiența clientului
            </Link>
            <p style={{ margin: "24px 0 0", fontSize: "1.15rem" }}>
              Locuiești în altă țară? Vezi{" "}
              <Link href="/la-distanta" style={{ color: "var(--accent-dark)", textDecoration: "underline", textUnderlineOffset: 3 }}>
                cum vinzi o locuință din București din străinătate
              </Link>
              . Ai moștenit o casă? Vezi{" "}
              <Link href="/casa-mostenita" style={{ color: "var(--accent-dark)", textDecoration: "underline", textUnderlineOffset: 3 }}>
                cum se vinde o casă moștenită
              </Link>
              . Vinzi ca să cumperi alta? Vezi{" "}
              <Link href="/vand-si-cumpar" style={{ color: "var(--accent-dark)", textDecoration: "underline", textUnderlineOffset: 3 }}>
                ce faci întâi
              </Link>
              . Ai încercat deja? Vezi{" "}
              <Link href="/am-incercat-deja" style={{ color: "var(--accent-dark)", textDecoration: "underline", textUnderlineOffset: 3 }}>
                cum reluăm vânzarea
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split split-wide">
            <div>
              <SectionTitle eyebrow="Fără obligații" title="Solicită o evaluare" />
              <p className="lead">Vânzarea începe cu o conversație.</p>
              <p>Spune-mi câteva detalii despre proprietate și îți răspund cu primii pași.</p>
            </div>
            <div className="panel">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
