import type { Metadata } from "next";
import Link from "next/link";
import { experienceIntro, experienceSteps } from "@/data/experience";
import { whyHireMe, financialOffer } from "@/data/services";
import Videos, { videos } from "@/components/Videos";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "Experiența clientului",
  alternates: { canonical: "/experienta-de-vanzare" },
  description:
    "Parcursul complet al unei vânzări de succes: consultanță, strategie de preț, pregătirea casei, marketing, negociere și asistență post-tranzacție.",
};

export default function ExperiencePage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Experiența <em>clientului</em></h1>
          <p>
            Consultanță&nbsp;· Strategie&nbsp;· Planificare&nbsp;· Implementare&nbsp;· Promovare&nbsp;· Coordonare&nbsp;·
            Negociere&nbsp;· Vânzare
          </p>
        </div>
      </section>

      <section className="section">
        <div className={`container ${videos.length ? "with-video" : "prose"}`} style={{ margin: "0 auto" }}>
          <div>
            <div
              className="panel"
              style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 32 }}
            >
              <p style={{ margin: 0, fontStyle: "italic", color: "var(--navy)" }}>
                „Dacă nu știi încotro, orice drum te va duce acolo.”
              </p>
            </div>
            <p style={{ fontSize: "1.08rem", color: "#3e3e3e" }}>{experienceIntro}</p>
          </div>
          {videos.length > 0 && <div><Videos /></div>}
        </div>
      </section>

      <section className="section alt">
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="steps">
            {experienceSteps.map((step, i) => (
              <article className="step" key={step.title}>
                <span className="step-num">Pasul {String(i + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                {step.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </article>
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
            <div className="panel accent">
              <SectionTitle eyebrow="Transparent" title="Oferta financiară" />
              <ul className="check-list">
                {financialOffer.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div style={{ marginTop: 40, textAlign: "center" }}>
            <Link href="/contact" className="btn btn-primary">
              Începe cu o conversație
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
