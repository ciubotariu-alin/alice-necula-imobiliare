import type { ReactNode } from "react";
import ContactForm from "@/components/ContactForm";
import { remoteFaqs, remoteNote, remoteSources } from "@/data/remote";
import { site } from "@/data/site";

/** Titlu de secțiune ca pe pagina „Despre”: etichetă cu linie, apoi titlu cu partea a doua în italic. */
export function Title({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <span className="ab-label">{label}</span>
      <h2>{children}</h2>
    </>
  );
}

type FaqProps = {
  title?: ReactNode;
  faqs?: { q: string; a: string }[];
  sources?: { label: string; href: string }[];
  updated?: string;
};

/** Fără proprietăți, arată întrebările paginii /la-distanta. */
export function RemoteFaq({
  title = <>Bine de știut <em>când ești în altă țară</em></>,
  faqs = remoteFaqs,
  sources = remoteSources,
  updated,
}: FaqProps) {
  return (
    <div className="container ab-narrow">
      <Title label="Întrebări">{title}</Title>
      <div className="faq-lines">
        {faqs.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
      <p className="ld-note">{remoteNote}{updated && ` Verificat în ${updated}.`}</p>
      {sources.length > 0 && (
        <p className="ld-note">
          Surse:{" "}
          {sources.map((s, i) => (
            <span key={s.href}>
              {i > 0 && "; "}
              <a href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
            </span>
          ))}
          .
        </p>
      )}
    </div>
  );
}

export function RemoteContact({ title, text }: { title: ReactNode; text: string }) {
  return (
    <section className="section navy" id="contact">
      <div className="container ab-contact">
        <div>
          <Title label="Primul pas">{title}</Title>
          <p>{text}</p>
          <a href={site.phoneHref} className="ab-phone">+4{site.phone}</a>
        </div>
        <div className="panel">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
