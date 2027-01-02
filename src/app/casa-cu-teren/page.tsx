import Link from "next/link";
import "@/styles/distanta.css";
import "@/styles/teren.css";
import JsonLd from "@/components/JsonLd";
import { RemoteContact, RemoteFaq, Title } from "@/components/RemoteParts";
import {
  gaps, landAnswer, landFaqs, landMeta, landPageSchema, landReviewed, landServiceSchema, landSources, papers, rules, states,
} from "@/data/land";
import { breadcrumbSchema, faqSchema } from "@/lib/seo";

export const metadata = landMeta;

const States = () => (
  <ul className="ct-states">
    {states.map((s) => (
      <li key={s.title}>
        <h3>{s.title}</h3>
        <p><b>Cine o cumpără</b>{s.who}</p>
        <p><b>La ce se uită</b>{s.looks}</p>
        <p><b>Actul care ajută</b>{s.paper}</p>
      </li>
    ))}
  </ul>
);

/** Planul curții: linia întreruptă e limita din acte, conturul plin e gardul. */
const Plan = () => (
  <>
    <div className="ct-plan">
      <svg viewBox="0 0 520 400" role="img" aria-label="Planul unei curți: terenul, casa, o extindere și un garaj neînscrise">
        <path className="lot" d="M40 40H452L440 360H40Z" />
        <path className="deed" d="M40 40H482V360H40Z" />
        <path className="house" d="M100 110H280V270H100Z" />
        <path className="new" d="M280 150H360V270H280Z" />
        <path className="new" d="M340 50H430V100H340Z" />
        <text x="68" y="342">1</text>
        <text x="190" y="202">2</text>
        <text x="320" y="222">3</text>
        <text x="385" y="86">4</text>
      </svg>
      <ol>
        {gaps.map((g) => (
          <li key={g.what}>
            <h2>{g.what}</h2>
            <p>În acte: {g.paper.toLowerCase()}. În curte: {g.real.toLowerCase()}.</p>
          </li>
        ))}
      </ol>
    </div>
    <p className="ld-note">Exemplu, cu date inventate. Linia întreruptă arată limita din acte, iar zonele colorate nu apar în ele.</p>
  </>
);

export default function Page() {
  return (
    <div className="ab ld ct">
      <JsonLd
        data={[
          landPageSchema,
          landServiceSchema,
          faqSchema([landAnswer, ...landFaqs]),
          breadcrumbSchema([
            { name: "Acasă", path: "/" },
            { name: "Situația ta", path: "/situatii" },
            { name: "Casă cu teren", path: "/casa-cu-teren" },
          ]),
        ]}
      />
      <section className="section navy ab-hero">
        <div className="container">
          <span className="ab-label">Vinzi o casă cu teren în București</span>
          <h1>Gardul arată o curte. <em>Ce arată actele?</em></h1>
          <p>O extindere din anii trecuți, un garaj, câțiva metri în minus. Le găsim noi înainte să le găsească un cumpărător.</p>
          <div className="ab-btns">
            <a href="#contact" className="btn btn-primary">Vorbește cu Alice</a>
            <a href="#start" className="btn btn-outline">Vezi cum facem</a>
          </div>
        </div>
      </section>
      <div className="container">
        <Plan />
        <div className="ld-answer">
          <h2>{landAnswer.q}</h2>
          <p>{landAnswer.a}</p>
        </div>
      </div>
      <section className="section" id="start">
        <div className="container">
          <Title label="Prețul">Casa și terenul. <em>Un singur preț.</em></Title>
          <p className="ld-intro">
            Nu adun prețul casei cu prețul terenului. Prezint casa tuturor cumpărătorilor calificați și aflăm cui îi folosesc cel mai mult împreună.
          </p>
          <States />
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <Title label="Actele">Patru acte <em>de căutat prin sertare</em></Title>
          <div className="ld-four">
            {papers.map((s) => (
              <div key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <p className="ld-links">
            Casa vine din familie? Vezi <Link href="/casa-mostenita">cum se vinde o casă moștenită</Link>.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container ld-side">
          <div>
            <Title label="Fără autorizație">Ce s-a construit <em>fără acte</em></Title>
            <p className="ld-intro">
              Regulile s-au schimbat la 25 august 2026. Contează când s-a construit, cât și unde. Notarul și primăria confirmă ce se aplică la tine.
            </p>
          </div>
          <dl className="ab-values">
            {rules.map((s) => (
              <div key={s.title}>
                <dt>{s.title}</dt>
                <dd>{s.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section alt">
        <RemoteFaq title={<>Despre casă, <em>curte și acte</em></>} faqs={landFaqs} sources={landSources} updated={landReviewed.label} />
      </section>
      <RemoteContact
        title={<>Spune-mi ce ai <em>între garduri</em></>}
        text="Scrie-mi zona, cât teren este, când s-a construit casa și ce s-a adăugat după aceea. Îți răspund cu ce verificăm întâi."
      />
    </div>
  );
}
