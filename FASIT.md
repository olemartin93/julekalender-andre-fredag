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

## Rom 4 – Pepperkakebakeriet (⭐, ≈ 15–25 min)

| Lås | Svar | Løsning |
| --- | --- | --- |
| 1 · Kakeboksen | `714` | Er 6 med, må den stå i midten (670 og 146), og da gir 793 at 3 står sist – men da går ikke 854 opp. Altså er 1 og 4 med (146). 854 ⇒ 4 står sist. 1 kan ikke stå først (146) ⇒ midten. 793 ⇒ 7 først. |
| 2 · Oppskriften | `51` | 🍪 = 8, 🧁 = 6, 🍬 = 3. 3 + 8 × 6 = 3 + 48 = **51**. Felle: regne fra venstre mot høyre gir (3 + 8) × 6 = 66. |
| 3 · Pepperkakebyen | `MOIP` | Hus 1: Mari, rosa, kokos · Hus 2: Ola, hvit, sølvkuler · Hus 3: Ingrid, gul, smarties · Hus 4: Petter, grønn, mandler. |

## Rom 5 – Nissens postkontor (⭐⭐, ≈ 20–30 min)

| Lås | Svar | Løsning |
| --- | --- | --- |
| 1 · Brevet fra Sunniva | `LUSEKOFTE` | Forbokstavene i hver linje (akrostikon). «Noe varmt og strikket» er bare et hint. |
| 2 · Sorteringsmaskinen | `ISBJØRN` | Sara → I, Jonas → S, Leah → B, Oskar → J, Ella → Ø, Henrik → R, Mia → N. Feller: Henrik veier nøyaktig 500 g (ikke *over*), Mia er nøyaktig 10 år og har postnr. 5000, Ella har nøyaktig fire bokstaver. |
| 3 · Postruten | `Kirka og Brannstasjonen` (rekkefølge spiller ingen rolle) | Bare Kirka og Brannstasjonen har et oddetall gater (3). Postkontoret har 6. F.eks.: Kirka → Skolen → Bakeriet → Postkontoret → Kirka → Biblioteket → Postkontoret → Butikken → Brannstasjonen → Rådhuset → Postkontoret → Brannstasjonen. |

## Rom 6 – Julemarkedet (⭐, ≈ 15–25 min)

| Lås | Svar | Løsning |
| --- | --- | --- |
| 1 · Plakaten | `SUKKERSPINN` | De 11 ordene står bortover, nedover, på skrå og baklengs. Bokstavene som blir til overs, lest linje for linje. |
| 2 · Pengekassa | `3141` | Løsning: 3142 / 4231 / 1423 / 2314. Stjernerutene: rad 1 kol 1 = 3, rad 2 kol 4 = 1, rad 3 kol 2 = 4, rad 4 kol 3 = 1. |
| 3 · Køen | `ILSNHJ` | Ida, Live, Sofie, Noah, Henrik, Jakob. Noah kan bare stå på plass 2–4. Med to barn mellom Ida og Noah må Ida stå først og Noah fjerde (de andre plasseringene gir ikke plass til Henrik og Jakob bak, eller setter Jakob ved siden av Ida). |

## Rom 7 – Ekspedisjonen (⭐⭐⭐, ≈ 40–55 min)

| Lås | Svar | Løsning |
| --- | --- | --- |
| 1 · Snøbroen | `30` | Pil + Fia over (2), Pil tilbake (1), Gubben + Bestefar over (15), Fia tilbake (2), Pil + Bamse over (7), Pil tilbake (1), Pil + Fia over (2). Felle: Pil følger alle én og én gir 37. |
| 2 · Gløggen | `9` | (10,0,0) → (3,7,0) → (3,4,3) → (6,4,0) → (6,1,3) → (9,1,0) → (9,0,1) → (2,7,1) → (2,5,3) → (5,5,0). Å starte med 3-literen tar 10 trekk. |
| 3 · Polkagrisspillet | `21, 23, 28, 30` (rekkefølge spiller ingen rolle) | Med trekk 1, 3 eller 4 er tapsposisjonene for den som skal trekke de tallene som gir rest 0 eller 2 ved deling på 7. Siden Grinchen begynner, skal haugen være en tapsposisjon for ham. |
| 4 · Døra på toppen | `17440` | GAVE = 8720 ⇒ 8720 + 8720 = 17440 (G = 8, A = 7, V = 2, E = 0, P = 1, K = 4). |

