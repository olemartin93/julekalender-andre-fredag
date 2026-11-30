# 🎅 Fasit og spillmester-guide

> **Ikke del denne filen med deltakerne.** Den publiseres ikke på GitHub Pages (kun `site/` blir
> publisert), men den ligger i repoet. Gjør repoet privat hvis deltakerne kan finne det.

## Spillmester-meny

Skriv **`hohoho`** et sted på siden (ikke i et tekstfelt), eller legg til **`#spillmester`** i
adressen. Menyen lar deg hoppe direkte til en hvilken som helst lås (eller finalen) i hvert rom,
og nullstille fremdrift. Nyttig hvis et lag sitter fast, eller for å teste.

## Praktisk

- Anbefalt: én deler skjermen, de andre jobber parallelt på egne maskiner med samme rom.
- Fremdrift lagres per nettleser (localStorage). Hvert lagmedlem har sin egen fremdrift.
- Feil svar gir økende ventetid (3 s, 6 s, … maks 30 s). Hint koster 2 min på sluttiden.
- Store/små bokstaver, mellomrom og tegnsetting spiller ingen rolle i svarene.

---

## Rom 1 – Grinchens bakdør (≈ 45–60 min)

| Lås | Svar | Løsning |
| --- | --- | --- |
| 1 · Tilgang nektet | `PEPPERKAKE` | Tre fragmenter: `PEP` i en HTML-kommentar (Ctrl+U), `PER` i usynlig tekst nederst på siden (Ctrl+A), `KAKE` i `<meta name="fragment-3-av-3">`. |
| 2 · Bakdøren | `KALENDER` | I konsollen: `grinch.cat('notat.txt')` og `grinch.cat('tilgang.log')`. Summer portene der `host=grinch-pc` **og** `user=grinch` **og** `status=OK`: 2222 + 4041 + 1225 + 31337 + 9999 = **48824**. `grinch.decrypt('hemmelig.enc', 48824)`. Feller: `grlnch-pc` (L i stedet for i), `grinch-pc2`, `user=max`, `user=grincher`. |
| 3 · Den krypterte beskjeden | `MANDELGAVE` | Primtallslukene (2, 3, 5, 7, 11, 13, 17, 19, 23) gir nøkkelen **JULEKVELD**. (Resten staver `FALSKSPORHAHAHA`.) Vigenère-dekrypter: «BRA JOBBET, AGENTER. … KODEORDET MANDELGAVE.» |
| 4 · Den bestukne nissen | `JONAS` | Bod 1: Tuva, rød, mandarin, hammer · Bod 2: Halvor, grønn, pepperkaker, sag · Bod 3: **Jonas, hvit, marsipan**, lim · Bod 4: Sigrid, gull, kokosbolle, malerkost · Bod 5: Eirik, blå, grøt, skrutrekker. |
| 5 · Superpassordet | `GRAN` | `svar[2][6]` = MANDELGAVE[6] = **G**, `svar[0][5]` = PEPPERKAKE[5] = **R**, `svar[1][1]` = KALENDER[1] = **A**, `svar[3][2]` = JONAS[2] = **N**. Felle: å telle fra 1. |

## Rom 2 – Reinsdyr-logistikk (≈ 40–50 min)

| Lås | Svar | Løsning |
| --- | --- | --- |
| 1 · Rudolfs signal | `POLARLYS` | Morse: `.--. --- .-.. .- .-. .-.. -.-- ...` |
| 2 · Ruteplanleggeren | `62` | Nordpolen → Tromsø (18) → Trondheim → Bergen → Stavanger (17+5+4 = 26) → Bergen → Ålesund (4+6 = 10) → Lillehammer → Oslo (4+4 = 8). Felle: å ta nærmeste by først (Ålesund før Stavanger) gir 63. |
| 3 · Hvem får hva? | `LKBSTD` | 3 år: Bo – Lego · 4: Emma – Kjelke · 5: Fredrik – Bok · 6: Ada – Sykkel · 7: Didrik – Teleskop · 8: Cecilie – Dukke. |
| 4 · Overvekt på sleden | `139` | F.eks. Gyngehest, Akebrett, Fotball, Brettspill, Dukkehus, Gitar, Teleskop, Bamse (40 kg). Felle: grådig etter glede/kg gir 136. Konsollen: `slede.gaver`. |

## Rom 3 – Mysteriet på verkstedet (≈ 35–45 min)

| Lås | Svar | Løsning |
| --- | --- | --- |
| 1 · Vitneavhørene | `Kanel og Pepper` (rekkefølge spiller ingen rolle) | Kanel sier Bjelle lyver ⇒ de er av motsatt type. *Bjelle løgner* ⇒ Kanel og Pepper sanne ⇒ Snø sann ⇒ Mistel løgner ⇒ nøyaktig 2 løgnere, men da snakker Mistel sant – motsigelse. *Bjelle sann* ⇒ Kanel løgner. Er Pepper sann, blir Snø og Mistel sanne og det er bare 1 løgner – motsigelse. Altså lyver Pepper, Snø er sann (Pepper løy om «samme type»), Mistel er sann: **Kanel og Pepper**. |
| 2 · Dørloggen | `23:14` | Loggen ligger i `rom3/data/dorlogg.json` (Nettverk-fanen). I Pakkesalen er Pepper alene 23:14–23:27 (13 min). Snø er også alene lenge nok (23:44–23:58), men snakker sant. Kanel er bare alene 6 min. |
| 3 · Lappen i skapet | `MAGNET` | «TIL GRINCHEN. JOBBEN ER GJORT. JEG BRUKTE EN MAGNET PAA SENSOREN SAA BAANDET STOPPET. HILSEN PEPPER» |

---

## Endre svar eller lage nye gåter

1. Endre svaret i `tests/fasit.mjs` (og gåteinnholdet i `site/romX/data.js`).
2. Kjør `npm run hash` – hashene i `site/romX/data.js` oppdateres automatisk.
3. Kjør `npm test` – testene sjekker at gåtene fortsatt har én entydig løsning.
