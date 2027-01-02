import type { ReactNode } from "react";
import Link from "next/link";
import "@/styles/distanta.css";
import "@/styles/mutare.css";
import JsonLd from "@/components/JsonLd";
import MoveCalculator from "@/components/MoveCalculator";
import { RemoteContact, RemoteFaq, Title } from "@/components/RemoteParts";
import {
  agreed, handled, money, moveAnswer, moveFaqs, moveMeta, movePageSchema, moveReviewed, moveServiceSchema, moveSources,
  paths, questions,
} from "@/data/move";
import { breadcrumbSchema, faqSchema } from "@/lib/seo";

export const metadata = moveMeta;

type Item = { title: string; text: string };

const Paths = () => (
  <div className="vc-paths">
    {paths.map((p) => (
      <div key={p.title}>
        <h2>{p.title}</h2>
        <p>{p.text}</p>
        <dl>
          <dt>Se potrivește dacă</dt>
          <dd>{p.good}</dd>
          <dt>La ce te aștepți</dt>
          <dd>{p.care}</dd>
        </dl>
      </div>
    ))}
  </div>
);

const Four = ({ items }: { items: Item[] }) => (
  <div className="ld-four">
    {items.map((s) => (
      <div key={s.title}>
        <h3>{s.title}</h3>
        <p>{s.text}</p>
      </div>
    ))}
  </div>
);

const Values = ({ items }: { items: Item[] }) => (
  <dl className="ab-values">
    {items.map((s) => (
      <div key={s.title}>
        <dt>{s.title}</dt>
        <dd>{s.text}</dd>
      </div>
    ))}
  </dl>
);

const Sheet = () => (
  <div className="panel accent">
    <h3>Ce scriem în promisiunea de vânzare</h3>
    <dl className="ld-sheet">
      {agreed.map((s) => (
        <div key={s.title}>
          <dt>{s.title}</dt>
          <dd>{s.text}</dd>
        </div>
      ))}
    </dl>
  </div>
);

const Side = ({ alt, label, title, intro, extra, children }: {
  alt?: boolean; label: string; title: ReactNode; intro: string; extra?: ReactNode; children: ReactNode;
}) => (
  <section className={`section${alt ? " alt" : ""}`}>
    <div className="container ld-side">
      <div>
        <Title label={label}>{title}</Title>
        <p className="ld-intro">{intro}</p>
        {extra}
      </div>
      {children}
    </div>
  </section>
);

const More = () => (
  <p className="ld-links">
    Vezi și <Link href="/experienta-de-vanzare">cum decurge o vânzare</Link> sau{" "}
    <Link href="/#evaluare">cere o evaluare gratuită</Link>.
  </p>
);

const Prices = () => (
  <p className="ld-links">
    Compari zone? Vezi prețurile din <Link href="/cartiere/domenii">Domenii</Link>,{" "}
    <Link href="/cartiere/aviatiei">Aviației</Link>, <Link href="/cartiere/baneasa">Băneasa</Link> și{" "}
    <Link href="/cartiere/bucurestii-noi">Bucureștii Noi</Link>.
  </p>
);

export default function Page() {
  return (
    <div className="ab ld vc">
      <JsonLd
        data={[
          movePageSchema,
          moveServiceSchema,
          faqSchema([moveAnswer, ...moveFaqs]),
          breadcrumbSchema([
            { name: "Acasă", path: "/" },
            { name: "Situația ta", path: "/situatii" },
            { name: "Vând și cumpăr", path: "/vand-si-cumpar" },
          ]),
        ]}
      />
      <section className="section navy ab-hero">
        <div className="container">
          <span className="ab-label">Vând și cumpăr în București</span>
          <h1>Vrei să te muți. <em>Vinzi întâi sau cumperi întâi?</em></h1>
          <p>Sunt trei drumuri și niciunul nu e bun pentru toată lumea. Alegem în funcție de bani, de credit și de cât poți aștepta.</p>
          <div className="ab-btns">
            <a href="#contact" className="btn btn-primary">Vorbește cu Alice</a>
            <a href="#calcul" className="btn btn-outline">Cu ce bani rămâi</a>
          </div>
        </div>
      </section>
      <div className="container">
        <Paths />
        <div className="ld-answer">
          <h2>{moveAnswer.q}</h2>
          <p>{moveAnswer.a}</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <Title label="Cum alegem">Patru răspunsuri <em>și știm ce urmează</em></Title>
          <Four items={questions} />
        </div>
      </section>

      <section className="section alt" id="calcul">
        <div className="container">
          <Title label="Banii">Înainte să cauți casa nouă, <em>află cu ce bani rămâi</em></Title>
          <p className="ld-intro">Prețul din anunț nu e bugetul tău. Scade creditul, impozitul și comisionul, apoi vezi ce îți permiți.</p>
          <MoveCalculator />
          <Four items={money} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Title label="Un exemplu">Două oferte pentru același apartament. <em>Pe care o iei?</em></Title>
          <div className="vc-offers">
            <div>
              <h3>Oferta A</h3>
              <b>205.000 €</b>
              <p>Plătește cu credit și vrea cheile în ziua semnării.</p>
            </div>
            <div>
              <h3>Oferta B</h3>
              <b>200.000 €</b>
              <p>Dă avans la promisiune și te lasă să stai încă două luni.</p>
            </div>
            <p>
              Dacă ai unde să te muți, A aduce mai mult. Dacă nu, B te poate scuti de chirie, de o mutare în plus și de o casă
              cumpărată în grabă. Înainte să alegi, îl sun pe primul și întreb dacă poate aștepta.
            </p>
          </div>
          <p className="ld-note">Exemplu cu cifre inventate.</p>
        </div>
      </section>

      <Side alt label="Ce negociez" title={<>Cât iei pe casă <em>și cât timp ai să te muți.</em></>}
        intro="Scriem în promisiune tot ce ține legate cele două case, ca să nu depinzi de o înțelegere la telefon." extra={<Prices />}>
        <Sheet />
      </Side>
      <Side label="Ce preiau eu" title={<>Tu cauți casa nouă. <em>Eu o vând pe cea veche.</em></>}
        intro="Mă ocup exclusiv de vânzare. Casa nouă o alegi tu, iar vânzarea o așez în jurul planului tău." extra={<More />}>
        <Values items={handled} />
      </Side>

      <section className="section alt">
        <RemoteFaq title={<>Ce întreabă <em>cei care se mută</em></>} faqs={moveFaqs} sources={moveSources} updated={moveReviewed.label} />
      </section>
      <RemoteContact
        title={<>Spune-mi ce vinzi <em>și până când vrei să te muți</em></>}
        text="Scrie-mi dacă mai ai credit și dacă ai găsit deja casa nouă. Îți răspund cu ordinea pe care ți-o recomand."
      />
    </div>
  );
}