## Rom 8 – Lysfabrikken (⭐⭐⭐, ≈ 40–55 min)

| Lås | Svar | Løsning |
| --- | --- | --- |
| 1 · Testslyngen | `GLITTER` | Femsifrede binærtall: 00111 = 7 = G, 01100 = 12 = L, 01001 = 9 = I, 10100 = 20 = T, T, 00101 = 5 = E, 10010 = 18 = R. |
| 2 · Kretskortet | `10110` | ⭐3 krever U = 1 ⇒ B = 0 og E = 0. ⭐4 krever da A = 1 og C = 1. ⭐2 krever D = 1. Sjekk: P = 1, R = 1, S = 1. |
| 3 · Pikselpynten | `BLINK` | Nonogrammet viser B L I N K i 3 × 5-piksler, adskilt av mørke kolonner. |
| 4 · Kontrollpanelet | `A3 B1 B5 C3 D2 D5 E4` (rekkefølge spiller ingen rolle) | Panelet har fire løsninger (7, 11, 13 og 17 trykk). Bare den med 7 trykk godtas. |

## Rom 9 – Nissens hemmelige arkiv (⭐⭐⭐, ≈ 40–55 min)

| Lås | Svar | Løsning |
| --- | --- | --- |
| 1 · Lærremsa | `BLEKKSPRUT` | Skytale med 5 kanter: KODEORD / ETTILAR / KIVETER / BLEKKSP / RUTHOHO ⇒ «KODEORDET TIL ARKIVET ER BLEKKSPRUT (HOHO)». |
| 2 · Klokketårnet | `FYRVERKERI` | Polybius-kvadrat (rad, kolonne): 2-1 F, 5-4 Y, 4-2 R, 5-1 V, 1-5 E, 4-2 R, 2-5 K, 1-5 E, 4-2 R, 2-4 I. |
| 3 · Bokstavsudokuen | `ENGLER` | Løsning: RALENG / EGNLAR / NREAGL / GLAREN / ANRGLE / LEGNRA. Seglene: E, N, G, L, E, R. |
| 4 · Nissens dagbok | `SNØKRYSTALL` | Linje-ord-bokstav, f.eks. 1-3-3 = nis**s**everkstedet, 4-1-6 = slede**n**, 1-6-3 = sn**ø**dd … |

## Rom 10 – Det digitale julekortet (⭐, ≈ 15–20 min)

