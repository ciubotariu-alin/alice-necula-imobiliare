import Link from "next/link";
import "@/styles/distanta.css";
import JsonLd from "@/components/JsonLd";
import { RemoteContact, RemoteFaq, Title } from "@/components/RemoteParts";
import WorldClock from "@/components/WorldClock";
import { decided, handled, remoteAnswer, remoteFaqs, remoteLead, remoteMeta, remoteServiceSchema, start } from "@/data/remote";
import { breadcrumbSchema, faqSchema } from "@/lib/seo";

export const metadata = remoteMeta;

const here = ["Predarea cheilor și inventarul", "Curățenia, reparațiile, fotografiile", "Vizitele cu cumpărătorii", "Drumurile pentru acte", "Predarea casei la final"];
const there = ["Prețul și pragul minim", "Ce cheltuim pentru pregătire", "Răspunsul la fiecare ofertă", "Data predării", "Cine semnează și cum"];

export default function Page() {
  return (
    <div className="ab ld">
      <JsonLd
        data={[
          remoteServiceSchema,
          faqSchema([remoteAnswer, ...remoteFaqs]),
          breadcrumbSchema([
            { name: "Acasă", path: "/" },
            { name: "Situația ta", path: "/situatii" },
            { name: "Vânzare din străinătate", path: "/la-distanta" },
          ]),
        ]}
      />
      <section className="section navy ab-hero">
        <div className="container">
          <span className="ab-label">Vânzare din străinătate</span>
          <h1>
            Tu locuiești în altă țară. <em>Cine se ocupă de casă în București?</em>
          </h1>
          <p>{remoteLead}</p>
          <div className="ab-btns">
            <a href="#contact" className="btn btn-primary">Vorbește cu Alice</a>
            <a href="#start" className="btn btn-outline">De unde începem</a>
          </div>
        </div>
      </section>

      <div className="container">
        <WorldClock />
        <div className="ld-lists">
          <div>
            <h2>Se face la casă</h2>
            <p>De asta mă ocup eu, la București.</p>
            <ul>{here.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div>
            <h2>Se decide de oriunde</h2>
            <p>Asta rămâne la tine, la telefon sau în scris.</p>
            <ul>{there.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
        <div className="ld-answer">
          <h2>{remoteAnswer.q}</h2>
          <p>{remoteAnswer.a}</p>
        </div>
      </div>

      <section className="section" id="start">
        <div className="container">
          <Title label="De unde începem">
            Patru lucruri de lămurit <em>înainte de anunț</em>
          </Title>
          <p className="ld-intro">{start.intro.join(" ")}</p>
          <div className="ld-four">
            {start.items.map((s) => (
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
            <Title label="Ce preiau eu">
              Eu sunt la casă. <em>Tu ești la curent.</em>
            </Title>
            <p className="ld-intro">{handled.intro}</p>
            <p className="ld-links">
              Vezi și <Link href="/experienta-de-vanzare">cum decurge o vânzare</Link> sau{" "}
              <Link href="/servicii">ce cuprind serviciile mele</Link>.
              Casa vine dintr-o moștenire? Vezi <Link href="/casa-mostenita">cum se vinde o casă moștenită</Link>.
            </p>
          </div>
          <dl className="ab-values">
            {handled.items.map((s) => (
              <div key={s.title}>
                <dt>{s.title}</dt>
                <dd>{s.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container ld-side">
          <div>
            <Title label="Ce decizi tu">
              Eu negociez. <em>Tu stabilești până unde.</em>
            </Title>
            <p className="ld-intro">{decided.intro}</p>
            <p className="ld-links">
              Ca reper pentru preț, vezi ghidurile zonelor <Link href="/cartiere/domenii">Domenii</Link>,{" "}
              <Link href="/cartiere/aviatiei">Aviației</Link>, <Link href="/cartiere/baneasa">Băneasa</Link> și{" "}
              <Link href="/cartiere/bucurestii-noi">Bucureștii Noi</Link>.
            </p>
          </div>
          <div className="panel accent">
            <h3>Limitele mandatului, pe o singură pagină</h3>
            <dl className="ld-sheet">
              {decided.items.map((s) => (
                <div key={s.title}>
                  <dt>{s.title}</dt>
                  <dd>{s.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section alt">
        <RemoteFaq />
      </section>

      <RemoteContact
        title={<>Spune-mi unde e casa <em>și unde ești tu</em></>}
        text="Scrie-mi în ce țară locuiești, cine are cheile și când te pot suna. Îți răspund cu primii pași."
      />
    </div>
  );
}
