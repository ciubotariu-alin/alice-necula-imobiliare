# Ghidurile de cartier

Fiecare zonă din „Zonele mele” cu ghid are o pagină la `/cartiere/<slug>`. Acum, toate zonele au ghid. Una nouă rămâne doar în listă până i se scrie ghidul.

## Unde se află datele

| Ce | Fișier |
| --- | --- |
| Lista zonelor de pe prima pagină și din portofoliu (nume, poză, descriere) | `content/neighborhoods.json`, editabil din `/admin` → Cartiere |
| Textele unui ghid | `src/data/guides/<zona>.ts` |
| Prețuri, pentru toate zonele | `src/data/guides/prices.json` |
| Surse, proiecte și taxe comune, data actualizării | `src/data/guides/common.ts` |
| Autorii și licențele pozelor | `src/data/guides/photos.json` |
| Șablonul paginii | `src/components/HoodGuide.tsx` |
| Bucureștii Noi (pagină separată, cu video) | `src/app/cartiere/bucurestii-noi/page.tsx` și `src/data/bucurestiiNoi.ts` |

## Actualizarea prețurilor

1. Ia cifrele de pe `https://www.oferteimobiliare.ro/indici-imobiliare/bucuresti/<slug>`.
2. Schimbă în `prices.json`: `avg` (toate apartamentele, €/m² util), `offers`, `yoy` (variația anuală, `null` dacă lipsește), `rows`, `history` și `rent`.
3. Schimbă `updated` în `common.ts`. Textele „ianuarie 2027” din șablon se iau de acolo. Lead-ul, tabelul, graficele și întrebările despre preț se generează singure.
4. Caută `ianuarie 2027` și `ianuarie 2026` în `src/data/guides/`, `src/components/HoodGuide.tsx` și `src/data/bucurestiiNoi.ts`: câteva texte citează cifre de atunci.

La Victoriei, `avg`, `offers` și primul rând din tabel reunesc indicii `victoriei` și `p-ta-victoriei` (al doilea, din `p-ta-victoriei.json`), ca medie ponderată cu numărul de oferte. Restul rândurilor, istoricul și chiriile sunt doar din `victoriei`. Explicația de pe pagină e în `note`.

Floreasca, 1 Mai și Grivița au în `note` un avertisment: în ianuarie 2027, mediile difereau de Indicele Imobiliare.ro (Floreasca și 1 Mai mai mici, Grivița mai mare). Șterge-l dacă la actualizare sursele se apropie. Cifrele Imobiliare.ro sunt doar pentru comparație: termenii lor par să nu permită preluarea, iar intervalele din tabel sunt trepte comune mai multor cartiere.

Sub 20 de oferte, pagina avertizează singură că media este orientativă.

## Ce trebuie revăzut periodic

- Proiectele: M6, liniile de tramvai, Pasajul Victoriei, Podul Băneasa, piețele Sectorului 1, Vastint, Griro, Promenada Verde (Străulești).
- Taxele, în fiecare ianuarie (`taxChecks` din `common.ts`).

## Un ghid nou

1. Copiază un fișier din `src/data/guides/` și schimbă datele. Secțiunile fără surse se șterg: pagina nu le mai afișează.
2. Adaugă-l în `src/data/guides/index.ts` și slug-ul în `guides` din `src/data/neighborhoods.ts`. Sitemap-ul și linkurile se actualizează singure.
3. Pentru o poză de pe Wikimedia Commons, adaugă autorul și licența în `photos.json`.

## Reguli

- Nicio cifră fără sursă. Distanțele sunt în linie dreaptă, calculate din coordonate OpenStreetMap.
- Prețurile sunt cele cerute în anunțuri, nu de tranzacție.

## Ce lipsește, la 1 ianuarie 2027

- Pajura și Vatra Nouă nu au poză: nu am găsit una potrivită, cu licență liberă.
- Dămăroaia nu are poză în antet, doar în secțiunea de istorie.
- Vatra Nouă nu are preț mediu propriu și nici istorie documentată. Sisești nu are secțiune de istorie.
- Grivița și Străulești nu au preț pentru ianuarie 2026, deci nici variație anuală.