Alle låsene løses i [CyberChef](https://gchq.github.io/CyberChef/). Tryllestaven «Magic» finner ofte oppskriften selv.

| Lås | Svar | Løsning |
| --- | --- | --- |
| 1 · Julekortet | `KRUMKAKE` | From Base64 ⇒ «God jul fra IT-nissene! Koden til pakkelappen er KRUMKAKE. …» |
| 2 · Pakkelappen | `KANELSTANG` | From Hex ⇒ «Innhold: 1 stk KANELSTANG (skjør!)» |
| 3 · Gåten bak frimerket | `SNØFNUGG` | ROT13 ⇒ en gåte: hvit, seks armer, ingen er like, smelter i hånden, åtte bokstaver. |

## Rom 11 – Julebordet (⭐, ≈ 15–25 min)

| Lås | Svar | Løsning |
| --- | --- | --- |
| 1 · Invitasjonen | `GAVEKORT` | URL Decode på alt etter `melding=` ⇒ «… Garderobekoden til julebordet er GAVEKORT …» |
| 2 · Hemmelig nisse | `MEJKB` | Kvinner og menn må stå annenhver gang i ringen. Jonas står rett overfor Anne (hint 3), og hint 2 og 4 gir den eneste ringen: Anne → **M**ats → **E**va → **J**onas → **K**ari → **B**jørn → Anne. |
| 3 · Bordkortene | `PINNEKJØTT` | From Decimal (skilletegn: Space). 195 152 er «Ø» i UTF-8. |

## Rom 12 – Grinchens lekkede e-post (⭐⭐, ≈ 25–35 min)

| Lås | Svar | Løsning |
| --- | --- | --- |
| 1 · Huskelista | `SKIBRILLER` | From Base64 på de to kodelinjene ⇒ huskeliste, siste linje: «Passord til den hemmelige mappa: SKIBRILLER». |
| 2 · Den pakkede planen | `KAKAOMELK` | From Base64 → Gunzip (`H4sI` = gzip) ⇒ «Kodeord for fase 3: KAKAOMELK». |
| 3 · Den krypterte beskjeden | `TROLLSKOG` | From Hex → XOR med nøkkel 24 (Decimal) / 18 (Hex) ⇒ «Fase 3 starter ved midnatt. Møtested: TROLLSKOG». |

## Rom 13 – Gavelageret (⭐⭐, ≈ 25–40 min)

| Lås | Svar | Løsning |
| --- | --- | --- |
| 1 · Robotprogrammene | `TOMTE` | Start A1, nese mot nord. Endepunkter: D5 **T**, F2 **O**, D7 **M**, D3 **T**, B1 **E**. |
| 2 · De falske pakkene | `2 5 7` (rekkefølge spiller ingen rolle) | EAN-13: vekt 1,3,1,3 … på de tolv første sifrene; kontrollsiffer = (10 − sum mod 10) mod 10. Pakke 2, 5 og 7 har feil siffer. |
| 3 · Den krypterte loggen | `PALLELØFTER` | From Base32 ⇒ «LOGG 14.12: Truck 3 parkert. Ny lagersjef-kode: PALLELØFTER». |

## Rom 14 – Nissens kryptolab (⭐⭐⭐⭐, ≈ 40–60 min)

| Lås | Svar | Løsning |
| --- | --- | --- |
| 1 · Adgangskortet | `PEPPERMYNTE` | Cookien `nisse_token` (F12 → Application/Storage → Cookies, eller knappen for mobil) er en JWT. JWT Decode ⇒ `"hemmelig_ord": "PEPPERMYNTE"`. |
| 2 · Løken | `HONNINGKAKE` | From Base64 → From Hex → ROT13 → Reverse → From Base64 ⇒ «Bra jobba! Kodeordet er HONNINGKAKE». |
| 3 · Det affine chifferet | `KLEMENTIN` | Kjent klartekst «HILSEN GRINCHEN» gir a = 7, b = 11. Affine Cipher Decode ⇒ «MOTET ER FLYTTET TIL LAGERET. TA MED KLEMENTIN SOM PASSORD. HILSEN GRINCHEN». |
| 4 · Passordhashen | `lutefisk13` | 12 retter × 24 datoer = 288 kandidater; løkken i hint 2 finner den eneste som gir hashen. |

## Rom 15 – Grinchens RSA-hvelv (⭐⭐⭐⭐, ≈ 40–60 min)

Siden har en innebygd kalkulator for store tall og konsollverktøyet `hvelv` (skriv `hvelv` i konsollen).

| Lås | Svar | Løsning |
| --- | --- | --- |
| 1 · Den private nøkkelen | `821` | φ = 46 · 58 = 2668, d = 13⁻¹ mod 2668 = 821 (13 · 821 = 10673 = 4 · 2668 + 1). |
| 2 · Bokstav for bokstav | `SLEDETUR` | 3233 = 53 · 61, φ = 3120, d = 2753. m = c^2753 mod 3233 gir 19 12 5 4 5 20 21 18 = S L E D E T U R. |
| 3 · Den lille eksponenten | `MARSIPANGRIS` | m³ < n, så c = m³. Kubikkroten av c gjort om til tekst (hex → UTF-8) gir MARSIPANGRIS. |
| 4 · Naboprimtallene | `JULESTJERNE` | Fermat: a = ⌈√n⌉ gir b² = a² − n som kvadrattall på første forsøk. p = 17780139361801668667, q = 17780139361802668703, d = 65537⁻¹ mod φ, m = c^d mod n ⇒ JULESTJERNE. |

---

## Endre svar eller lage nye gåter

1. Endre svaret i `tests/fasit.mjs` (og gåteinnholdet i `site/romX/data.js`).
2. Kjør `npm run hash` – hashene i `site/romX/data.js` oppdateres automatisk.
3. Kjør `npm test` – testene sjekker at gåtene fortsatt har én entydig løsning.
