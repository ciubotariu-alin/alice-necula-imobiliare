import type { Metadata } from "next";
import Link from "next/link";
import "@/styles/cartier.css";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import PropertyCard from "@/components/PropertyCard";
import SectionTitle from "@/components/SectionTitle";
import { listedProperties, soldProperties } from "@/data/properties";
import * as g from "@/data/bucurestiiNoi";
import { breadcrumbSchema, faqSchema } from "@/lib/seo";

const path = "/cartiere/bucurestii-noi";

export const metadata: Metadata = {
  title: "Bucureștii Noi: ghidul cartierului, prețuri și metrou",
  alternates: { canonical: path },
  description:
    "Ghidul cartierului Bucureștii Noi, Sector 1: prețurile din ianuarie 2027, cele patru stații de metrou, Parcul Bazilescu, școli și ce verifici înainte să vinzi.",
};

const ro = (n: number, digits = 0) =>
  n.toLocaleString("ro-RO", { minimumFractionDigits: digits, maximumFractionDigits: digits, useGrouping: "always" } as Intl.NumberFormatOptions);

/** Bare orizontale cu valoarea scrisă pe fiecare rând. */
function Bars({ rows, unit, digits }: { rows: { name: string; v: number; hi?: boolean }[]; unit: string; digits?: number }) {
  const max = Math.max(...rows.map((r) => r.v));
  return (
    <ul className="ct-bars">
      {rows.map((r) => (
        <li key={r.name} className={r.hi ? "hi" : undefined}>
          <span>{r.name}</span>
          <i aria-hidden="true">
            <i style={{ width: `${(r.v / max) * 100}%` }} />
          </i>
          <b>
            {ro(r.v, digits)} {unit}
          </b>
        </li>
      ))}
    </ul>
  );
}

