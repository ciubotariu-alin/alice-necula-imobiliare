import data from "../../content/properties.json";
import soldData from "../../content/sold.json";

export type Property = {
  id: string;
  title: string;
  location: string;
  neighborhood?: string;
  price?: string;
  rooms: number;
  baths: number;
  surface: number; // mp
  status: "de-vanzare" | "rezervat" | "vandut";
  exclusive: boolean;
  zeroCommission: boolean;
  image?: string;
};

// Editabile din /admin: „Proprietăți active” (properties.json) și „Proprietăți vândute” (sold.json).
const active = data.items as unknown as Property[];
const sold = soldData.items as unknown as Omit<Property, "id" | "status" | "zeroCommission">[];

export const listedProperties: Property[] = active.filter((p) => p.status !== "vandut");
// O proprietate activă trecută pe „Vândut” apare și ea la vândute, după cele adăugate de mână.
export const soldProperties: Property[] = [
  ...sold.map((p, i) => ({ ...p, id: `vanduta-${i}`, status: "vandut" as const, zeroCommission: false })),
  ...active.filter((p) => p.status === "vandut"),
];

// „Piața Victoriei” și „P-ța Victoriei” țin de zona Victoriei.
const plain = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/, (piata|p-ta) /g, ", ");

/** Proprietățile unei zone, active și vândute. Contează zona aleasă în /admin; dacă lipsește, sfârșitul locației. */
export const propertiesIn = (slug: string, name: string) =>
  [...listedProperties, ...soldProperties].filter((p) =>
    p.neighborhood ? p.neighborhood === slug : plain(p.location).endsWith(`, ${plain(name)}`)
  );
