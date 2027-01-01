import { site } from "@/data/site";

/** Cele patru cifre despre Alice, așezate peste marginea de jos a secțiunii negre. */
export default function Stats({ rating, total }: { rating: number; total: number }) {
  const stats = [
    { value: `${site.yearsExperience}+`, label: "ani de experiență", note: "în imobiliare, din 2014" },
    { value: "16 M€+", label: "volum tranzacționat", note: `din ${site.sinceYear}` },
    { value: `${rating.toFixed(1)}★`, label: `${total} recenzii Google`, note: "de la clienți reali" },
    { value: "100%", label: "reprezentare exclusivă", note: "doar pentru vânzători" },
  ];
  return (
    <ul className="ab-stats">
      {stats.map((s) => (
        <li key={s.label}>
          <b>{s.value}</b>
          <span>{s.label}</span>
          <small>{s.note}</small>
        </li>
      ))}
    </ul>
  );
}
