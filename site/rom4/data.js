// Rom 4 – Pepperkakebakeriet (lett). Ren data (ingen DOM), slik at testene kan importere den.

export const room = {
  id: 'rom4',
  title: 'Pepperkakebakeriet',
  subtitle: 'Lærlingen har låst hele bakeriet. Åpne kakeboksen, oppskriften og pepperkakebyen.',
  path: 'rom4/',
  locks: [
    {
      id: 'kakeboks',
      title: 'Lås 1 · Kakeboksen',
      hash: 'c3f471586780dcccb59817a089a42b7cfb826d4d1df59ec691804f4d3bb88e76',
      hints: [
        'Begynn med 146: to av sifrene 1, 4 og 6 er med i koden, men står feil. Sammenlign med 854 – kan 4-tallet stå sist?',
        'Koden starter med 7. Hvilke to sifre fra 146 passer da inn, og hvor må de stå?',
      ],
    },
    {
      id: 'oppskrift',
      title: 'Lås 2 · Den hemmelige oppskriften',
      hash: 'd69bc70611d06f99c6fb5c8984644afe990003b2f06a7e51a81fd3262c816abb',
      hints: [
        'Finn verdien til én kake om gangen. Den første linjen inneholder bare én type kake.',
        'Husk regnerekkefølgen fra skolen: gange kommer før pluss!',
      ],
    },
    {
      id: 'pepperkakebyen',
      title: 'Lås 3 · Pepperkakebyen',
      hash: '982e451852bbfc4cd9e6a0eed1eee9796085e36dc3c3100f385fe49b0c62afb6',
      hints: [
        'Bruk kladdetabellen. Plasser først det dere vet sikkert: hvor står huset med grønt tak?',
        'Ingrid bor to hus til høyre for Mari. Det er bare to måter det kan gå på – og bare én av dem gir plass til både smarties og mandler ved siden av hverandre.',
      ],
    },
  ],
};

// ---------- Lås 1: kodelåsen ----------

export const codeLength = 3;

/** Lærlingens tidligere forsøk – og hva låsen svarte. */
export const codeClues = [
  { guess: '793', exact: 1, near: 0 },
  { guess: '146', exact: 0, near: 2 },
  { guess: '854', exact: 1, near: 0 },
  { guess: '670', exact: 0, near: 1 },
];

// ---------- Lås 2: emoji-regnestykker ----------

/** Hver linje er [venstreside, høyreside]; '?' er det dere skal finne. */
export const recipe = [
  ['🍪 + 🍪 + 🍪', '24'],
  ['🍪 + 🧁 + 🧁', '20'],
  ['🧁 + 🍬 + 🍬', '12'],
  ['🍬 + 🍪 × 🧁', '?'],
];

// ---------- Lås 3: pepperkakebyen ----------

export const town = {
  attributes: {
    Baker: ['Ingrid', 'Mari', 'Ola', 'Petter'],
    Tak: ['grønn', 'gul', 'hvit', 'rosa'],
    Pynt: ['kokos', 'mandler', 'smarties', 'sølvkuler'],
  },
  clues: [
    'Huset med grønt tak står helt til høyre.',
    'Ingrid har bakt huset som står to plasser til høyre for Maris hus.',
    'Kokosen er strødd på det rosa taket.',
    'Huset med hvitt tak og huset med gult tak står ved siden av hverandre.',
    'Ola har pyntet med sølvkuler.',
    'Smarties-huset står rett til venstre for huset med mandler.',
    'Ola har bakt huset med hvitt tak.',
  ],
};
