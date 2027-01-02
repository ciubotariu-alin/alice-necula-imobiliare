import type { ReactNode } from "react";
import Link from "next/link";
import "@/styles/distanta.css";
import "@/styles/mostenita.css";
import JsonLd from "@/components/JsonLd";
import { RemoteContact, RemoteFaq, Title } from "@/components/RemoteParts";
import {
  drawers, family, handled, inheritedAnswer, inheritedFaqs, inheritedMeta, inheritedPageSchema, inheritedReviewed, inheritedServiceSchema,
  inheritedSources, notaryItems, sorting, terms,
} from "@/data/inherited";
import { breadcrumbSchema, faqSchema } from "@/lib/seo";

export const metadata = inheritedMeta;

type Item = { title: string; text: string };

const Answer = () => (
  <div className="ld-answer">
    <h2>{inheritedAnswer.q}</h2>
    <p>{inheritedAnswer.a}</p>
  </div>
);

const Terms = () => (
  <ul className="ab-stats cm-terms">
    {terms.map((t) => (
      <li key={t.value}>
        <b>{t.value}</b>
        <span>{t.title}</span>
        <small>{t.text}</small>
      </li>
    ))}
  </ul>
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
    <h3>Înțelegerea familiei, pe o singură pagină</h3>
    <dl className="ld-sheet">
      {family.map((s) => (
        <div key={s.title}>
          <dt>{s.title}</dt>
          <dd>{s.text}</dd>
        </div>
      ))}
    </dl>
  </div>
);

const Abroad = () => (
  <p className="ld-links">
    Unul dintre voi locuiește în altă țară? Vezi <Link href="/la-distanta">cum se vinde de la distanță</Link>.
  </p>
);

const More = () => (
  <p className="ld-links">
    Vezi și <Link href="/experienta-de-vanzare">cum decurge o vânzare</Link> sau{" "}
    <Link href="/servicii">ce cuprind serviciile mele</Link>.
  </p>
);

const Prices = () => (
  <p className="ld-links">
    Ca reper pentru preț, vezi ghidurile zonelor <Link href="/cartiere/domenii">Domenii</Link>,{" "}
    <Link href="/cartiere/damaroaia">Dămăroaia</Link>, <Link href="/cartiere/1-mai">1 Mai</Link> și{" "}
    <Link href="/cartiere/bucurestii-noi">Bucureștii Noi</Link>.
  </p>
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

const Sort = () => (
  <div className="cm-sort">
    {sorting.map((c) => (
      <div key={c.title}>
        <h3>{c.title}</h3>
        <p>{c.text}</p>
        <ul>{c.items.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
    ))}
  </div>
);

const termsNote = "Primele două termene se numără de la data decesului. Cei trei ani pentru impozitul la vânzare se numără de la succesiune. Notarul confirmă data exactă.";

const doors = [
  { href: "#start", n: "Succesiunea nu e făcută", t: "Ai cheile, dar casa e încă pe numele celui care nu mai e.", go: "Începe cu actele" },
  { href: "#familia", n: "Suntem mai mulți", t: "Unii vor să vândă, alții nu sunt siguri sau sunt departe.", go: "Începe cu înțelegerea" },
  { href: "#casa", n: "Actele sunt gata", t: "Casa e pe numele vostru, dar e plină de lucruri și nu știi ce preț are.", go: "Începe cu vânzarea" },
];

const Doors = () => (
  <nav className="cm-doors" aria-label="Unde ați ajuns">
    {doors.map((d) => (
      <a key={d.href} href={d.href}>
        <strong>{d.n}</strong>
        <span>{d.t}</span>
        <em>{d.go}</em>
      </a>
    ))}
  </nav>
);

export default function Page() {
  return (
    <div className="ab ld cm">
      <JsonLd
        data={[
          inheritedPageSchema,
          inheritedServiceSchema,
          faqSchema([inheritedAnswer, ...inheritedFaqs]),
          breadcrumbSchema([
            { name: "Acasă", path: "/" },
            { name: "Situația ta", path: "/situatii" },
            { name: "Casă moștenită", path: "/casa-mostenita" },
          ]),
        ]}
      />
      <section className="section navy ab-hero">
        <div className="container">
          <span className="ab-label">Vânzare casă moștenită în București</span>
          <h1>Înainte să fie de vânzare, <em>a fost casa cuiva.</em></h1>
          <p>Vinzi o casă sau un apartament moștenit? Începem cu actele și cu lucrurile din casă. Anunțul vine abia când sunteți pregătiți.</p>
          <div className="ab-btns">
            <a href="#contact" className="btn btn-primary">Vorbește cu Alice</a>
            <a href="#start" className="btn btn-outline">Unde ați ajuns?</a>
          </div>
        </div>
      </section>
      <div className="container">
        <Doors />
        <Answer />
      </div>
      <section className="section" id="start">
        <div className="container">
          <div className="ld-side">
            <div>
              <Title label="Succesiunea nu e făcută">Întâi notarul. <em>Casa poate aștepta puțin.</em></Title>
              <p className="ld-intro">Aflăm ce acte aveți, ce lipsește și de unde se obține. Notarul stabilește cine moștenește și în ce cote.</p>
            </div>
            <Values items={notaryItems} />
          </div>
          <Terms />
          <p className="ld-note cm-under">{termsNote}</p>
        </div>
      </section>
      <section className="section alt" id="lucrurile">
        <div className="container">
          <Title label="Între timp, la casă">Nu aruncați nimic <em>până nu găsiți actele</em></Title>
          <p className="ld-intro">Cât lucrează notarul, familia își alege lucrurile. Căutați întâi prin sertare aceste patru hârtii.</p>
          <Four items={drawers} />
          <Sort />
        </div>
      </section>
      <Side id="familia" label="Suntem mai mulți" title={<>Amintirile sunt ale fiecăruia. <em>Hotărârea e a tuturor.</em></>}
        intro="Casa întreagă se vinde doar cu acordul tuturor moștenitorilor. De aceea vorbesc permanent cu toți, nu doar cu unul dintre voi."
        extra={<Abroad />}><Sheet /></Side>
      <Side alt id="casa" label="Actele sunt gata" title={<>Voi vă luați <span className="cm-nowrap">rămas-bun.</span> <em>Eu am grijă de restul.</em></>}
        intro="Vin la casă, fac evaluarea și duc vânzarea până la notar. Nu trebuie să fiți acolo la fiecare vizită."
        extra={<><More /><Prices /></>}><Values items={handled} /></Side>
      <section className="section">
        <RemoteFaq title={<>Ce întreabă <em>moștenitorii</em></>} faqs={inheritedFaqs} sources={inheritedSources} updated={inheritedReviewed.label} />
      </section>
      <RemoteContact
        title={<>Spune-mi unde e casa <em>și unde ați ajuns cu actele</em></>}
        text="Nu trebuie să ai dosarul complet. Scrie-mi câți moștenitori sunteți și dacă ați fost la notar. Îți răspund cu primii pași."
      />
    </div>
  );
}
