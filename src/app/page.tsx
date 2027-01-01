import Link from "next/link";
import { site } from "@/data/site";
import { neighborhoods } from "@/data/neighborhoods";
import { listedProperties, soldProperties } from "@/data/properties";
import { socialIcons, IconHouse } from "@/components/icons";
import Placeholder from "@/components/Placeholder";
import videosData from "../../content/videos.json";
import media from "../../content/media.json";
import { videoEmbed } from "@/lib/embed";
import SectionTitle from "@/components/SectionTitle";
import PropertyCard from "@/components/PropertyCard";
import Reviews from "@/components/Reviews";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import { faqs } from "@/data/faq";
import { faqSchema } from "@/lib/seo";

const features = [
  { title: "Experiența clientului", sub: "Cum lucrăm împreună", href: "/experienta-de-vanzare", variant: "navy" as const, img: media.featureExperienta },
  { title: "Proprietăți", sub: "Listate exclusiv", href: "/portofoliu", variant: "default" as const, img: media.featureProprietati },
  { title: "Amarant & cuișoare", sub: "Blog · chestii imobiliare", href: "/blog", variant: "accent" as const, img: media.featureBlog },
];

// Un video fără link valid în CMS nu apare pe site.
const videos = videosData.items.flatMap((v) => {
  const embed = videoEmbed(v.url);
  return embed ? [{ ...v, embed }] : [];
});

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      {/* Tonul pozei (dark/light) vine din next.config.mjs și decide culoarea textului. */}
      <section
        className="hero"
        data-top={process.env.HERO_TONE_TOP}
        data-wide={process.env.HERO_TONE_WIDE}
        data-narrow={process.env.HERO_TONE_NARROW}
      >
        <img src={media.hero} alt={`${site.name}, ${site.role.toLowerCase()}`} className="hero-photo" fetchPriority="high" />
        <div className="hero-text">
          <div className="hero-inner">
            <h1 className="hero-title">
              <span>Scoatem casa </span>
              <span>în piață. Pe tine, </span>
              <span>din toată agitația.</span>
            </h1>
            <p className="hero-lead">
              Ai decis să vinzi. Câți oameni ai vrea să afle că îți vinzi casa? Și câți dintre ei ai
              vrea să aibă numărul tău de telefon?
            </p>
            <div className="hero-socials">
              {site.socials.map((s) => {
                const Icon = socialIcons[s.icon];
                return (
                  <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noreferrer">
                    {Icon && <Icon />}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* INTRO + FEATURES */}
      <section className="section">
        <div className="container">
          <div className="intro">
            <h2 className="intro-title">
              <span>Cu mine vorbește piața. </span>
              <span>Cu tine vorbesc eu.</span>
            </h2>
            <div className="intro-text">
              <p className="intro-lead">
                Cred că, atunci când îți scoți casa la vânzare, <span className="nowrap">n-ar</span>{" "}
                trebui să-ți dai și viața peste cap.
              </p>
              <p>
                De aceea am creat serviciul de vânzare prin reprezentant personal. Preiau relația ta cu
                întreaga piață imobiliară, astfel încât să poți beneficia de oportunitățile acesteia
                fără să fii obligat să gestionezi personal complexitatea ei.
              </p>
              <p>
                Nu trebuie să administrezi activitatea zilnică a vânzării. Accesul la tine, la
                locuință și la informațiile sale este gestionat profesional, în timp ce păstrezi
                autoritatea asupra condițiilor comerciale și primești recomandări argumentate pentru
                decizii informate.
              </p>
              <Link href="/despre" className="btn btn-primary">
                Despre Alice
              </Link>
            </div>
          </div>
          <div className="grid grid-3">
            {features.map((f) => (
              <Link href={f.href} key={f.title} className="feature-card">
                {f.img ? (
                  <>
                    <img src={f.img} alt="" className="feature-photo" />
                    <span className="feature-shade" />
                  </>
                ) : (
                  <Placeholder variant={f.variant} showIcon={false} />
                )}
                <div className="fc-body">
                  <small>{f.sub}</small>
                  <h3>{f.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SPLIT */}
      <section className="section alt">
        <div className="container">
          <div className="split">
            <img src={media.aliceHome} alt="Alice Necula, agent imobiliar" className="split-photo" />
            <div className="about-text">
              <SectionTitle
                eyebrow="Despre mine"
                title="Construiesc relații, nu doar tranzacții"
              />
              <p>
                Greu de găsit un agent imobiliar mai receptiv și mai dedicat în slujba
                clienților săi. Abordând strategic un mod de lucru exclusiv, bazat pe
                seriozitate, încredere și o bună cunoaștere a pieței și a practicilor
                imobiliare, și având o carieră de peste {site.yearsExperience} ani, Alice a
                acumulat o experiență semnificativă în domeniul tranzacțiilor imobiliare pe
                segmentul rezidențial.
              </p>
              <p>
                Expertiza profesională a lui Alice oferă vânzătorilor din zona de nord a
                Bucureștiului un avantaj distinct în această piață competitivă.
              </p>
              <Link href="/contact" className="btn btn-primary" style={{ marginTop: 8 }}>
                Contact
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* VIDEOS */}
      <section className="section navy">
        <div className="container">
          <SectionTitle
            eyebrow="Video"
            title="Rezultatele încep cu valorile"
            center
          />
          <div className="video-grid">
            {videos.map((v) => (
              <div className="video-card" key={v.label}>
                <div className={`video-embed${v.embed.portrait ? " portrait" : ""}`}>
                  <iframe
                    src={v.embed.src}
                    title={v.label}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="vc-label">{v.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section">
        <div className="container">
          <div className="center head-block">
            <h2 className="section-title">
              Folosește avantajul <em>{site.name}</em> pentru tranzacția ta
            </h2>
            <p className="lead" style={{ fontStyle: "italic" }}>
              Încredere confirmată de clienți reali.
            </p>
          </div>
          <Reviews />
        </div>
      </section>

      {/* LISTED PROPERTIES */}
      <section className="section alt">
        <div className="container">
          <SectionTitle
            eyebrow="Proprietăți"
            title="Proprietăți listate exclusiv"
            lead="O selecție din proprietățile rezidențiale pe care le reprezint în acest moment."
          />
          <div className="grid grid-3">
            {listedProperties.slice(0, 3).map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
          <div style={{ marginTop: 28 }}>
            <Link href="/portofoliu" className="btn btn-primary">
              Vezi toate proprietățile
            </Link>
          </div>
        </div>
      </section>

      {/* NEIGHBORHOODS */}
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Zonele mele"
            title="Cunosc cartierele, nu doar harta"
            lead="Lucrez consecvent proprietăți rezidențiale, apartamente și case, în zona de nord a sectorului 1, unde prețul corect și un cumpărător potrivit depind de detalii pe care specialistul zonei chiar le știe."
          />
          <div className="grid grid-4">
            {neighborhoods.map((h) => (
              <Link href={`/portofoliu#${h.slug}`} key={h.slug} className="hood-card">
                {h.image ? (
                  <img src={h.image} alt="" className="hood-photo" />
                ) : (
                  <div className="ph">
                    <IconHouse style={{ width: 30, height: 30, opacity: 0.5 }} />
                  </div>
                )}
                <span className="hood-name">{h.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SOLD PROPERTIES */}
      <section className="section alt">
        <div className="container">
          <SectionTitle
            eyebrow="Rezultate"
            title="Proprietăți vândute"
            lead="Tranzacții finalizate cu succes, în interesul vânzătorilor pe care i-am reprezentat."
          />
          <div className="grid grid-3">
            {soldProperties.slice(0, 3).map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
          {soldProperties.length > 3 && (
            <div style={{ marginTop: 28 }}>
              <Link href="/portofoliu/vandute" className="btn btn-primary">
                Vezi toate vânzările
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <JsonLd data={faqSchema(faqs)} />
          <div className="center head-block">
            <SectionTitle
              eyebrow="Întrebări frecvente"
              title="Ce vor să știe vânzătorii"
              center
            />
          </div>
          <div className="faq-lines narrow">
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / CONTACT */}
      <section className="section alt" id="evaluare">
        <div className="container">
          <div className="split split-wide">
            <div>
              <SectionTitle
                eyebrow="Evaluare gratuită"
                title={<>Cât valorează casa ta în 2027?</>}
              />
              <p className="lead">Vânzarea începe cu o conversație.</p>
              <p>
                Completează formularul și îți răspund cu o primă evaluare și cu pașii
                concreți pentru o vânzare corectă, în condițiile tale.
              </p>
              <ul className="check-list" style={{ marginTop: 18 }}>
                <li>Evaluare bazată pe date reale de piață</li>
                <li>Strategie de preț personalizată</li>
                <li>Reprezentare exclusivă, fără conflict de interese</li>
              </ul>
            </div>
            <div className="panel">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
