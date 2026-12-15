// Rom 23 – Kodeverkstedet (middels). Ren data (ingen DOM).

export const room = {
  id: 'rom23',
  title: 'Kodeverkstedet',
  subtitle: 'Regex-kryssord, et program å følge og en databasespørring.',
  path: 'rom23/',
  locks: [
    {
      id: 'regex',
      title: 'Lås 1 · Regex-kryssordet',
      hash: '9aacafaa2991831887f4f4e8e68633b5ce2d7c6677f178397c910c435dae2214',
      hints: [
        'Hver rad må passe med regexen til venstre, og hver kolonne med regexen over. [MN] betyr M eller N, [^I] betyr alt unntatt I, R? betyr «kanskje en R», og ^ og $ betyr start og slutt.',
        'Rad 2 er KET eller KIT, og rad 3 er IDA eller ADA. Kolonne 1 slutter på I – da må rad 3 være IDA. Kolonne 2 starter med Æ eller Ø.',
      ],
    },
    {
      id: 'program',
      title: 'Lås 2 · Programmet uten skjerm',
      hash: '8b9002b71fc4a9e1542a0bf19cd596e6b948b08f8c3eca364c5a565210cb1db2',
      hints: [
        'Følg programmet steg for steg og skriv ned x og teller etter hver runde. Første runde: 2026 er ikke delelig med 3, men er partall – x blir 1013 og teller 1.',
        'Tallene blir 2026, 1013, 1014, 338, 169, 170, 85 … Fortsett til x er 1, og tell rundene. (Eller skriv programmet i konsollen!)',
      ],
    },
    {
      id: 'sql',
      title: 'Lås 3 · Ønskedatabasen',
      hash: 'ed7637d60a25f767981ec99fff53c7b71aefc32d92115c9af869ae637f699cd0',
      hints: [
        'Ta det i rekkefølge: WHERE filtrerer rader, ORDER BY … DESC sorterer fra dyrest til billigst, og LIMIT 1 OFFSET 1 hopper over den første raden og tar den neste.',
        'Bare snille barn under 10 år er med – 10 år er ikke under 10. Sortert etter pris er Dukkehus øverst. OFFSET 1 hopper over den.',
      ],
    },
  ],
};

// ---------- Lås 1: regex-kryssord ----------
export const regexRows = ['^[MN][ØO][RT]$', '^K[EI]T$', '^(ID|AD)A$'];
export const regexCols = ['^[MK]+I$', '^[ÆØ][^I]D$', '^R?[TS][AO]$'];

// ---------- Lås 2: pseudokode ----------
export const program = `x = 2026
teller = 0
så lenge x > 1:
    hvis x er delelig med 3:
        x = x / 3
    ellers hvis x er et partall:
        x = x / 2
    ellers:
        x = x + 1
    teller = teller + 1
skriv ut teller`;

// ---------- Lås 3: SQL ----------
export const wishTable = {
  columns: ['id', 'navn', 'alder', 'snill', 'onske', 'pris'],
  rows: [
    [1, 'Emma', 7, 'ja', 'Dukkehus', 899],
    [2, 'Oliver', 9, 'nei', 'Drone', 1299],
    [3, 'Nora', 6, 'ja', 'Sparkesykkel', 649],
    [4, 'Jakob', 11, 'ja', 'Modelltog', 1499],
    [5, 'Sofie', 8, 'ja', 'Tegnesett', 249],
    [6, 'Lucas', 10, 'ja', 'Teleskop', 999],
    [7, 'Ella', 9, 'ja', 'Akebrett', 549],
    [8, 'Filip', 5, 'ja', 'Lekebil', 199],
  ],
};
export const query = `SELECT onske
FROM onskeliste
WHERE snill = 'ja' AND alder < 10
ORDER BY pris DESC
LIMIT 1 OFFSET 1;`;
