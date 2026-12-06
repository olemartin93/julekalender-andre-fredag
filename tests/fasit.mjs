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
};
