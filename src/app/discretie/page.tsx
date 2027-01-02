import Link from "next/link";
import "@/styles/distanta.css";
import "@/styles/discretie.css";
import JsonLd from "@/components/JsonLd";
import { RemoteContact, RemoteFaq, Title } from "@/components/RemoteParts";
import {
  civilCode, discreetAnswer, discreetFaqs, discreetMeta, discreetPageSchema, discreetReviewed, discreetServiceSchema, discreetSources,
  legal, limits, prepare, talk,
} from "@/data/discreet";
import { breadcrumbSchema, faqSchema } from "@/lib/seo";

export const metadata = discreetMeta;

const Talk = () => (
  <dl className="dc-talk">
    {talk.map((t) => (
      <div key={t.q}>
        <dt>{t.q}</dt>
        <dd>{t.a}</dd>
      </div>
    ))}
  </dl>
);

export default function Page() {
  return (
    <div className="ab ld dc">
      <JsonLd
        data={[
          discreetPageSchema,
          discreetServiceSchema,
          faqSchema([discreetAnswer, ...discreetFaqs]),
          breadcrumbSchema([
            { name: "Acasă", path: "/" },
            { name: "Situația ta", path: "/situatii" },
            { name: "Discreție", path: "/discretie" },
          ]),
        ]}
      />
      <section className="section navy ab-hero">
        <div className="container">
          <span className="ab-label">Vânzare discretă în București</span>
          <h1>„Cine vinde casa?” <em>Răspund eu.</em></h1>
          <p>Cumpărătorii sunt curioși, e firesc. Întrebările lor se opresc la mine, iar numele tău nu apare în anunț.</p>
          <div className="ab-btns">
            <a href="#contact" className="btn btn-primary">Vorbește cu Alice</a>
            <a href="#start" className="btn btn-outline">Vezi cum facem</a>
          </div>
        </div>
      </section>
      <div className="container">
        <Talk />
        <div className="ld-answer">
          <h2>{discreetAnswer.q}</h2>
          <p>{discreetAnswer.a}</p>
        </div>
      </div>
      <section className="section" id="start">
        <div className="container">
          <Title label="Înainte de anunț">Casa se vede. <em>Tu, nu.</em></Title>
          <div className="ld-four">
            {prepare.map((s) => (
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
            <Title label="Pe față">Ce nu pot <em>să îți promit</em></Title>
            <p className="ld-intro">Un anonimat total nu există la vânzarea unei case. E mai bine să știi dinainte unde se oprește discreția.</p>
          </div>
          <dl className="ab-values">
            {limits.map((s) => (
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
            <Title label="Ce cere legea">Discreți despre tine. <em>Deschiși despre casă.</em></Title>
            <p className="ld-intro">
              De ce vinzi este treaba ta și nu îi spun cumpărătorului. Discreția nu acoperă însă ce trebuie dezvăluit prin lege. Acestea i se spun.
            </p>
            <p className="ld-links">
              Încă stai în casă? Vezi <Link href="/locuiesc-in-casa">cum se fac vizitele</Link>.
            </p>
          </div>
          <dl className="ab-values">
            {legal.map((s) => (
              <div key={s.title}>
                <dt>{s.title}</dt>
                <dd>
                  {s.text}{" "}
                  <span className="dc-law">
                    Codul civil,{" "}
                    {s.articles.map((n, i) => (
                      <span key={n}>{i > 0 && " și "}<a href={civilCode(n)} target="_blank" rel="noreferrer">art. {n}</a></span>
                    ))}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section alt">
        <RemoteFaq title={<>Ce se află <em>și ce nu</em></>} faqs={discreetFaqs} sources={discreetSources} updated={discreetReviewed.label} />
      </section>
      <RemoteContact
        title={<>Scrie-mi doar <em>cât vrei să știu</em></>}
        text="La început îmi ajung zona și tipul locuinței. Restul îmi spui la telefon sau când ne vedem."
      />
    </div>
  );
}
