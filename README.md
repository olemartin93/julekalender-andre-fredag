# 🎄 Julegåten – digitale escaperooms

Femten julegåter / digitale escaperooms for team på 3–5 personer, laget som en ren statisk nettside
for GitHub Pages. Hovedsakelig laget for laptop, men fungerer også på mobil.

Flere av rommene bruker [CyberChef](https://gchq.github.io/CyberChef/) – «kokkens» nettverktøy
for koding og dekoding (Base64, hex, gzip, XOR, JWT …).

**Lette rom** (⭐, ca. 15–25 min, ingen utviklerverktøy):

| Rom | Tema | Låser | Ferdigheter |
| --- | --- | --- | --- |
| 🍪 **Pepperkakebakeriet** | Lærlingen har låst hele bakeriet | 3 | Kodelås-logikk, emoji-likninger (regnerekkefølge), logikkrutenett |
| 🎠 **Julemarkedet** | Karusellen står stille og kassa er låst | 3 | Ordsøk, mini-sudoku, rekkefølge-logikk |
| 💌 **Det digitale julekortet** | Et julekort har blitt til rare tegn | 3 | CyberChef: Base64, hex (UTF-8), ROT13 + en gåte |
| 🍽️ **Julebordet** | Kryptisk invitasjon og hemmelig nisse uten lapper | 3 | CyberChef: URL-dekoding, desimale bytes; ring-logikk |

**Middels rom** (⭐⭐, ca. 25–45 min):

| Rom | Tema | Låser | Ferdigheter |
| --- | --- | --- | --- |
| 📮 **Nissens postkontor** | Brevene til nissen har havnet i kaos | 3 | Akrostikon, flytskjema med grensetilfeller, Euler-sti |
| 📧 **Grinchens lekkede e-post** | Tre e-poster med hemmelige vedlegg | 3 | CyberChef: MIME/Base64, Base64 + Gunzip, XOR med én byte |
| 🤖 **Gavelageret** | Lagerroboten er omprogrammert | 3 | Robotprogrammer med løkker, EAN-13-kontrollsiffer, CyberChef: Base32 |

**Vanskelige rom** (⭐⭐⭐/⭐⭐⭐⭐, ca. 35–60 min):

| Rom | Tema | Låser | Ferdigheter |
| --- | --- | --- | --- |
| 💻 **Grinchens bakdør** | Grinchen har hacket nissens gaveserver | 5 | Kildekode, nettleserkonsoll, XOR/Vigenère, Einstein-gåte, JS-indeksering |
| 🦌 **Reinsdyr-logistikk** | Sledesentralen har krasjet | 4 | Morse, korteste vei, logikkrutenett, ryggsekkproblemet |
| 🕵️ **Mysteriet på verkstedet** | Hvem saboterte pakkebåndet? | 3 | Sannsiger/løgner-logikk, Nettverk-fanen, symbolchiffer |
| 🏔️ **Ekspedisjonen** | Hent stjerna fra Grinchfjellet | 4 | Bro-og-lykt, kannegåte, spillteori (Nim), bokstavregning |
| 💡 **Lysfabrikken** | Julelysfabrikken er i nødmodus | 4 | Binærtall, logiske porter, nonogram, «lys av»-puslespill |
| 📜 **Nissens hemmelige arkiv** | Arkivaren tok med seg nøklene | 4 | Skytale, Polybius-kvadrat, bokstavsudoku, bokchiffer |
| 🔐 **Nissens kryptolab** | Grinchen har vært i kryptolaben | 4 | Cookie + JWT, flerlags koding, affint chiffer (kjent klartekst), SHA-256 med ordliste |
| 🗝️ **Grinchens RSA-hvelv** | Gavene er låst inne med RSA | 4 | RSA: privat nøkkel, faktorisering av liten n, e = 3 uten padding, Fermat-faktorisering |

- Svarene sjekkes mot **PBKDF2-SHA256-hasher** (100 000 runder, saltet per lås), så de kan ikke leses
  ut av kildekoden – og korte tallsvar er tunge å brute-force.
- **Skjult spillmester-meny:** skriv `hohoho` på en side, eller legg til `#spillmester` i adressen.
- Tidtaker, hint (koster +2 min) og økende ventetid ved feil svar.
- Fasit og løsningsforklaring: se [`FASIT.md`](FASIT.md) (publiseres ikke på nettsiden).

## Kjør lokalt

```bash
npm run serve        # http://127.0.0.1:8080
```

Ingen byggesteg eller avhengigheter trengs for selve siden – alt ligger i `site/`.

## Tester

```bash
npm install                          # installerer Playwright
npx playwright install chromium      # første gang
npm test                             # enhetstester + ende-til-ende
```

- `tests/answers.test.mjs` – fasiten åpner hver lås, svar-normalisering, ingen svar i klartekst på siden.
- `tests/puzzles.test.mjs` – beviser at hver gåte har **nøyaktig én løsning** (løsere for zebra-gåter,
  korteste rute, ryggsekk, sannsiger/løgner, dørlogg, chiffer, kodelås, sudoku, nonogram, bro-og-lykt,
  kannegåte, Nim, bokstavregning, Euler-sti og «lys av»), og at «fellene» faktisk gir feil svar.
- `tests/e2e.test.mjs` – spiller gjennom alle rommene i Chromium, tester konsoll-API, simulatorene,
  spillmester-meny, hint, ventetid og at mobilvisningen ikke scroller sidelengs.

## Publisering på GitHub Pages

1. Gå til **Settings → Pages** i repoet og velg **Source: GitHub Actions**.
2. Push til `main`. Workflowen `.github/workflows/pages.yml` kjører testene og publiserer kun `site/`-mappen.

> Tips: Siden fasiten ligger i `tests/fasit.mjs`, bør repoet være **privat** hvis deltakerne kan finne
> det. (Pages fra private repoer krever GitHub Pro/Team.) Alternativt kan du flytte fasiten ut av repoet.

## Endre gåtene

1. Rediger innholdet i `site/romX/data.js` og svaret i `tests/fasit.mjs`.
2. `npm run hash` oppdaterer hashene automatisk.
3. `npm test` sjekker at alt fortsatt henger sammen.

Nytt rom: lag `site/romN/` (kopier et eksisterende rom), legg det til i `rooms` i `site/js/gm.js`,
på forsiden og i `tests/fasit.mjs`, og skriv en test i `tests/puzzles.test.mjs` som beviser at gåtene er entydige.

## Struktur

```
site/                 ← publiseres
  index.html          forside
  css/style.css       felles stil
  js/engine.js        låser, hint, tidtaker, finale
  js/crypto.js        normalisering + PBKDF2-hashing
  js/gm.js            skjult spillmester-meny
  js/storage.js       fremdrift i localStorage
  js/ui.js            felles byggeklosser (ledetrådliste, kladdetabell, kodeblokk, CyberChef-lenke)
  romX/index.html     rommet
  romX/data.js        gåtedata + hasher (ingen DOM – testbart)
  romX/rom.js         visning og interaksjon
scripts/              hash.mjs, serve.mjs
tests/                fasit, løsere og tester
```
