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
      <div className="page-bar" />
      <section className="section faq-page">
        <div className="container">
          <h1>București, Sector 1: Întrebări frecvente</h1>
          <div className="faq-lines">
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <div className="faq-more">
            <p className="lead">
              Locuiești în altă țară? Vezi <Link href="/la-distanta" style={{ textDecoration: "underline" }}>cum vinzi o locuință din București de la distanță</Link>.
              Ai moștenit o casă? Vezi <Link href="/casa-mostenita" style={{ textDecoration: "underline" }}>cum se vinde o casă moștenită</Link>.
              Vinzi ca să cumperi alta? Vezi <Link href="/vand-si-cumpar" style={{ textDecoration: "underline" }}>ce faci întâi</Link>.
              Ai încercat deja să vinzi? Vezi <Link href="/am-incercat-deja" style={{ textDecoration: "underline" }}>cum reluăm vânzarea</Link>.
            </p>
            <p className="lead">Ai altă întrebare?</p>
            <Link href="/contact" className="btn btn-primary">Scrie-mi</Link>
          </div>
        </div>
      </section>
    </>
  );
}
