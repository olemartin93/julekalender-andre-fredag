// Rom 6 – Julemarkedet (lett). Ren data (ingen DOM).

export const room = {
  id: 'rom6',
  title: 'Julemarkedet',
  subtitle: 'Karusellen står stille og pengekassa er låst. Markedssjefen elsker gåter.',
  path: 'rom6/',
  locks: [
    {
      id: 'ordsok',
      title: 'Lås 1 · Plakaten',
      hash: '14a1f77f9da9ce631101be580f4926e70f90b1b2874e0b70d2e91e17b4eeb0d1',
      hints: [
        'Ordene kan stå bortover, nedover, på skrå – og noen står baklengs eller nedenfra og opp. Klikk på bokstavene for å krysse dem ut.',
        'Når alle ordene er krysset ut, les de bokstavene som er igjen – linje for linje, fra venstre mot høyre, slik man leser en bok.',
      ],
    },
    {
      id: 'kodelas',
      title: 'Lås 2 · Pengekassa',
      hash: 'cde36ffd0f379ec88cf33d991b93565ac9115e11be471cf29224748b503470c1',
      hints: [
        'Det er en sudoku: i hver rad, hver kolonne og hver tykt innrammede 2×2-boks skal tallene 1, 2, 3 og 4 stå nøyaktig én gang.',
        'Se på rad 4: der står 2 og 4 allerede. Se så hvilke tall som allerede finnes i kolonne 2 og kolonne 3.',
      ],
    },
    {
      id: 'koen',
      title: 'Lås 3 · Køen til karusellen',
      hash: '28c7831a254c58e4c14e3f8c93f06d0315ee3889e8b8a46b108b04ab375c3a8a',
      hints: [
        'Sofie står rett foran Noah, og både Henrik og Jakob står bak Noah. Hvor langt bak i køen kan Noah da stå?',
        'Noah kan bare stå på plass 2, 3 eller 4. Prøv hver av dem sammen med hintet om Ida – hvor mange av dem holder?',
      ],
    },
  ],
};

// ---------- Lås 1: ordsøk ----------

export const wordGrid = [
  'BRELDNAMS',
  'JEULESSIN',
  'EENREJTSØ',
  'LSSNARKUM',
  'LKKPYNTEA',
  'ERSGGØLGN',
  'PTØRGSIRN',
  'IKARUSELL',
  'NJULETREN',
];

export const wordList = [
  'BJELLE', 'GLØGG', 'JULETRE', 'KARUSELL', 'KRANS', 'MANDLER',
  'NISSELUE', 'PYNT', 'RISGRØT', 'SNØMANN', 'STJERNE',
];

// ---------- Lås 2: mini-sudoku ----------

/** '.' = tom rute. */
export const sudoku = ['.1..', '4...', '..2.', '2..4'];

/** Rutene med stjerne (rad, kolonne), i den rekkefølgen sifrene leses. */
export const sudokuStars = [
  [0, 0],
  [1, 3],
  [2, 1],
  [3, 2],
];

// ---------- Lås 3: køen ----------

export const queueKids = ['Henrik', 'Ida', 'Jakob', 'Live', 'Noah', 'Sofie'];

export const queueClues = [
  'Henrik står et sted bak Noah.',
  'Sofie står rett foran Noah.',
  'Det står nøyaktig to barn mellom Ida og Noah.',
  'Jakob står et sted bak Henrik.',
  'Jakob og Ida står ikke ved siden av hverandre.',
];
