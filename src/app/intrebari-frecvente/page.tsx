import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { faqs } from "@/data/faq";
import { faqSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Întrebări frecvente",
  alternates: { canonical: "/intrebari-frecvente" },
  description:
    "Răspunsuri pentru vânzători: reprezentare exclusivă, prețul corect, durata vânzării și evaluarea locuinței.",
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <section className="page-hero">
        <div className="container">
          <div className="pill" style={{ marginBottom: 16 }}>FAQ</div>
          <h1>Întrebări frecvente</h1>
          <p>Ce vor să știe vânzătorii înainte de primul pas.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p className="faq-a">{f.a}</p>
              </details>
            ))}
          </div>
          <div style={{ marginTop: 40, textAlign: "center" }}>
            <p className="lead">Ai altă întrebare?</p>
            <Link href="/contact" className="btn btn-primary">Scrie-mi</Link>
          </div>
        </div>
      </section>
    </>
  );
}
