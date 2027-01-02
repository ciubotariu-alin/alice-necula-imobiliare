import type { ReactNode } from "react";
import Link from "next/link";
import "@/styles/distanta.css";
import "@/styles/reluare.css";
import JsonLd from "@/components/JsonLd";
import { RemoteContact, RemoteFaq, Title } from "@/components/RemoteParts";
import {
  agencies, reading, report, restart, retryAnswer, retryFaqs, retryMeta, retryPageSchema, retryReviewed, retryServiceSchema,
  retrySources, visits,
} from "@/data/retry";
import { breadcrumbSchema, faqSchema } from "@/lib/seo";

export const metadata = retryMeta;

type Item = { title: string; text: string };

const Steps = () => (
  <ol className="ai-steps">
    {restart.map((s) => (
      <li key={s.title}>
        <h3>{s.title}</h3>
        <p>{s.text}</p>
      </li>
    ))}
  </ol>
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

const Report = () => (
  <table className="ai-report">
    <caption>Exemplu de centralizare după patru vizite, cu date inventate</caption>
    <thead>
      <tr><th scope="col">Cine a venit</th><th scope="col">Ce i-a plăcut</th><th scope="col">Ce l-a oprit</th><th scope="col">Ce urmează</th></tr>
    </thead>
    <tbody>
      {report.map((r) => (
        <tr key={r.who}>
          <th scope="row">{r.who}</th>
          <td data-label="Ce i-a plăcut">{r.liked}</td>
          <td data-label="Ce l-a oprit">{r.stopped}</td>
          <td data-label="Ce urmează">{r.next}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

const Side = ({ id, alt, label, title, intro, extra, children }: {
  id?: string; alt?: boolean; label: string; title: ReactNode; intro: string; extra?: ReactNode; children: ReactNode;
}) => (
  <section className={`section${alt ? " alt" : ""}`} id={id}>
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
    <Link href="/blog/reprezentare-exclusiva-ce-inseamna">ce înseamnă reprezentarea exclusivă</Link>.
  </p>
);

const Prices = () => (
  <p className="ld-links">
    Ca reper pentru preț, vezi ghidurile zonelor <Link href="/cartiere/domenii">Domenii</Link>,{" "}
    <Link href="/cartiere/aviatiei">Aviației</Link>, <Link href="/cartiere/baneasa">Băneasa</Link> și{" "}
    <Link href="/cartiere/bucurestii-noi">Bucureștii Noi</Link>.
  </p>
);

const agencyIntro = "Dacă ai contracte în desfășurare, le închei întâi pe acelea. Abia apoi începem, cu o situație curată.";

export default function Page() {
  return (
    <div className="ab ld ai">
      <JsonLd
        data={[
          retryPageSchema,
          retryServiceSchema,
          faqSchema([retryAnswer, ...retryFaqs]),
          breadcrumbSchema([
            { name: "Acasă", path: "/" },
            { name: "Situația ta", path: "/situatii" },
            { name: "Am încercat deja", path: "/am-incercat-deja" },
          ]),
        ]}
      />
      <section className="section navy ab-hero">
        <div className="container">
          <span className="ab-label">Nu se vinde casa în București?</span>
          <h1>Au venit, s-au uitat, au plecat. <em>Ce au spus?</em></h1>
          <p>Dacă nu știi de ce nu s-a vândut, e greu să schimbi ceva. La mine, după fiecare vizită afli cum a reacționat cumpărătorul.</p>
          <div className="ab-btns">
            <a href="#contact" className="btn btn-primary">Vorbește cu Alice</a>
            <a href="#start" className="btn btn-outline">Ce facem cu răspunsurile</a>
          </div>
        </div>
      </section>
      <div className="container">
        <Report />
        <div className="ld-answer">
          <h2>{retryAnswer.q}</h2>
          <p>{retryAnswer.a}</p>
        </div>
      </div>
      <section className="section" id="start">
        <div className="container">
          <Title label="Reacția pieței">O părere e o părere. <em>Patru la fel sunt un răspuns.</em></Title>
          <p className="ld-intro">Strâng tot ce spun cumpărătorii și citim împreună rezultatul. Așa știm dacă și ce trebuie schimbat.</p>
          <Four items={reading} />
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <Title label="Cum reluăm">Înainte de vizite, <em>punem lucrurile în ordine</em></Title>
          <Steps />
          <Prices />
        </div>
      </section>
      <Side label="Fără deranj" title={<>Casa e de vânzare. <em>Viața ta merge mai departe.</em></>}
        intro="Vizitele au o zi, o oră și un motiv. Nu trebuie să fii acasă la niciuna."><Values items={visits} /></Side>
      <Side alt label="Mai mulți agenți" title={<>Un singur anunț. <em>Toate agențiile la curent.</em></>} intro={agencyIntro} extra={<More />}>
        <Values items={agencies} />
      </Side>
      <section className="section">
        <RemoteFaq title={<>Înainte să <em>încerci din nou</em></>} faqs={retryFaqs} sources={retrySources} updated={retryReviewed.label} />
      </section>
      <RemoteContact
        title={<>Spune-mi ce ai încercat <em>și unde s-a oprit</em></>}
        text="Scrie-mi de când e casa la vânzare, la ce preț și dacă mai ai contracte cu alte agenții. Îți răspund cu ce aș schimba întâi."
      />
    </div>
  );
}
