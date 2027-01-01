# De testat: proiect privat pe GitHub

Stare: amânat, netestat (verificat doar din documentație și setări, 1 ianuarie 2027).

Vrem ca proiectul `alice-necula-imobiliare` să devină privat, fără să se oprească publicarea pe Vercel sau panoul `/admin`.

## Ce știm

- Site-ul deja publicat rămâne online, indiferent de vizibilitatea proiectului.
- Conectarea din `/admin` cere dreptul GitHub `repo` (`src/app/api/auth/route.ts`), care acoperă și proiectele private. Importul din link folosește aceeași conectare.
- Pe planul Vercel Hobby, la un proiect privat se publică doar commiturile al căror autor este proprietarul contului Vercel: https://vercel.com/docs/git#deploying-private-git-repositories
- Commiturile de până acum îl au ca autor pe `ciubotariu-alin`.
- Hobby este destinat proiectelor necomerciale; pentru site-ul unei afaceri poate fi nevoie de Pro: https://vercel.com/docs/limits/fair-use-guidelines

## Ce nu știm

- Ce plan are contul Vercel și dacă GitHub-ul legat la el este chiar `ciubotariu-alin`.
- Dacă semnătura `Co-Authored-By` din commituri poate bloca publicarea. Există o bănuială pe forumul Vercel, fără confirmare.

## Pași

1. În Vercel, Account Settings → Authentication: contul GitHub legat trebuie să fie `ciubotariu-alin`.
2. În GitHub, Settings → General → Danger Zone → Change visibility → Private.
3. O modificare mică prin PR: verificarea Vercel trebuie să fie verde și la PR, și după merge.
4. În `/admin`: ieșire din cont, conectare, o salvare de text, o poză urcată și un import din link. Pozele existente trebuie să se vadă în panou.
5. După fiecare salvare, modificarea trebuie să apară pe site în câteva minute.

## Dacă publicarea este blocată

Site-ul rămâne la ultima versiune publicată. Refă proiectul public sau treci contul Vercel pe Pro, apoi publică din nou.
