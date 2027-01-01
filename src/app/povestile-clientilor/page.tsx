import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Poveștile clienților",
  alternates: { canonical: "/povestile-clientilor" },
  description: "Vânzări din zona de nord a Bucureștiului, povestite de la prima conversație până la predarea cheilor.",
};

export default function PovestiPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="pill" style={{ marginBottom: 16 }}>Despre</div>
          <h1>Poveștile clienților</h1>
          <p>În spatele fiecărei vânzări sunt niște oameni care merg mai departe.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Link href="/povestile-clientilor/studiu-de-caz-primaverii" className="story-card">
            <small>Studiu de caz</small>
            <h2>O casă din Primăverii își spune povestea</h2>
            <p>Șase capitole, de la prima conversație până la cheie, povestite chiar de casă.</p>
            <span className="story-card-more">Citește povestea →</span>
          </Link>
          <div style={{ marginTop: 40, textAlign: "center" }}>
            <Link href="/recenzii" className="btn btn-primary">Citește recenziile</Link>
          </div>
        </div>
      </section>
    </>
  );
}
