import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Pagina nu există</h1>
          <p>Poate s-a mutat sau adresa are o greșeală.</p>
        </div>
      </section>
      <section className="section">
        <div className="container center">
          <Link href="/" className="btn btn-primary">Înapoi la prima pagină</Link>
        </div>
      </section>
    </>
  );
}
