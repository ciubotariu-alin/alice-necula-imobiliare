"use client";

import { useEffect, useState } from "react";

const places = [
  { name: "București", zone: "Europe/Bucharest" },
  { name: "Londra", zone: "Europe/London" },
  { name: "Madrid", zone: "Europe/Madrid" },
  { name: "Berlin", zone: "Europe/Berlin" },
  { name: "Dubai", zone: "Asia/Dubai" },
  { name: "New York", zone: "America/New_York" },
];

/** Ora de acum în orașele de unde sună proprietarii. Apare după încărcare, ca serverul să nu trimită o oră veche. */
export default function WorldClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  return (
    <ul className="ld-clock" aria-label="Ora de acum">
      {places.map((p) => (
        <li key={p.name}>
          <b>{now ? now.toLocaleTimeString("ro-RO", { timeZone: p.zone, hour: "2-digit", minute: "2-digit" }) : "--:--"}</b>
          <span>{p.name}</span>
        </li>
      ))}
    </ul>
  );
}
