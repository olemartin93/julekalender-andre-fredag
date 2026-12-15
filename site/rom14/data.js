// Rom 14 – Nissens kryptolab (vanskelig, CyberChef + konsoll). Ren data (ingen DOM).

export const room = {
  id: 'rom14',
  title: 'Nissens kryptolab',
  subtitle: 'Et adgangskort, en løk av koder, et gammelt chiffer og en hash som må knekkes.',
  path: 'rom14/',
  locks: [
    {
      id: 'jwt',
      title: 'Lås 1 · Adgangskortet',
      hash: 'b616e26bd7c09c031139d5eca69f717fc77ebc8dfdc7cce2928a3a42f8ae7569',
      hints: [
        'Åpne utviklerverktøyene (F12) og se under «Application» (Chrome/Edge) eller «Storage» (Firefox) → «Cookies». Der ligger «nisse_token». På mobil: trykk på knappen «Jeg finner ikke cookien».',
        'Et token som starter med «eyJ» er en JWT: tre Base64-deler skilt med punktum. Lim det inn i CyberChef og bruk «JWT Decode». Se etter feltet «hemmelig_ord».',
      ],
    },
    {
      id: 'lok',
      title: 'Lås 2 · Løken',
      hash: '9d394284ba23f9d50670103f51e7bd06152c12162df3fce22774a58a7dc482e3',
      hints: [
        'Skrell ett lag om gangen. Første lag er Base64 (store og små bokstaver og tall). Etter det står det bare 0–9 og a–f – hva betyr det?',
        'Etter «From Base64» og «From Hex» ser teksten ut som Base64, men baklengs og med forskjøvne bokstaver. Prøv «ROT13» og «Reverse».',
        'Hele oppskriften: From Base64 → From Hex → ROT13 → Reverse → From Base64.',
      ],
    },
    {
      id: 'affin',
      title: 'Lås 3 · Det affine chifferet',
      hash: 'cf15d8c97d46856ac058250a4d92a33175bdfee506ec11a2240fa963da19838b',
      hints: [
        'Dere vet at de to siste ordene er HILSEN GRINCHEN. Med A=0, B=1, … blir H=7 til I=8, og I=8 blir til P=15. Det gir to likninger: 7a + b ≡ 8 og 8a + b ≡ 15 (mod 26).',
        'Trekk den første likningen fra den andre: a ≡ 7. Sett inn: 49 + b ≡ 8, altså b ≡ −41 ≡ 11 (mod 26).',
        'Bruk «Affine Cipher Decode» i CyberChef med a = 7 og b = 11.',
      ],
    },
    {
      id: 'hash',
      title: 'Lås 4 · Passordhashen',
      hash: '2585299a1ece909a5a52ca942f3ac7e9503f975921d2d67997704c7a846b5c38',
      hints: [
        'En hash kan ikke regnes baklengs. Men det finnes bare 12 × 24 = 288 mulige passord – prøv alle, og sammenlign hashen. Datamaskinen er god på slikt.',
        'Lim dette inn i konsollen (F12 → Console): for (const r of lab.retter) for (let d = 1; d <= 24; d++) { const p = r + String(d).padStart(2, "0"); if ((await lab.sha256(p)) === lab.hash) console.log(p); }',
      ],
    },
  ],
};

// ---------- Lås 1: JWT i en cookie ----------
export const token =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJncmluY2giLCJuYXZuIjoiR3JpbmNoZW4iLCJyb2xsZSI6Im5pc3NlLWFkbWluIiwiaGVtbWVsaWdfb3JkIjoiUEVQUEVSTVlOVEUiLCJpYXQiOjE3NjU4NDMyMDB9.yB_kwyIhomtDBK-s0JogSVj8ORCGmq34qIZszCqZqoo';

// ---------- Lås 2: lag på lag ----------
export const onionLines = [
  'M2Q0ODMwNDY0ZjY3MzA0NTQyNzk3ODQ3NDIzOTUyNDY3NDU2NGI0ZDc0NDQ0YjRkNzg1NzMzNmY3',
  'OTQ1MzI2ZjU5NGY0NjU2NzU1NzdhNGM2OTYzNTQ1Njc1NTc2MTQ0',
];

// ---------- Lås 3: affint chiffer (a·x + b mod 26) ----------
export const affineCipher =
  'RFONO NA UKXOONO OPK KLBNANO. OL RNG DKNRNYOPY HFR MLHHFAG. IPKHNY BAPYZINY';

// ---------- Lås 4: SHA-256 ----------
export const dishes = [
  'ribbe',
  'lutefisk',
  'risgrøt',
  'medisterkaker',
  'kalkun',
  'torsk',
  'rakfisk',
  'smalahove',
  'julepølse',
  'riskrem',
  'lammestek',
  'sylte',
];
export const passwordHash = '587a5621d460d72f9e324f9514691139f8b0ab7bdfef407c71367e5e6805cab1';
