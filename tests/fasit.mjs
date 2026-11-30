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
};
