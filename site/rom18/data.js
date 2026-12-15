// Rom 18 – Julenummeret (lett). Ren data (ingen DOM).

export const room = {
  id: 'rom18',
  title: 'Julenummeret',
  subtitle: 'Kryssord, ordgåte og anagrammer fra avisas gåteside.',
  path: 'rom18/',
  locks: [
    {
      id: 'kryssord',
      title: 'Lås 1 · Kryssordet',
      hash: '86cc8148126497c950eae050e2acd6277d5cb34a20ddd7a1381c22cf79f02e5e',
      hints: [
        'Antall ruter forteller hvor langt hvert ord er. Fyll inn de ordene dere er sikre på først – den gule kolonnen gir løsningsordet.',
        'Løsningsordet er en gammel juletradisjon der barn kler seg ut og går fra dør til dør. Første ord er JULAFTEN.',
      ],
    },
    {
      id: 'ordgaate',
      title: 'Lås 2 · Julordle',
      hash: '06f417d609b0b11ba7a03cf6cc1e6b55f0706b92cae6d68a6f45a119dee034bf',
      hints: [
        'Grønn: riktig bokstav på riktig plass. Gul: bokstaven er med, men på en annen plass. Grå: bokstaven er ikke med. Gå gjennom ordlista og stryk alle ord som ikke passer.',
        'Fra STALL vet dere at S, T og A er med, men ikke på plass 1, 2 og 3, og at L ikke er med. Fra KRANS vet dere at K, R og N ikke er med.',
      ],
    },
    {
      id: 'anagram',
      title: 'Lås 3 · Anagrammene',
      hash: '9c6a34847a29376afa02db448a052a5e14fee790d151790ae18b8fdfdb9af66f',
      hints: [
        'Hvert rotete ord er et juleord med bokstavene i feil rekkefølge. Ledeteksten sier hva det er.',
        'Første ord er MANDLER, andre er ISKREM. Ta forbokstaven i hvert ord – det blir en plante man kysser under.',
      ],
    },
  ],
};

// ---------- Lås 1: kryssord med løsningskolonne ----------
// key = indeksen til bokstaven som havner i løsningskolonnen.
export const crossword = [
  { clue: 'Kvelden før første juledag', length: 8, key: 0 },
  { clue: 'Det motsatte av varme', length: 5, key: 1 },
  { clue: 'Det tennes i adventsstaken', length: 3, key: 0 },
  { clue: 'Reinsdyrets horn', length: 5, key: 1 },
  { clue: 'Kastes i snøkrig', length: 7, key: 3 },
  { clue: 'Fugl som jakter om natta og sier «uhu»', length: 4, key: 0 },
  { clue: 'Varm sjokoladedrikk', length: 5, key: 0 },
  { clue: 'Dem har man på beina på isen', length: 7, key: 1 },
];

// ---------- Lås 2: ordgåte ----------
export const wordList = [
  'KAKAO', 'GLØGG', 'RIBBE', 'NISSE', 'SLEDE', 'GAVER', 'KULDE', 'ENGEL', 'LUCIA', 'KRANS', 'STAKE', 'FROST',
  'PAKKE', 'JULEN', 'KIRKE', 'SALME', 'ISTAP', 'STALL', 'HYRDE', 'MYRRA', 'SNØEN', 'LYSET', 'BAKST', 'KJOLE',
  'TRØYE', 'LUENE', 'ISBRE',
];
// G = grønn, Y = gul, - = grå
export const guesses = [
  { word: 'KRANS', result: '--Y-Y' },
  { word: 'STALL', result: 'YYY--' },
];

// ---------- Lås 3: anagrammer ----------
export const anagrams = [
  { letters: 'ARMELDN', clue: 'Ligger i julekaka – og én av dem i grøten' },
  { letters: 'MERKSI', clue: 'Kald dessert' },
  { letters: 'MANNØNS', clue: 'Bygges i hagen og får gulrot til nese' },
  { letters: 'GLATLYS', clue: 'Gammeldags lys laget av dyrefett' },
  { letters: 'LENGE', clue: 'Har vinger og henger i juletreet' },
  { letters: 'REKEL', clue: 'Ligger under treet når barna våkner' },
];
