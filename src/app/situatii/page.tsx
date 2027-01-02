import type { ReactNode } from "react";
import Link from "next/link";
import "@/styles/distanta.css";
import "@/styles/situatii.css";
import JsonLd from "@/components/JsonLd";
import { RemoteContact, RemoteFaq, Title } from "@/components/RemoteParts";
import {
  combos, constant, groups, situationsAnswer, situationsFaqs, situationsMeta, situationsPageSchema, type Situation,
} from "@/data/situations";
import { breadcrumbSchema, faqSchema } from "@/lib/seo";

export const metadata = situationsMeta;

const Go = ({ s, children }: { s: Situation; children: ReactNode }) =>
  s.href ? <Link href={s.href}>{children}</Link> : <a href="#contact">{children}</a>;

export default function Page() {
  return (
    <div className="ab ld st">
      <JsonLd
        data={[
          situationsPageSchema,
          faqSchema([situationsAnswer, ...situationsFaqs]),
          breadcrumbSchema([
            { name: "Acasă", path: "/" },
            { name: "Situația ta", path: "/situatii" },
          ]),
        ]}
      />
      <section className="section navy ab-hero">
        <div className="container">
          <span className="ab-label">Vinzi o casă în București</span>
          <h1>Ce îți îngreunează vânzarea? <em>De acolo începem.</em></h1>
          <p>Uneori sunt actele, alteori timpul sau planul de după. Caută-ți situația în una dintre cele trei grupe.</p>
          <div className="ab-btns">
            <a href="#contact" className="btn btn-primary">Vorbește cu Alice</a>
            <a href="#lista" className="btn btn-outline">Găsește situația ta</a>
          </div>
        </div>
      </section>
      <div className="container" id="lista">
        <div className="st-groups">
          {groups.map((g) => (
            <div key={g.title}>
              <h2>{g.title}</h2>
              <p>{g.text}</p>
              <ul>
                {g.items.map((s) => (
                  <li key={s.id}>
                    <Go s={s}>
                      <strong>{s.quote}</strong>
                      <span>{s.first}</span>
                    </Go>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="ld-answer">
          <h2>{situationsAnswer.q}</h2>
          <p>{situationsAnswer.a}</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <Title label="În orice situație">Începutul diferă. <em>Felul în care lucrez, nu.</em></Title>
          <div className="ld-four">
            {constant.map((s) => (
              <div key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="container ld-side">
          <div>
            <Title label="Mai multe deodată">Te regăsești în două? <em>Le luăm împreună.</em></Title>
            <p className="ld-intro">Situațiile se pot suprapune. Atunci contează ordinea: începem cu ce le ține pe celelalte pe loc.</p>
            <p className="ld-links">
              Vezi și <Link href="/experienta-de-vanzare">cum decurge o vânzare</Link> sau{" "}
              <Link href="/servicii">ce cuprind serviciile mele</Link>.
            </p>
          </div>
          <dl className="ab-values">
            {combos.map((s) => (
              <div key={s.title}>
                <dt>{s.title}</dt>
                <dd>{s.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section">
        <RemoteFaq title={<>Dacă <em>nu <span style={{ whiteSpace: "nowrap" }}>te-ai</span> hotărât încă</em></>} faqs={situationsFaqs} sources={[]} />
      </section>
      <RemoteContact
        title={<>Spune-mi situația ta <em>în câteva rânduri</em></>}
        text="Ce vinzi, unde este și ce te oprește. Îți răspund cu primul pas."
      />
    </div>
  );
}
