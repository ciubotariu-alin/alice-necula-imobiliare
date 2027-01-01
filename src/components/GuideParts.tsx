export const ro = (n: number, digits = 0) =>
  n.toLocaleString("ro-RO", { minimumFractionDigits: digits, maximumFractionDigits: digits, useGrouping: "always" } as Intl.NumberFormatOptions);

/** Un text lat, cu fiecare propoziție pe rândul ei. */
export function Lines({ text }: { text: string[] }) {
  return text.map((t) => (
    <span className="ct-line" key={t}>
      {t}{" "}
    </span>
  ));
}

/** Bare orizontale cu valoarea scrisă pe fiecare rând. */
export function Bars({ rows, unit, digits }: { rows: { name: string; v: number; hi?: boolean }[]; unit: string; digits?: number }) {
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
