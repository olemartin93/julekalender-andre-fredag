# 🎄 Julegåten – digitale escaperooms

En **julekalender med 24 luker** – hver luke er et digitalt escaperom for team på 3–5 personer. Laget som
en ren statisk nettside for GitHub Pages. Hovedsakelig laget for laptop, men fungerer også på mobil.

Flere av rommene bruker [CyberChef](https://gchq.github.io/CyberChef/) – «kokkens» nettverktøy
for koding og dekoding (Base64, hex, gzip, XOR, JWT, Enigma …).

## Kalenderen

- Forsiden viser 24 luker i blandet rekkefølge. **Luke N åpner seg N. desember** (lokal tid, året står i
  `CALENDAR_YEAR` i `site/js/calendar.js`). Etter 24. desember er alle åpne; før 1. desember er alle lukket.
- Lukkede luker har en folie som kan **skrapes av** (mus eller finger), eller åpnes med knappen
  «Åpne luka» / Enter. Skrapte luker huskes i nettleseren.
- Luker der laget allerede har løst låser, vises alltid som åpne, med ✅ eller 🔓 x/y.
- «Nullstill alt» i spillmester-menyen nullstiller også skrapte luker.

| Luke | Rom | Nivå | Låser | Ferdigheter |
| --- | --- | --- | --- | --- |
| 1 | 💻 **Grinchens bakdør** | ⭐⭐⭐ | 5 | Kildekode, nettleserkonsoll, XOR/Vigenère, Einstein-gåte, JS-indeksering |
| 2 | 🦌 **Reinsdyr-logistikk** | ⭐⭐⭐ | 4 | Morse, korteste vei, logikkrutenett, ryggsekkproblemet |
| 3 | 🕵️ **Mysteriet på verkstedet** | ⭐⭐⭐ | 3 | Sannsiger/løgner-logikk, Nettverk-fanen, symbolchiffer |
| 4 | 🍪 **Pepperkakebakeriet** | ⭐ | 3 | Kodelås-logikk, emoji-likninger, logikkrutenett |
| 5 | 📮 **Nissens postkontor** | ⭐⭐ | 3 | Akrostikon, flytskjema med grensetilfeller, Euler-sti |
| 6 | 🎠 **Julemarkedet** | ⭐ | 3 | Ordsøk, mini-sudoku, rekkefølge-logikk |
| 7 | 🏔️ **Ekspedisjonen** | ⭐⭐⭐ | 4 | Bro-og-lykt, kannegåte, spillteori (Nim), bokstavregning |
| 8 | 💡 **Lysfabrikken** | ⭐⭐⭐ | 4 | Binærtall, logiske porter, nonogram, «lys av»-puslespill |
| 9 | 📜 **Nissens hemmelige arkiv** | ⭐⭐⭐ | 4 | Skytale, Polybius-kvadrat, bokstavsudoku, bokchiffer |
| 10 | 💌 **Det digitale julekortet** | ⭐ | 3 | CyberChef: Base64, hex (UTF-8), ROT13 + en gåte |
| 11 | 🍽️ **Julebordet** | ⭐ | 3 | CyberChef: URL-dekoding, desimale bytes; ring-logikk |
| 12 | 📧 **Grinchens lekkede e-post** | ⭐⭐ | 3 | CyberChef: MIME/Base64, Base64 + Gunzip, XOR med én byte |
| 13 | 🤖 **Gavelageret** | ⭐⭐ | 3 | Robotprogrammer med løkker, EAN-13-kontrollsiffer, CyberChef: Base32 |
| 14 | 🔐 **Nissens kryptolab** | ⭐⭐⭐⭐ | 4 | Cookie + JWT, flerlags koding, affint chiffer, SHA-256 med ordliste |
| 15 | 🗝️ **Grinchens RSA-hvelv** | ⭐⭐⭐⭐ | 4 | RSA: privat nøkkel, faktorisering, e = 3 uten padding, Fermat-faktorisering |
| 16 | 📱 **Nissens gamle mobil** | ⭐ | 3 | Multitap-SMS, bokstaver på telefontastaturet, tastatur-forskyvning |
| 17 | 🔥 **Fyrstikkfabrikken** | ⭐⭐ | 3 | Fyrstikklikninger (1 og 2 trekk, interaktive), tell kvadrater |
| 18 | 📰 **Julenummeret** | ⭐ | 3 | Kryssord med løsningsord, ordgåte (Wordle-logikk), anagrammer |
| 19 | ⚙️ **Enigma-maskinen** | ⭐⭐⭐⭐ | 4 | CyberChef: Enigma – kjent oppsett, ukjent startposisjon, plugboard som tall, rotorlogikk |
| 20 | 🖥️ **IT-avdelingen** | ⭐⭐ | 3 | Fargekoder som hex-tekst, whitespace-steganografi, Unix-tid (med millisekund-felle) |
| 21 | ❄️ **Snølabyrinten** | ⭐ | 3 | Labyrint, telling av veier (Pascal), glidepuslespill på is (interaktivt) |
| 22 | 🛠️ **Verkstedets produksjonsplan** | ⭐⭐ | 3 | Kritisk linje, KenKen, «sjøslag»-logikk |
| 23 | 👩‍💻 **Kodeverkstedet** | ⭐⭐ | 3 | Regex-kryssord, følg et program, SQL med ORDER BY/LIMIT/OFFSET |
| 24 | 🎄 **Julaften i Grinchens hule** | ⭐⭐⭐ | 4 | Bacon-chiffer i store/små bokstaver, grunnstoffer, Rail Fence, prefikskode (Huffman-tre) |

Nivå: ⭐ lett (15–25 min, ingen utviklerverktøy) · ⭐⭐ middels (25–45 min) · ⭐⭐⭐ vanskelig ·
⭐⭐⭐⭐ svært vanskelig (40–60 min).

## Funksjoner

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
- `tests/puzzles.test.mjs` og `tests/puzzles2.test.mjs` – beviser at hver gåte har **nøyaktig én løsning** (løsere for zebra-gåter,
  korteste rute, ryggsekk, sannsiger/løgner, dørlogg, chiffer, kodelås, sudoku, nonogram, bro-og-lykt,
  kannegåte, Nim, bokstavregning, Euler-sti, «lys av», fyrstikker, ordgåte, Enigma, labyrint, isflak,
  KenKen, sjøslag og regex-kryssord), og at «fellene» faktisk gir feil svar.
- `tests/calendar.test.mjs` – 24 luker, én per rom, og at lukene åpnes på riktig dato.
- `tests/e2e.test.mjs` – spiller gjennom alle rommene i Chromium, tester kalenderen (dato, skraping,
  åpning før tiden, fremdrift på lukene), konsoll-API, simulatorene,
  spillmester-meny, hint, ventetid og at mobilvisningen ikke scroller sidelengs.

## Publisering på GitHub Pages

1. Gå til **Settings → Pages** i repoet og velg **Source: GitHub Actions**.
2. Push til `main`. Workflowen `.github/workflows/pages.yml` kjører testene og publiserer kun `site/`-mappen.
   Før publisering legger `scripts/stamp.mjs` på `?v=<commit>` på alle skript og stilark, så nettlesere
   ikke blander ny og gammel kode fra cachen rett etter en publisering.

> Tips: Siden fasiten ligger i `tests/fasit.mjs`, bør repoet være **privat** hvis deltakerne kan finne
> det. (Pages fra private repoer krever GitHub Pro/Team.) Alternativt kan du flytte fasiten ut av repoet.

## Endre gåtene

1. Rediger innholdet i `site/romX/data.js` og svaret i `tests/fasit.mjs`.
2. `npm run hash` oppdaterer hashene automatisk.
3. `npm test` sjekker at alt fortsatt henger sammen.

Bytte ut et rom: lag `site/romN/` (kopier et eksisterende rom), legg det til i `rooms` i `site/js/gm.js`,
pek en luke på det i `doors` i `site/js/calendar.js`, legg svarene i `tests/fasit.mjs`, og skriv en test
som beviser at gåtene er entydige.

Ny sesong: endre `CALENDAR_YEAR` i `site/js/calendar.js` (og datoene i `tests/calendar.test.mjs` følger med).

## Struktur

```
site/                 ← publiseres
  index.html          forside (julekalenderen)
  js/calendar.js      luker → rom, og hvilke luker som er åpne i dag
  js/front.js         tegner kalenderen og skrapefolien
  css/style.css       felles stil
  js/engine.js        låser, hint, tidtaker, finale
  js/crypto.js        normalisering + PBKDF2-hashing
  js/gm.js            skjult spillmester-meny
  js/storage.js       fremdrift i localStorage
  js/ui.js            felles byggeklosser (ledetrådliste, kladdetabell, kodeblokk, CyberChef-lenke)
  romX/index.html     rommet
  romX/data.js        gåtedata + hasher (ingen DOM – testbart)
  romX/rom.js         visning og interaksjon
scripts/              hash.mjs, serve.mjs, stamp.mjs
tests/                fasit, løsere og tester
```
