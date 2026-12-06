// Rom 5 – Nissens postkontor (middels lett). Ren data (ingen DOM).

export const room = {
  id: 'rom5',
  title: 'Nissens postkontor',
  subtitle: 'Brevene til nissen har havnet i kaos. Les, sorter og lever.',
  path: 'rom5/',
  locks: [
    {
      id: 'brevet',
      title: 'Lås 1 · Brevet fra Sunniva',
      hash: '4db4033cd6022d96fe7fc369c2c36f8630bcd88d9352f15364a7035286f335a2',
      hints: [
        'Sunniva skriver «noe varmt og strikket». Det finnes mange slike ting – men brevet sier faktisk nøyaktig hva hun mener. Les PS-en en gang til.',
        'Det viktigste står først … i hver linje. Les den første bokstaven i hver linje ovenfra og ned.',
      ],
    },
    {
      id: 'sortering',
      title: 'Lås 2 · Sorteringsmaskinen',
      hash: '4c29c68f49660a7fdb0100ddbc852a8e93fb2eefab7be5ddbef344b63724474f',
      hints: [
        'Ta ett brev om gangen og følg pilene fra toppen. Hver hylle har en bokstav – skriv bokstavene i samme rekkefølge som brevene ligger i bunken.',
        'Les spørsmålene ordrett: «over 500 g» betyr ikke «500 g eller mer», og «yngre enn 10» betyr ikke «10 eller yngre».',
      ],
    },
    {
      id: 'postruten',
      title: 'Lås 3 · Postruten',
      hash: '0cb8431500e5cad7ae13254d0221245e8987772afb6ddabf3df0a1ed335e63db',
      mode: 'set',
      hints: [
        'Tell hvor mange gater som går ut fra hvert sted. Hver gang postnissen går gjennom et sted, bruker han én gate inn og én gate ut.',
        'Et sted med et oddetall gater må være enten start eller slutt på turen. Det er bare to slike steder på kartet. (Postkontoret er ikke ett av dem!)',
      ],
    },
  ],
};

// ---------- Lås 1: brevet ----------

export const letterLines = [
  'Lille, kjære nisse! Nå er det snart jul igjen.',
  'Uansett hvor travelt du har det, husk å gi reinsdyrene mat.',
  'Storebror Martin ønsker seg ny fotball (han sparker alltid den gamle på taket).',
  'Egentlig har jeg vært ganske snill i år. Nesten hele tiden.',
  'Katten vår, Pus, vil gjerne ha en leke med fjær.',
  'Over alt annet ønsker jeg meg noe varmt og strikket,',
  'for vinteren her i Tromsø er kald og mørk.',
  'Tusen takk for gaven i fjor – jeg bruker den hver eneste dag.',
  'En stor klem fra Sunniva, 8 år',
];

export const letterPs = 'PS: Mamma sier at det viktigste alltid står først.';

// ---------- Lås 2: sorteringsmaskinen ----------

/**
 * Beslutningstre. Interne noder: { q, ja, nei }. Blader: { hylle }.
 * Hvert spørsmål har også en maskinlesbar test (brukes av testene).
 */
export const sorter = {
  q: 'Veier sendingen over 500 g?',
  test: (b) => b.vekt > 500,
  ja: {
    q: 'Har den rødt frimerke?',
    test: (b) => b.frimerke === 'rødt',
    ja: {
      q: 'Er mottakeren yngre enn 10 år?',
      test: (b) => b.alder < 10,
      ja: { hylle: 'I' },
      nei: { hylle: 'K' },
    },
    nei: {
      q: 'Er postnummeret et partall?',
      test: (b) => Number(b.postnr) % 2 === 0,
      ja: { hylle: 'S' },
      nei: { hylle: 'B' },
    },
  },
  nei: {
    q: 'Er postnummeret lavere enn 5000?',
    test: (b) => Number(b.postnr) < 5000,
    ja: {
      q: 'Har mottakeren mer enn fire bokstaver i fornavnet?',
      test: (b) => b.navn.length > 4,
      ja: { hylle: 'J' },
      nei: { hylle: 'Ø' },
    },
    nei: {
      q: 'Er mottakeren yngre enn 10 år?',
      test: (b) => b.alder < 10,
      ja: { hylle: 'R' },
      nei: { hylle: 'N' },
    },
  },
};

/** Bunken med brev, ovenfra og ned. */
export const mailPile = [
  { navn: 'Sara', alder: 7, postnr: '7010', vekt: 1200, frimerke: 'rødt' },
  { navn: 'Jonas', alder: 12, postnr: '5008', vekt: 800, frimerke: 'blått' },
  { navn: 'Leah', alder: 9, postnr: '9011', vekt: 650, frimerke: 'grønt' },
  { navn: 'Oskar', alder: 11, postnr: '4631', vekt: 120, frimerke: 'rødt' },
  { navn: 'Ella', alder: 6, postnr: '0662', vekt: 80, frimerke: 'blått' },
  { navn: 'Henrik', alder: 8, postnr: '8006', vekt: 500, frimerke: 'grønt' },
  { navn: 'Mia', alder: 10, postnr: '5000', vekt: 300, frimerke: 'rødt' },
];

// ---------- Lås 3: postruten (Euler-sti) ----------

export const village = {
  // Koordinater i et 600×420-lerret, kun for tegning.
  nodes: {
    Postkontoret: [300, 210],
    Kirka: [90, 70],
    Skolen: [300, 60],
    Bakeriet: [510, 70],
    Butikken: [530, 230],
    Brannstasjonen: [470, 370],
    Rådhuset: [130, 360],
    Biblioteket: [70, 215],
  },
  streets: [
    ['Postkontoret', 'Kirka'],
    ['Postkontoret', 'Bakeriet'],
    ['Postkontoret', 'Butikken'],
    ['Postkontoret', 'Brannstasjonen'],
    ['Postkontoret', 'Rådhuset'],
    ['Postkontoret', 'Biblioteket'],
    ['Kirka', 'Skolen'],
    ['Skolen', 'Bakeriet'],
    ['Butikken', 'Brannstasjonen'],
    ['Brannstasjonen', 'Rådhuset'],
    ['Biblioteket', 'Kirka'],
  ],
};
