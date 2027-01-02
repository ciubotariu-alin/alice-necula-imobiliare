import { aviatiei } from "./aviatiei";
import { baneasa } from "./baneasa";
import { damaroaia } from "./damaroaia";
import { domenii } from "./domenii";
import { floreasca } from "./floreasca";
import { grivita } from "./grivita";
import { pajura } from "./pajura";
import { sisesti } from "./sisesti";
import { straulesti } from "./straulesti";
import type { Guide } from "./types";
import { unuMai } from "./unu-mai";
import { vatraNoua } from "./vatra-noua";
import { victoriei } from "./victoriei";

// Ghidurile construite cu șablonul comun. La unul nou, adaugă-l și în `guides` din ../neighborhoods.ts.
export const guides: Guide[] = [
  aviatiei, baneasa, damaroaia, domenii, floreasca, grivita, pajura, sisesti, straulesti, unuMai, vatraNoua, victoriei,
];
