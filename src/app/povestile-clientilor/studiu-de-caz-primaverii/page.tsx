import type { Metadata } from "next";
import Link from "next/link";
import HouseStory from "@/components/HouseStory";
import { chapters, storyFacts, storyIsDraft, storyQuote } from "@/data/caseStudy";

const path = "/povestile-clientilor/studiu-de-caz-primaverii";

export const metadata: Metadata = {
  title: "Studiu de caz: o casă din Primăverii",
  alternates: { canonical: path },
  description: "Cum a vândut Alice Necula o casă din Primăverii, povestit chiar de casă.",
  robots: storyIsDraft ? { index: false, follow: true } : undefined,
};

export default function CaseStudyPage() {
  return (
    <div className="case-study">
      <section className="story-hero">
        <div className="container">
          <div className="pill">Studiu de caz</div>
          <h1>O casă din Primăverii își spune povestea</h1>
          <p>
            Am stat ani la rând pe o stradă liniștită, la câțiva pași de Herăstrău. Știu cine a urcat
            scara în fugă și cine a uitat lumina aprinsă. Apoi, într-o zi, ai mei au spus: „E timpul.”
          </p>
        </div>
      </section>

      {storyIsDraft && (
        <p className="story-draft">Poveste în lucru: urmează datele reale ale vânzării.</p>
      )}
      <section className="story-night">
        <div className="container">
          <HouseStory chapters={chapters} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title plain center">Vânzarea, în cifre</h2>
          <dl className="story-facts">
            {storyFacts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd className={f.value ? "" : "todo"}>{f.value || "de completat"}</dd>
              </div>
            ))}
          </dl>
          {storyQuote.text && (
            <blockquote className="story-quote">
              <p>„{storyQuote.text}”</p>
              <cite>{storyQuote.author}</cite>
            </blockquote>
          )}
        </div>
      </section>

      <section className="section alt">
        <div className="container center">
          <h2 className="section-title plain">Ce poveste are casa ta?</h2>
          <p className="lead">Începe la fel: cu o conversație.</p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginTop: 24 }}>
            <Link href="/#evaluare" className="btn btn-primary">Evaluare gratuită</Link>
            <Link href="/experienta-de-vanzare" className="btn btn-ghost">Cum lucrăm</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
