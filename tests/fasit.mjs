// FASIT – svarene i klartekst. Denne mappen publiseres IKKE til GitHub Pages
// (kun site/ deployes), men den ligger i repoet. Hold repoet privat hvis
// deltakerne kan finne det.

export const fasit = {
  rom1: {
    kilde: 'PEPPERKAKE',
    konsoll: 'KALENDER',
    vigenere: 'MANDELGAVE',
    verksted: 'JONAS',
    superpassord: 'GRAN',
  },
  rom2: {
    morse: 'POLARLYS',
    rute: '62',
    gaver: 'LKBSTD',
    slede: '139',
  },
  rom3: {
    vitner: 'Kanel og Pepper',
    dorlogg: '23:14',
    lapp: 'MAGNET',
  },
  rom4: {
    kakeboks: '714',
    oppskrift: '51',
    pepperkakebyen: 'MOIP',
  },
  rom5: {
    brevet: 'LUSEKOFTE',
    sortering: 'ISBJØRN',
    postruten: 'Kirka og Brannstasjonen',
  },
  rom6: {
    ordsok: 'SUKKERSPINN',
    kodelas: '3141',
    koen: 'ILSNHJ',
  },
  rom7: {
    broen: '30',
    glogg: '9',
    nim: '21, 23, 28, 30',
    toppen: '17440',
  },
  rom8: {
    lysslynge: 'GLITTER',
    kretskort: '10110',
    pixelpynt: 'BLINK',
    lysbrett: 'A3 B1 B5 C3 D2 D5 E4',
  },
  rom9: {
    skytale: 'BLEKKSPRUT',
    klokkene: 'FYRVERKERI',
    sudoku: 'ENGLER',
    dagboka: 'SNØKRYSTALL',
  },
  rom10: {
    julekort: 'KRUMKAKE',
    pakkelapp: 'KANELSTANG',
    gaate: 'SNØFNUGG',
  },
  rom11: {
    lenke: 'GAVEKORT',
    nissen: 'MEJKB',
    bordkort: 'PINNEKJØTT',
  },
  rom12: {
    vedlegg: 'SKIBRILLER',
    gzip: 'KAKAOMELK',
    xor: 'TROLLSKOG',
  },
  rom13: {
    robot: 'TOMTE',
    strekkode: '2 5 7',
    logg: 'PALLELØFTER',
  },
  rom14: {
    jwt: 'PEPPERMYNTE',
    lok: 'HONNINGKAKE',
    affin: 'KLEMENTIN',
    hash: 'lutefisk13',
  },
  rom15: {
    privat: '821',
    bokstaver: 'SLEDETUR',
    kuberot: 'MARSIPANGRIS',
    fermat: 'JULESTJERNE',
  },
};

// Hemmelige "mellomsvar" som ikke skrives inn som svar, men som testene
// bruker for å bevise at gåtene henger sammen.
export const hemmeligheter = {
  rom1: {
    xorNokkel: 48824,
    vigenereNokkel: 'JULEKVELD',
    vigenereKlartekst:
      'BRA JOBBET, AGENTER. GRINCHEN HAR GJEMT GAVENE I EN BUNKER UNDER ISEN. FOR AA KOMME INN TRENGER DERE KODEORDET MANDELGAVE.',
  },
  rom3: {
    lappKlartekst:
      'TIL GRINCHEN. JOBBEN ER GJORT. JEG BRUKTE EN MAGNET PAA SENSOREN SAA BAANDET STOPPET. HILSEN PEPPER',
    gjerningsnisse: 'Pepper',
  },
  rom9: {
    skytaleKlartekst: 'KODEORDETTILARKIVETERBLEKKSPRUTHOHO',
    skytaleKanter: 5,
  },
  rom11: {
    gaverekke: 'Anne → Mats → Eva → Jonas → Kari → Bjørn → Anne',
  },
  rom12: {
    xorNokkel: 24,
  },
  rom14: {
    affinA: 7,
    affinB: 11,
  },
  rom15: {
    p2: 53,
    q2: 61,
    p4: '17780139361801668667',
    q4: '17780139361802668703',
  },
};