export default function BucurestiiNoiPage() {
  // Apare doar când există proprietăți din cartier în /admin.
  const homes = [...listedProperties, ...soldProperties].filter(
    (p) => p.neighborhood === "bucurestii-noi" || /bucure[sș]tii noi/i.test(p.location)
  );

  return (
    <div className="ct">
      <JsonLd
        data={[
          faqSchema(g.faqs),
          breadcrumbSchema([
            { name: "Acasă", path: "/" },
            { name: "Bucureștii Noi", path },
          ]),
        ]}
      />

      <section className="page-hero with-stats ct-hero">
        <img src="/images/cartiere/bucurestii-noi-parc.webp" alt="" fetchPriority="high" />
        <div className="container">
          <h1>
            Bucureștii Noi, <em>ghidul cartierului</em>
          </h1>
          <p>
            Un cartier cu străzi drepte, case cu curte și un parc în mijloc, construit de la zero pe o moșie din
            nord-vestul Bucureștiului.
          </p>
        </div>
      </section>

      <div className="container">
        <ul className="ab-stats">
          {g.facts.map((f) => (
            <li key={f.label}>
              <b>{f.value}</b>
              <span>{f.label}</span>
              <small>{f.note}</small>
            </li>
          ))}
        </ul>
        <nav className="ct-toc" aria-label="Cuprins">
          <a href="#locuinte">Locuințe</a>
          <a href="#istorie">Istorie</a>
          <a href="#parc">Parcul</a>
          <a href="#transport">Transport</a>
          <a href="#zi-de-zi">Zi de zi</a>
          <a href="#preturi">Prețuri</a>
          <a href="#proiecte">Ce se schimbă</a>
          <a href="#vanzare">Dacă vinzi</a>
          <a href="#intrebari">Întrebări</a>
        </nav>
      </div>

      <section className="section">
        <div className="container ct-intro">
          <div>
            <SectionTitle title="Ce fel de cartier este Bucureștii Noi" />
            <p className="ct-text">
              Bucureștii Noi se află în Sectorul 1, de-a lungul bulevardului cu același nume, între Pajura,
              Dămăroaia și Străulești. La nord și est se oprește la Lacul Grivița.
            </p>
            <p className="ct-text">
              Este unul dintre puținele cartiere din București gândite pe un plan. Străzile se întâlnesc în unghi
              drept, iar în centru au fost păstrate de la început locuri pentru parc și biserică.
            </p>
          </div>
          <figure className="ct-video">
            {/* TikTok nu mai redă clipul în alte site-uri (verificat în ianuarie 2027), așa că îl deschidem la ei. */}
            <a href={g.video.url} target="_blank" rel="noreferrer" className="press-media" aria-label={`Vezi pe TikTok: ${g.video.title}`}>
              <img src={g.video.image} alt="" loading="lazy" />
              <span className="press-play" />
            </a>
            <figcaption>Alice povestește cum a apărut cartierul. Clipul se deschide pe TikTok.</figcaption>
          </figure>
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
      </section>

      <section className="section alt" id="locuinte">
        <div className="container">
          <SectionTitle
            title="Ce locuințe găsești aici"
            lead="Cartierul s-a construit în etape, iar etapele se văd și azi, de la o stradă la alta."
          />
          <div className="grid grid-3">
            {g.housing.map((h) => (
              <article className="ct-card" key={h.title}>
                <img src={h.image} alt={h.alt} loading="lazy" />
                <small>{h.period}</small>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </article>
            ))}
          </div>
          <p className="ct-note">
            În ultimii ani s-a construit mult și între casele vechi. În ianuarie 2027, 27 din cele 45 de apartamente
            scoase la vânzare erau în clădiri din 2010 sau mai noi.
          </p>
        </div>
      </section>

      <section className="section" id="istorie">
        <div className="container ct-two ct-history">
          <div>
            <SectionTitle title="O moșie devenită cartier" />
            <ol className="ct-timeline">
              {g.timeline.map((t) => (
                <li key={t.year}>
                  <b>{t.year}</b>
                  <p>{t.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <figure>
            <img
              src="/images/cartiere/bucurestii-noi-biserica.webp"
              alt="Biserica Bazilescu, cu fațadă roșie și albă și trei turle"
              loading="lazy"
            />
            <figcaption>Biserica Bazilescu, Bd. Bucureștii Noi 116, peste drum de parc</figcaption>
          </figure>
        </div>
      </section>

      <section className="section alt" id="parc">
        <div className="container ct-two">
          <figure>
            <img
              src="/images/cartiere/bucurestii-noi-teatru.webp"
              alt="Teatrul de Vară din Parcul Bazilescu, cu coloane și arcade"
              loading="lazy"
            />
            <figcaption>Teatrul de Vară în aprilie 2023</figcaption>
          </figure>
          <div>
            <SectionTitle title="Parcul Bazilescu" />
            <p className="ct-text">
              Parcul are circa 13 hectare, dintre care aproape 9 sunt spațiu verde, cu 3.041 de arbori. Câțiva sunt
              rămași din vechii Codri ai Vlăsiei. Găsești teren de sport, două locuri de joacă și trei zone pentru
              câini.
            </p>
            <p className="ct-text">
              În mijloc se află Teatrul de Vară, un amfiteatru de circa 2.000 de locuri, proiectat de Paul Emil
              Miclescu și inaugurat în 1953. Este închis de mulți ani și se află în reabilitare.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="transport">
        <div className="container">
          <SectionTitle
            title="Metrou, tramvai și distanțe"
            lead="Magistrala M4 urmează bulevardul și duce direct la Gara de Nord, la cinci stații de Parc Bazilescu."
          />
          <div className="ct-two">
            <div>
              <h3>Stațiile de metrou</h3>
              <ol className="ct-metro">
                {g.metro.map((m) => (
                  <li key={m.name}>
                    <b>{m.name}</b>
                    <span>{m.note}</span>
                  </li>
                ))}
              </ol>
              <p>
                La suprafață, autobuzul 331 leagă Dămăroaia de Piața Romană. Tramvaiul 53 circulă pe un traseu
                scurtat, cât timp se refac șinele.
              </p>
            </div>
            <div>
              <h3>Cât de departe este</h3>
              <Bars rows={g.distances} unit="km" digits={1} />
              <p className="ct-src">Distanțe în linie dreaptă de la stația Parc Bazilescu. Pe drum sunt mai mari.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt" id="zi-de-zi">
        <div className="container">
          <SectionTitle title="Școli, cumpărături, viața de zi cu zi" />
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
            Lista nu este completă. Circumscripția școlară depinde de adresă, așa că verific-o la Inspectoratul Școlar.
          </p>
        </div>
      </section>

      <section className="section" id="preturi">
        <div className="container">
          <SectionTitle
            title="Cât costă o locuință în Bucureștii Noi"
            lead="În ultimul an, prețul cerut pe metru pătrat a stat pe loc. Față de ianuarie 2024 este mai mare cu circa 22%."
          />
          <div className="ct-table" tabIndex={0} role="region" aria-label="Prețuri cerute în Bucureștii Noi">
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
                {g.prices.map((p) => (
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
              <Bars rows={g.priceHistory} unit="€" />
            </div>
            <div>
              <h3>Față de cartierele vecine</h3>
              <Bars rows={g.nearby} unit="€" />
            </div>
          </div>
          <p className="ct-src">
            Conform oferteimobiliare.ro, ianuarie 2027. Sunt prețuri cerute în anunțuri, nu prețuri de tranzacție.
            Prețul final este de obicei mai mic. Cu puține oferte pe fiecare tip, mediile se pot mișca mult de la o
            lună la alta.
          </p>
        </div>
      </section>

      <section className="section alt" id="proiecte">
        <div className="container">
          <SectionTitle
            title="Ce se schimbă în cartier"
            lead={`Stadiul lucrărilor publice, așa cum apărea în surse în ${g.updated.label}.`}
          />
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
        </div>
      </section>

      {homes.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionTitle title="Proprietăți din Bucureștii Noi" />
            <div className="grid grid-3">
              {homes.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section" id="vanzare">
        <div className="container">
          <SectionTitle title="Ce verifici înainte să vinzi aici" />
          <div className="ct-checks">
            {g.sellerChecks.map((c) => (
              <div key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
          <p className="ct-note">
            Informații generale, nu consultanță juridică sau fiscală. Pentru locuința ta, confirmă-le cu notarul.
          </p>
        </div>
      </section>

      <section className="section alt" id="intrebari">
        <div className="container">
          <SectionTitle title="Întrebări frecvente despre Bucureștii Noi" />
          <div className="faq-lines">
            {g.faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="contact">
        <div className="container">
          <div className="split split-wide">
            <div>
              <SectionTitle title="Ai o locuință în Bucureștii Noi?" />
              <p className="lead">
                Mediile de mai sus arată piața, nu prețul casei tale. Scrie-mi câteva detalii și îți răspund cu o
                primă evaluare.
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
        </div>
      </section>

      <section className="ct-sources">
        <div className="container">
          <p>
            Actualizat în <time dateTime={g.updated.iso}>{g.updated.label}</time>.
          </p>
          <details>
            <summary>Surse și fotografii</summary>
            <ol>
              {g.sources.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
                </li>
              ))}
            </ol>
            <p>Fotografii de pe Wikimedia Commons, decupate și micșorate:</p>
            <ul>
              {g.photoCredits.map((c) => (
                <li key={c.href}>
                  <a href={c.href} target="_blank" rel="noreferrer">{c.what}</a>, {c.by},{" "}
                  {c.license.startsWith("CC") ? (
                    <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.ro" target="_blank" rel="noreferrer">{c.license}</a>
                  ) : (
                    c.license
                  )}
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>
    </div>
  );
}
