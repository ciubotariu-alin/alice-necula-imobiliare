import type { ReactNode } from "react";
import Link from "next/link";
import "@/styles/cartier.css";
import ContactForm from "@/components/ContactForm";
import { Bars, Lines, ro } from "@/components/GuideParts";
import JsonLd from "@/components/JsonLd";
import PropertyCard from "@/components/PropertyCard";
import SectionTitle from "@/components/SectionTitle";
import { commonSources, priceNames, taxChecks, updated } from "@/data/guides/common";
import photos from "@/data/guides/photos.json";
import prices from "@/data/guides/prices.json";
import type { Guide, Photo } from "@/data/guides/types";
import { listedProperties, soldProperties } from "@/data/properties";
import { breadcrumbSchema, faqSchema } from "@/lib/seo";

type Price = (typeof prices)["domenii"];
type Section = { id?: string; menu?: string; body: ReactNode };

const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const Figure = ({ photo }: { photo: Photo }) => (
  <figure>
    <img src={photo.image} alt={photo.alt} loading="lazy" />
    <figcaption>{photo.caption}</figcaption>
  </figure>
);

/** Pagina unei zone, construită din datele ei. O secțiune fără date nu apare deloc. */
export default function HoodGuide({ guide: g }: { guide: Guide }) {
  const price = (prices as unknown as Record<string, Price | undefined>)[g.slug];
  const yoy = price?.yoy as number | null | undefined;
  const change = yoy ? `cu ${ro(Math.abs(yoy), 1)}% mai ${yoy > 0 ? "mare" : "mic"} decât în ianuarie 2026` : "";

  const facts = price
    ? [...g.facts, { value: `${ro(price.avg)} €`, label: "pe m² util, preț cerut", note: `apartamente, ${updated.label}` }]
    : g.facts;

  const rooms = price?.rows.filter((r) => /cu [23] camere/.test(r.type)) ?? [];
  const priceFaqs = price
    ? [
        {
          q: `Cât costă un apartament ${g.inName}?`,
          a:
            `În ${updated.label}, prețul mediu cerut era de ${ro(price.avg)} € pe metru pătrat util` +
            (change ? `, ${change}. ` : ". ") +
            rooms.map((r) => `${r.type}: în medie ${r.avg}. `).join("") +
            "Sunt prețuri din anunțuri, conform oferteimobiliare.ro, iar cel final e de obicei mai mic.",
        },
        ...(price.rent.length
          ? [
              {
                q: `Cât se cere pe chirie ${g.inName}?`,
                a:
                  `În ${updated.label}, conform oferteimobiliare.ro, chiria medie cerută era de ` +
                  price.rent.map((r) => `${r.avg.replace("/lună", "pe lună")} pentru ${r.type.replace("Apartamente cu ", "")}`).join(" și ") +
                  ".",
              },
            ]
          : []),
      ]
    : [];
  const faqs = [...g.faqs, ...priceFaqs];

  // Apar doar când există proprietăți din zonă în /admin.
  const homes = [...listedProperties, ...soldProperties].filter(
    (p) => p.neighborhood === g.slug || plain(p.location).endsWith(`, ${plain(g.name)}`)
  );

  const nearby = [
    ...g.nearby.map((k) => ({ name: priceNames[k], v: prices[k].avg, hi: false })),
    ...(price ? [{ name: g.name, v: price.avg, hi: true }] : []),
  ].sort((a, b) => b.v - a.v);

  const credits = Object.entries(photos).filter(([path]) =>
    [g.hero, g.history?.photo?.image, g.places?.photo?.image].includes(path)
  );

  const priceNote = (
    <p className="ct-src">
      <Lines
        text={[
          `Conform oferteimobiliare.ro, ${updated.label}.`,
          "Sunt prețuri cerute în anunțuri, nu prețuri de tranzacție. Prețul final este de obicei mai mic.",
          ...(price && price.offers < 20
            ? [`Calculul se bazează pe doar ${price.offers} oferte, așa că mediile sunt orientative.`]
            : []),
        ]}
      />
    </p>
  );

  const sections: Section[] = [
    {
      body: (
        <div className="ct-two">
          <div>
            <SectionTitle title={`Ce fel de zonă este ${g.name}`} />
            {g.intro.map((t) => (
              <p className="ct-text" key={t}>
                {t}
              </p>
            ))}
          </div>
          <div className="panel accent">
            <h3>Pe scurt</h3>
            <ul className="check-list">
              {g.keyPoints.map((k) => (
                <li key={k}>
                  <span>{k}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ),
    },
  ];

  if (g.housing)
    sections.push({
      id: "locuinte",
      menu: "Locuințe",
      body: (
        <>
          <SectionTitle title="Ce locuințe găsești aici" />
          <div className={`grid grid-${g.housing.length === 2 ? 2 : 3}`}>
            {g.housing.map((h) => (
              <article className="ct-card" key={h.title}>
                <small>{h.period}</small>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </article>
            ))}
          </div>
        </>
      ),
    });

  if (g.history) {
    const timeline = (
      <div>
        <SectionTitle title={g.history.title} />
        <ol className="ct-timeline">
          {g.history.items.map((t) => (
            <li key={t.year}>
              <b>{t.year}</b>
              <p>{t.text}</p>
            </li>
          ))}
        </ol>
      </div>
    );
    sections.push({
      id: "istorie",
      menu: "Istorie",
      body: g.history.photo ? (
        <div className="ct-two ct-history">
          {timeline}
          <Figure photo={g.history.photo} />
        </div>
      ) : (
        timeline
      ),
    });
  }

  if (g.places) {
    const text = (
      <div>
        <SectionTitle title={g.places.title} />
        {g.places.text.map((t) => (
          <p className="ct-text" key={t}>
            {t}
          </p>
        ))}
      </div>
    );
    sections.push({
      id: g.places.id,
      menu: g.places.menu,
      body: g.places.photo ? (
        <div className="ct-two">
          <Figure photo={g.places.photo} />
          {text}
        </div>
      ) : (
        text
      ),
    });
  }

  sections.push(
    {
      id: "transport",
      menu: "Transport",
      body: (
        <>
          <SectionTitle title="Transport și distanțe" lead={g.transport.lead} />
          <div className="ct-two">
            <div>
              <h3>Metroul cel mai apropiat</h3>
              <ol className="ct-metro apart">
                {g.transport.stations.map((m) => (
                  <li key={m.name}>
                    <b>{m.name}</b>
                    <span>{m.note}</span>
                  </li>
                ))}
              </ol>
              {g.transport.text && <p>{g.transport.text}</p>}
            </div>
            <div>
              <h3>Cât de departe este</h3>
              <Bars rows={g.transport.distances} unit="km" digits={1} />
              <p className="ct-src">Distanțe în linie dreaptă, măsurate {g.transport.from}. Pe drum sunt mai mari.</p>
            </div>
          </div>
        </>
      ),
    },
    {
      id: "zi-de-zi",
      menu: "Zi de zi",
      body: (
        <>
          <SectionTitle title="Viața de zi cu zi" />
          <div className="ct-daily">
            {g.daily.map((d) => (
              <div key={d.title}>
                <h3>{d.title}</h3>
                <ul>
                  {d.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="ct-note">
            <Lines
              text={[
                "Lista nu este completă.",
                "Circumscripția școlară depinde de adresă, așa că verific-o la Inspectoratul Școlar.",
              ]}
            />
          </p>
        </>
      ),
    },
    {
      id: "preturi",
      menu: "Prețuri",
      body: price ? (
        <>
          <SectionTitle
            title={`Cât costă o locuință ${g.inName}`}
            lead={`Prețul mediu cerut pentru apartamente este de ${ro(price.avg)} € pe metru pătrat util${change ? `, ${change}` : ""}.`}
          />
          <div className="ct-table" tabIndex={0} role="region" aria-label={`Prețuri cerute ${g.inName}`}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Tip</th>
                  <th scope="col">Preț mediu</th>
                  <th scope="col">Pe m² util</th>
                  <th scope="col">Interval obișnuit / m²</th>
                  <th scope="col">Oferte</th>
                </tr>
              </thead>
              <tbody>
                {price.rows.map((p) => (
                  <tr key={p.type}>
                    <th scope="row">{p.type}</th>
                    <td>{p.avg}</td>
                    <td>{p.sqm}</td>
                    <td>{p.range}</td>
                    <td>{p.n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="ct-two ct-charts">
            <div>
              <h3>Apartamente, preț cerut pe m²</h3>
              <Bars rows={price.history.map((h, i) => ({ ...h, hi: i === price.history.length - 1 }))} unit="€" />
            </div>
            <div>
              <h3>Față de zonele vecine</h3>
              <Bars rows={nearby} unit="€" />
            </div>
          </div>
          {priceNote}
        </>
      ) : (
        <>
          <SectionTitle
            title={`Prețurile din jurul zonei ${g.name}`}
            lead={`Nu există o medie publicată separat pentru ${g.name}. Zonele vecine dau o idee despre piață, preț cerut pe metru pătrat util pentru apartamente.`}
          />
          <Bars rows={nearby} unit="€" />
          {priceNote}
        </>
      ),
    }
  );

  if (g.projects)
    sections.push({
      id: "proiecte",
      menu: "Ce se schimbă",
      body: (
        <>
          <SectionTitle title="Ce se schimbă în zonă" lead={`Stadiul proiectelor, așa cum apărea în surse în ${updated.label}.`} />
          <ul className="ct-projects">
            {g.projects.map((p) => (
              <li key={p.title}>
                <div>
                  <h3>{p.title}</h3>
                  <small>{p.status}</small>
                </div>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </>
      ),
    });

  if (homes.length)
    sections.push({
      body: (
        <>
          <SectionTitle title={`Proprietăți din portofoliu ${g.inName}`} />
          <div className="grid grid-3">
            {homes.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </>
      ),
    });

  sections.push(
    {
      id: "vanzare",
      menu: "Dacă vinzi",
      body: (
        <>
          <SectionTitle title="Ce verifici înainte să vinzi aici" />
          <div className="ct-checks">
            {[...g.checks, ...taxChecks].map((c) => (
              <div key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
          <p className="ct-note">
            Informații generale, nu consultanță juridică sau fiscală. Pentru locuința ta, confirmă-le cu notarul.
          </p>
        </>
      ),
    },
    {
      id: "intrebari",
      menu: "Întrebări",
      body: (
        <>
          <SectionTitle title={`Întrebări frecvente despre ${g.name}`} />
          <div className="faq-lines">
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </>
      ),
    },
    {
      id: "contact",
      body: (
        <div className="split split-wide">
          <div>
            <SectionTitle title={`Ai o locuință ${g.inName}?`} />
            <p className="lead">
              Mediile de mai sus arată piața, nu prețul casei tale. Scrie-mi câteva detalii și îți răspund cu o primă
              evaluare.
            </p>
            <p>
              Vezi și <Link href="/servicii" className="ct-link">ce fac pentru proprietari</Link> sau{" "}
              <Link href="/experienta-de-vanzare" className="ct-link">cum decurge o vânzare</Link>.
            </p>
          </div>
          <div className="panel">
            <ContactForm />
          </div>
        </div>
      ),
    }
  );

  return (
    <div className="ct">
      <JsonLd
        data={[
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Acasă", path: "/" },
            { name: g.name, path: `/cartiere/${g.slug}` },
          ]),
        ]}
      />

      <section className={`page-hero with-stats${g.hero ? " ct-hero" : ""}`}>
        {g.hero && <img src={g.hero} alt="" fetchPriority="high" />}
        <div className="container">
          <h1>
            {g.name}, <em>ghidul zonei</em>
          </h1>
          <p>{g.tagline}</p>
        </div>
      </section>

      <div className="container">
        <ul className="ab-stats">
          {facts.map((f) => (
            <li key={f.label}>
              <b>{f.value}</b>
              <span>{f.label}</span>
              <small>{f.note}</small>
            </li>
          ))}
        </ul>
        <nav className="ct-toc" aria-label="Cuprins">
          {sections.map((s) => s.menu && (
            <a href={`#${s.id}`} key={s.id}>
              {s.menu}
            </a>
          ))}
        </nav>
      </div>

      {sections.map((s, i) => (
        <section className={i % 2 ? "section alt" : "section"} id={s.id} key={s.id ?? i}>
          <div className="container">{s.body}</div>
        </section>
      ))}

      <section className="ct-sources">
        <div className="container">
          <p>
            Actualizat în <time dateTime={updated.iso}>{updated.label}</time>.
          </p>
          <details>
            <summary>{credits.length ? "Surse și fotografii" : "Surse"}</summary>
            <ol>
              {[...g.sources, ...commonSources].map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
                </li>
              ))}
            </ol>
            {credits.length > 0 && (
              <>
                <p>Fotografii de pe Wikimedia Commons, decupate și micșorate:</p>
                <ul>
                  {credits.map(([path, c]) => (
                    <li key={path}>
                      <a href={c.href} target="_blank" rel="noreferrer">{c.what}</a>, {c.by},{" "}
                      <a href={c.licenseUrl} target="_blank" rel="noreferrer">{c.license}</a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </details>
        </div>
      </section>
    </div>
  );
}
