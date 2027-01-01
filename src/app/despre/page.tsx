import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { site } from "@/data/site";
import { career, personally, aboutFaqs, specializations } from "@/data/career";
import { getReviews } from "@/lib/googleReviews";
import Reviews from "@/components/Reviews";
import ContactForm from "@/components/ContactForm";
import media from "../../../content/media.json";

export const metadata: Metadata = {
  title: "Despre Alice",
  alternates: { canonical: "/despre" },
  description:
    "Alice Necula — agent imobiliar cu peste 12 ani de experiență. Reprezint exclusiv proprietarii care vând case și apartamente în Sectorul 1 și în nordul Bucureștiului.",
};

const buildStats = (rating: number, total: number) => [
  { value: `${site.yearsExperience}+`, label: "ani de experiență", note: "în imobiliare, din 2014" },
  { value: "16 M€+", label: "volum tranzacționat", note: `din ${site.sinceYear}` },
  { value: `${rating.toFixed(1)}★`, label: `${total} recenzii Google`, note: "de la clienți reali" },
  { value: "100%", label: "reprezentare exclusivă", note: "doar pentru vânzători" },
];

const values = [
  {
    title: "Un singur interes — al tău",
    text: "Lucrez exclusiv pentru vânzător. Loial, respectând instrucțiunile, fără conflict de interese, niciodată la mijloc.",
  },
  {
    title: "Decizii bazate pe date reale",
    text: "Competiția directă, dinamica stocului și tranzacțiile relevante — pentru ca decizia de preț să fie a ta, informată.",
  },
  {
    title: "Afaceri din recomandare",
    text: "Cei mai mulți clienți noi provin din recomandări, de aceea fiecare tranzacție trebuie să iasă impecabil.",
  },
];

/** Titlu de secțiune: etichetă cu linie, apoi titlu cu partea a doua în italic. */
function Title({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <span className="ab-label">{label}</span>
      <h2>{children}</h2>
    </>
  );
}

export default async function DesprePage() {
  const { rating, total } = await getReviews();
  const stats = buildStats(rating, total);

  return (
    <div className="ab">
      <section className="section navy ab-hero">
        <div className="container">
          <span className="ab-label">Despre Alice</span>
          <h1>
            Alice Necula, <em>agent imobiliar</em>
          </h1>
          <p>
            Sunt Alice Necula. Timp de mai bine de 12 ani în imobiliare, am ales să reprezint
            exclusiv proprietarii care vând case și apartamente în Sectorul 1 și în nordul
            Bucureștiului.
          </p>
          <div className="ab-btns">
            <a href="#contact" className="btn btn-primary">Vorbește cu Alice</a>
            <Link href="/portofoliu/vandute" className="btn btn-outline">Proprietăți vândute</Link>
          </div>
        </div>
      </section>

      <div className="container">
        <ul className="ab-stats">
          {stats.map((s) => (
            <li key={s.label}>
              <b>{s.value}</b>
              <span>{s.label}</span>
              <small>{s.note}</small>
            </li>
          ))}
        </ul>
      </div>

      <section className="section">
        <div className="container">
          <Title label="În cuvintele mele">
            Cu mine vorbește piața. <em>Cu tine vorbesc eu.</em>
          </Title>
          <div className="ab-story">
            <figure>
              <img src={media.aliceAbout} alt="Alice Necula, agent imobiliar" className="split-photo" />
              <figcaption>Alice Necula · Agent imobiliar</figcaption>
            </figure>
            <div>
              <p>
                Să zicem că vinzi apartamentul în care locuiești. Ai două oferte. Primul cumpărător îți
                oferă prețul cerut, dar vrea cheile în zece zile. Al doilea îți oferă mai puțin, însă
                poate aștepta două luni, până te muți în casa nouă.
              </p>
              <p className="ab-accent">
                Înainte să te întreb pe care o alegi, mai am eu un telefon de dat.
              </p>
              <p>
                Îl sun pe primul cumpărător să negociez data predării. S-ar putea să obținem prețul din
                prima ofertă și răgazul din a doua.
              </p>
              <p>
                Iată de ce, la prima întâlnire, mă interesează la fel de mult casa pe care o vinzi și
                planurile tale. Vizitez locuința, verificăm actele și îți arăt pe ce mă bazez când îți
                recomand un preț. Stabilim împreună cum vindem și ce pot negocia în numele tău.
              </p>
              <p>
                Mă ocup de promovare, de discuțiile cu cei interesați și de vizionări, chiar dacă
                locuiești în altă țară. Când ai de luat o decizie, îți explic ce opțiuni ai, ce
                presupune fiecare și ce îți recomand. Ai ultimul cuvânt. Eu coordonez tranzacția până la
                predarea cheilor.
              </p>
              <p>
                Accept doar atâtea mandate de reprezentare exclusivă câte pot onora personal. Lucrez
                pentru tine și sunt plătită doar de tine.
              </p>
              <p className="ab-accent">
                <span>Scoatem casa în piață. </span>
                <span>Pe tine, din toată agitația.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <Title label="Specializări și parcurs">
            Pregătită <em>să te reprezint</em>
          </Title>
          <div className="specs">
            {specializations.map((c) => (
              <div key={c.code}>
                <div className="spec-code">{c.code}</div>
                <h3>{c.title}</h3>
                <p>
                  {c.name}
                  <br />
                  {c.years}
                </p>
              </div>
            ))}
          </div>
          <div className="faq">
            {career.map((group, i) => (
              <details key={group.title} open={i === 0}>
                <summary>{group.title}</summary>
                <dl className="career">
                  {group.items.map((item) => (
                    <div key={item.period + item.text}>
                      <dt>{item.period}</dt>
                      <dd>{item.text}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Title label="Cum lucrez">
            Cum este <em>să lucrăm împreună</em>
          </Title>
          <div className="ab-work">
            <div>
              <h3>De ce mă ocup personal</h3>
              <ul className="ab-checks">
                {personally.map((p) => (
                  <li key={p.text}>
                    {p.text}
                    {p.note && <small>{p.note}</small>}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Ce primești de la mine</h3>
              <dl className="ab-values">
                {values.map((v) => (
                  <div key={v.title}>
                    <dt>{v.title}</dt>
                    <dd>{v.text}</dd>
                  </div>
                ))}
              </dl>
              <Link href="/servicii" className="btn btn-primary">Serviciile mele</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section navy ab-reviews">
        <div className="container">
          <div className="center">
            <Title label="De la clienți">
              Ce spun <em>oamenii cu care am lucrat</em>
            </Title>
          </div>
          <Reviews />
          <div className="center">
            <Link href="/recenzii" className="btn btn-primary">Toate recenziile</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container ab-narrow">
          <Title label="Întrebări">
            Ce mă întreabă <em>proprietarii</em>
          </Title>
          <div className="ab-details numbered">
            {aboutFaqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <Link href="/intrebari-frecvente" className="ab-more">Mai multe întrebări frecvente →</Link>
        </div>
      </section>

      <section className="section navy" id="contact">
        <div className="container ab-contact">
          <div>
            <Title label="Te gândești să vinzi?">
              Vorbește <em>direct cu mine</em>
            </Title>
            <p>Spune-mi câteva detalii despre casa ta și despre planurile tale. Îți răspund personal.</p>
            <a href={site.phoneHref} className="ab-phone">{site.phone}</a>
          </div>
          <div className="panel">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
