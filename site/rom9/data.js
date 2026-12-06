// Rom 9 – Nissens hemmelige arkiv (vanskelig). Ren data (ingen DOM).

export const room = {
  id: 'rom9',
  title: 'Nissens hemmelige arkiv',
  subtitle: 'Arkivaren gikk av med pensjon og tok med seg nøklene. Heldigvis var hun glad i gåter.',
  path: 'rom9/',
  locks: [
    {
      id: 'skytale',
      title: 'Lås 1 · Lærremsa',
      hash: 'ae6b8760896d277559c6f84d9e474e1d0f1ca474270ea9f796f5d55f88856200',
      hints: [
        'Dette er en skytale – et av verdens eldste krypteringsverktøy. Remsa ble viklet rundt en kantet stav, og beskjeden ble skrevet langs staven.',
        'Antall kanter på staven bestemmer hvor mange rader beskjeden står på. Prøv alle tykkelsene i verktøyet til radene kan leses som norsk.',
      ],
    },
    {
      id: 'klokkene',
      title: 'Lås 2 · Klokketårnet',
      hash: 'a4a3e51f707ccfbbe0e766016ebefbfa0fe78dc6d609974652bf7e0df27a9e78',
      hints: [
        'Hvert tegn består av to tall: antall slag i første gruppe og antall slag i andre gruppe. Ingen gruppe har mer enn fem slag. Det finnes en klassisk 5×5-tabell for alfabetet …',
        'Polybius-kvadratet: rad 1 = A B C D E, rad 2 = F G H I K, rad 3 = L M N O P, rad 4 = Q R S T U, rad 5 = V W X Y Z (J deler rute med I). Første tall er raden, andre er kolonnen.',
      ],
    },
    {
      id: 'sudoku',
      title: 'Lås 3 · Bokstavsudokuen',
      hash: 'e8ce66a1fe8d495d04c40f67230adba604e6864883426c7c0f7a747253ba4f26',
      hints: [
        'Hver rad, hver kolonne og hver av de seks boksene (2 rader × 3 kolonner) skal inneholde bokstavene A, E, G, L, N og R nøyaktig én gang.',
        'Let etter en rad, kolonne eller boks der bare få bokstaver mangler, og sjekk hvilke bokstaver som allerede står i de kryssende radene og kolonnene. Seglene staver et ord som passer godt i en julefortelling.',
      ],
    },
    {
      id: 'dagboka',
      title: 'Lås 4 · Nissens dagbok',
      hash: 'd857a1338e68b1d6a573655f40908f2d39f7f30691602e193c13e54d208c4258',
      hints: [
        'Hver kode er tre tall. Det første tallet er en linje i dagboka.',
        'Linje – ord – bokstav. «1-3-3» betyr tredje bokstav i tredje ord på første linje. Tankestreker er ikke ord.',
      ],
    },
  ],
};

// ---------- Lås 1: skytale ----------

/** Lærremsa slik den ser ut når den er viklet av staven. */
export const skytaleStrip = 'KEKBROTILUDTVETEIEKHOLTKORAESHDRRPO';

export const skytaleRange = [2, 10];

/** Radene når remsa er viklet rundt en stav med `faces` kanter. */
export function wrapStrip(strip, faces) {
  return Array.from({ length: faces }, (_, r) => [...strip].filter((_, i) => i % faces === r).join(''));
}

// ---------- Lås 2: klokkene (bankekode) ----------

/** Hvert tegn er [slag i første gruppe, slag i andre gruppe]. */
export const bellCode = [
  [2, 1],
  [5, 4],
  [4, 2],
  [5, 1],
  [1, 5],
  [4, 2],
  [2, 5],
  [1, 5],
  [4, 2],
  [2, 4],
];

// ---------- Lås 3: bokstavsudoku ----------

export const letterSudoku = {
  symbols: ['A', 'E', 'G', 'L', 'N', 'R'],
  boxRows: 2,
  boxCols: 3,
  grid: ['..L.NG', 'E..LA.', '.REA..', 'G....N', '.N..L.', '...N..'],
  /** Rutene med segl (rad, kolonne), lest ovenfra og ned. */
  sealed: [
    [0, 3],
    [1, 2],
    [2, 4],
    [3, 1],
    [4, 5],
    [5, 4],
  ],
};

// ---------- Lås 4: bokchiffer ----------

export const diaryDate = '24. desember 1923';

export const diary = [
  'Julaften i nisseverkstedet. Det har snødd i tre dager, og reinsdyrene er urolige.',
  'Mor Nisse har bakt sju slag, men smultringene forsvant i natt.',
  'Jeg mistenker nissene på lageret – de hadde sukker i skjegget.',
  'Sleden er smurt, seletøyet er lappet og kartet er tegnet på nytt.',
  'Rudolf har forkjølelse, så nesen hans lyser svakere enn før.',
  'Kristoffer, den yngste nissen, gråt fordi han ikke fikk bli med.',
  'Jeg lovet ham at han kan styre sleden neste år.',
  'Nå er klokken snart tolv. Kakao, ullsokker og en siste sjekk av listene.',
  'Alt er klart. Stjernene skinner, og lykten står tent i vinduet.',
  'God jul til alle – store og små.',
];

export const diaryCode = ['1-3-3', '4-1-6', '1-6-3', '4-8-1', '7-7-4', '1-11-7', '4-3-1', '7-2-5', '10-4-1', '3-5-1', '6-10-2'];
