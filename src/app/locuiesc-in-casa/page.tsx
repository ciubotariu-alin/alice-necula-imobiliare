import Link from "next/link";
import "@/styles/distanta.css";
import "@/styles/locuire.css";
import JsonLd from "@/components/JsonLd";
import { RemoteContact, RemoteFaq, Title } from "@/components/RemoteParts";
import {
  busy, handover, livingAnswer, livingFaqs, livingMeta, livingPageSchema, livingReviewed, livingServiceSchema, livingSources,
  prepare, week,
} from "@/data/living";
import { breadcrumbSchema, faqSchema } from "@/lib/seo";

export const metadata = livingMeta;

type Item = { title: string; text: string };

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

const Week = () => (
  <>
    <ul className="lc-week">
      {week.map((d) => (
        <li key={d.day} className={d.visit ? "on" : undefined}>
          <h2>{d.day}</h2>
          {d.visit && <strong>Vizite <span>{d.visit}</span></strong>}
          <p>{d.text}</p>
        </li>
      ))}
    </ul>
    <p className="ld-note">Exemplu. Intervalele le stabilim împreună, după cumpărători și după programul tău.</p>
  </>
);

export default function Page() {
  return (
    <div className="ab ld lc">
      <JsonLd
        data={[
          livingPageSchema,
          livingServiceSchema,
          faqSchema([livingAnswer, ...livingFaqs]),
          breadcrumbSchema([
            { name: "Acasă", path: "/" },
            { name: "Situația ta", path: "/situatii" },
            { name: "Încă locuiesc în casă", path: "/locuiesc-in-casa" },
          ]),
        ]}
      />
      <section className="section navy ab-hero">
        <div className="container">
          <span className="ab-label">Vinzi casa în care locuiești</span>
          <h1>Vizitele au orele lor. <em>Restul e viața voastră.</em></h1>
          <p>Poți vinde casa cât încă locuiești în ea. Grupăm vizitele în câteva ore pe săptămână și le știi din timp.</p>
          <div className="ab-btns">
            <a href="#contact" className="btn btn-primary">Vorbește cu Alice</a>
            <a href="#start" className="btn btn-outline">Vezi cum facem</a>
          </div>
        </div>
      </section>
      <div className="container">
        <Week />
        <div className="ld-answer">
          <h2>{livingAnswer.q}</h2>
          <p>{livingAnswer.a}</p>
        </div>
      </div>
      <section className="section" id="start">
        <div className="container">
          <Title label="Înainte de fotografii">Nu ca în reviste. <em>Cât să se vadă casa.</em></Title>
          <div className="ld-four">
            {prepare.map((s) => (
              <div key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <p className="ld-links">Mai multe în articolul despre <Link href="/blog/pregatirea-casei-pentru-vanzare">pregătirea casei pentru vânzare</Link>.</p>
        </div>
      </section>
      <section className="section alt" id="timp">
        <div className="container ld-side">
          <div>
            <Title label="Nu ai timp">Ai un program plin. <em>Vânzarea nu îl umple.</em></Title>
            <p className="ld-intro">O vânzare înseamnă multe telefoane și puține hotărâri. Telefoanele le iau eu.</p>
            <p className="ld-links">Vezi și <Link href="/experienta-de-vanzare">cum decurge o vânzare</Link>.</p>
          </div>
          <Values items={busy} />
        </div>
      </section>
      <section className="section">
        <div className="container ld-side">
          <div>
            <Title label="Mutarea">Știi când pleci <em>înainte să semnezi</em></Title>
            <p className="ld-intro">Data predării contează la fel de mult ca prețul. O discutăm înainte să accepți o ofertă.</p>
            <p className="ld-links">Cumperi altă casă? Vezi <Link href="/vand-si-cumpar">ce faci întâi</Link>.</p>
          </div>
          <Values items={handover} />
        </div>
      </section>
      <section className="section alt">
        <RemoteFaq title={<>Cât timp <em>casa e încă a ta</em></>} faqs={livingFaqs} sources={livingSources} updated={livingReviewed.label} />
      </section>
      <RemoteContact
        title={<>Spune-mi cum arată <em>o săptămână la voi</em></>}
        text="Scrie-mi unde e casa, cine locuiește în ea și când ai vrea să te muți. Îți răspund cu o propunere de program pentru vizite."
      />
    </div>
  );
}
