// Rom 17 – Fyrstikkfabrikken (middels). Ren data (ingen DOM).

export const room = {
  id: 'rom17',
  title: 'Fyrstikkfabrikken',
  subtitle: 'Flytt fyrstikker til regnestykkene stemmer, og tell kvadratene.',
  path: 'rom17/',
  locks: [
    {
      id: 'en',
      title: 'Lås 1 · Én fyrstikk',
      hash: '600b64d8f967694e0dab878c14cc07e55e4915bbc7bd43af4c929b14c0ee6cee',
      hints: [
        'Ingen fyrstikker kan fjernes eller legges til – bare flyttes. Sifre kan endre seg i alle posisjoner, også i svaret til høyre.',
        'Prøv å gjøre 3-tallet om til et annet siffer ved å legge til én fyrstikk. Hvor kan den fyrstikken komme fra uten at et siffer blir ugyldig?',
        'Flytt fyrstikken nede til venstre i 6-tallet i svaret over til 3-tallet. Da blir 3 til 9 og 6 til 5.',
      ],
    },
    {
      id: 'to',
      title: 'Lås 2 · To fyrstikker',
      hash: 'ab8f4212baf9ec64db2906b5509c1f842b2557b7ccddb84bb582ec0ff7c089e8',
      hints: [
        'Ingen likning kan fikses med bare én fyrstikk. Tenk på at både tegnet + og sifrene kan endres.',
        'Den loddrette fyrstikken i plusstegnet kan flyttes. Hva blir regnestykket med minus?',
        'Første 4-tall blir til 9 (to fyrstikker inn), og pluss blir minus og 9 blir 5 (to fyrstikker ut).',
      ],
    },
    {
      id: 'kvadrater',
      title: 'Lås 3 · Kvadratene på lagerdøra',
      hash: '3ce0a82f0d3b692b05e13a53ef078a407d162efc44dc60b6e5a50a3cc69689e3',
      hints: [
        'Tell kvadrater av alle størrelser: 1 × 1, 2 × 2, 3 × 3 og 4 × 4. Et kvadrat teller bare hvis hele kanten er fyrstikker.',
        'Uten hull ville det vært 16 + 9 + 4 + 1 = 30 kvadrater. Hullene ødelegger alle kvadratene som har kant gjennom et hull. Det store 4 × 4-kvadratet er helt.',
      ],
    },
  ],
};

// Sjusegment: a topp, b høyre-oppe, c høyre-nede, d bunn, e venstre-nede, f venstre-oppe, g midten.
export const SEGMENTS = {
  0: 'abcdef',
  1: 'bc',
  2: 'abdeg',
  3: 'abcdg',
  4: 'bcfg',
  5: 'acdfg',
  6: 'acdefg',
  7: 'abc',
  8: 'abcdefg',
  9: 'abcdfg',
};
// Tegn: h vannrett, v loddrett.
export const OPERATORS = { '+': 'hv', '-': 'h' };

export const equationOne = '13+6=26';
export const equationTwo = '4+4=9';

// ---------- Lås 3: 4 × 4 rutenett av fyrstikker ('1' = fyrstikk, '0' = hull) ----------
// horizontal[r][c]: vannrett fyrstikk øverst i rute (r, c) – r går 0–4.
// vertical[r][c]: loddrett fyrstikk til venstre for rute (r, c) – c går 0–4.
export const horizontal = ['1111', '1011', '1111', '1101', '1111'];
export const vertical = ['11111', '11011', '10111', '11111'];
