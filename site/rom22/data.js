// Rom 22 – Verkstedets produksjonsplan (middels). Ren data (ingen DOM).

export const room = {
  id: 'rom22',
  title: 'Verkstedets produksjonsplan',
  subtitle: 'Kritisk linje, et tallpuslespill og kasser på en hylle.',
  path: 'rom22/',
  locks: [
    {
      id: 'plan',
      title: 'Lås 1 · Sleden må bli ferdig',
      hash: '970391ef5740b423cb6c2a7a91c88a1d9c2d8553a6aa6850ba551742dc4a9543',
      hints: [
        'Det er nok nisser til å gjøre alt som kan gjøres samtidig. Svaret er altså ikke summen av alle timene, men den lengste kjeden av oppgaver som må gjøres etter hverandre.',
        'Regn ut når hver oppgave tidligst kan bli ferdig: A ferdig etter 2 t, B etter 5 t, C etter 7 t. En oppgave kan starte når den seneste av forgjengerne er ferdig.',
      ],
    },
    {
      id: 'kenken',
      title: 'Lås 2 · Pakkepuslespillet',
      hash: 'b612be2c74b663641e0b4e6c9888b0ce3aaa88d0264b17031b1a593ad06c9da8',
      hints: [
        'Hver rad og hver kolonne skal inneholde 1, 2, 3 og 4 nøyaktig én gang. Tallet i hjørnet av en innrammet gruppe er resultatet av regnearten brukt på tallene i gruppa.',
        'Start med gruppa «×8» øverst til høyre: tre ruter med produkt 8 må være 1, 2 og 4. Gruppa «−2» i kolonne 2 må være 2 og 4 eller 1 og 3.',
      ],
    },
    {
      id: 'kasser',
      title: 'Lås 3 · Kassene på hylla',
      hash: 'd552bea0f83d949421e8cf4f4a943087337e1f61d4093ed8e7cd38795ebaedc4',
      hints: [
        'Tallene langs kanten sier hvor mange ruter i raden/kolonnen som er dekket av kasser. Kasser rører aldri hverandre – ikke engang på skrå. Start med radene og kolonnene som har 0.',
        'Kolonne 6 har 3 dekte ruter og rad 6 ingen. Den lange kassen (3) står loddrett i kolonne 6. Bokstavene under kassene, lest rad for rad, er et verktøy-ord for snekkere.',
      ],
    },
  ],
};

// ---------- Lås 1: kritisk linje ----------
export const tasks = [
  { id: 'A', name: 'Tegne sleden', hours: 2, after: [] },
  { id: 'B', name: 'Kappe planker', hours: 3, after: ['A'] },
  { id: 'C', name: 'Damp-bøye meiene', hours: 5, after: ['A'] },
  { id: 'D', name: 'Male plankene', hours: 4, after: ['B'] },
  { id: 'E', name: 'Lage setet', hours: 2, after: ['B', 'C'] },
  { id: 'F', name: 'Feste meiene', hours: 3, after: ['C'] },
  { id: 'J', name: 'Strikke setetrekk', hours: 9, after: [] },
  { id: 'G', name: 'Montere alt', hours: 2, after: ['D', 'E', 'F', 'J'] },
  { id: 'H', name: 'Lakkere', hours: 3, after: ['G'] },
  { id: 'I', name: 'Pakke inn med sløyfe', hours: 1, after: ['H'] },
];

// ---------- Lås 2: KenKen 4 × 4 ----------
export const cages = [
  { cells: [[0, 0], [0, 1], [1, 1]], op: '+', value: 7 },
  { cells: [[0, 2], [0, 3], [1, 2]], op: '×', value: 8 },
  { cells: [[1, 0], [2, 0], [3, 0]], op: '+', value: 7 },
  { cells: [[1, 3], [2, 3], [2, 2]], op: '+', value: 6 },
  { cells: [[2, 1], [3, 1]], op: '−', value: 2 },
  { cells: [[3, 2], [3, 3]], op: '+', value: 7 },
];

// ---------- Lås 3: kasser på hylla (som «sjøslag») ----------
export const shelfLetters = ['NGHVØI', 'VUEDML', 'KFFKPL', 'IIREBB', 'EENMJK', 'BAÅLTB'];
export const shelfRows = [2, 2, 1, 1, 3, 0];
export const shelfCols = [1, 1, 3, 0, 1, 3];
export const boxes = [3, 2, 2, 1, 1];
