// Rom 8 – Lysfabrikken (vanskelig). Ren data (ingen DOM).

export const room = {
  id: 'rom8',
  title: 'Lysfabrikken',
  subtitle: 'Fabrikken som lager alle julelysene i verden er i nødmodus. Bestå fire kontrollsjekker.',
  path: 'rom8/',
  locks: [
    {
      id: 'lysslynge',
      title: 'Lås 1 · Testslyngen',
      hash: '78be5dff4d90f519c9d02ba56d7c0ea8b648125bb76309dce5c56970037e33b9',
      hints: [
        'Pærene mellom de grønne skillene kommer alltid i grupper på fem. Tenk av = 0 og på = 1.',
        'Les hver gruppe som et binært tall (16 – 8 – 4 – 2 – 1), og gjør tallet om til en bokstav: A = 1, B = 2, … Z = 26.',
      ],
    },
    {
      id: 'kretskort',
      title: 'Lås 2 · Kretskortet',
      hash: 'c0b65b5adacde554fbde6c49c9833ad220e667d2213f6c52afd4284088b34d3b',
      hints: [
        'Start med lampene som gir sterkest krav. ⭐3 krever at både B og E er av. Hva betyr det for ⭐4?',
        'Når B og E er av, må ⭐4 få strøm fra A OG C. Da gjenstår bare D – sjekk ⭐1, ⭐2 og ⭐3 med D av og på.',
      ],
    },
    {
      id: 'pixelpynt',
      title: 'Lås 3 · Pikselpynten',
      hash: 'b3aadd952d524a97862cbb549aaa08c81ebb40c5735da12afef708b0ec2ddaea',
      hints: [
        'Tallene sier hvor lange de sammenhengende blokkene med lys er, i rekkefølge. Mellom to blokker er det minst én mørk rute. 0 betyr at hele kolonnen er mørk.',
        'De mørke kolonnene deler bildet i fem bokstaver, hver tre ruter bred. Kolonner med «5» er en hel loddrett strek. Løs én bokstav om gangen.',
      ],
    },
    {
      id: 'lysbrett',
      title: 'Lås 4 · Kontrollpanelet',
      hash: 'ac59930f22b0809a0834e70e1894faaaae5ec28dbbbcba83876b49366c6f5f20',
      mode: 'set',
      hints: [
        'Rekkefølgen trykkene skjer i spiller ingen rolle, og å trykke to ganger på samme knapp er det samme som å ikke trykke. Et svar er altså en samling knapper.',
        '«Jag lyset nedover»: for hver lampe som lyser i rad 1, trykk på knappen rett under den i rad 2. Gjør det samme rad for rad. Det som lyser i nederste rad til slutt, avgjør hva dere må trykke i øverste rad. Det finnes flere løsninger – finn den med færrest trykk.',
      ],
    },
  ],
};

// ---------- Lås 1: lysslyngen ----------

/** Hver gruppe er fem pærer (1 = på, 0 = av), adskilt av grønne pærer. */
export const lightGroups = ['00111', '01100', '01001', '10100', '10100', '00101', '10010'];

// ---------- Lås 2: kretskortet ----------

export const switches = ['A', 'B', 'C', 'D', 'E'];

/** Porter i rekkefølge. op: OG, ELLER, XOR, IKKE-OG, IKKE-ELLER. */
export const gates = [
  { out: 'P', op: 'XOR', in: ['A', 'B'] },
  { out: 'Q', op: 'IKKE-OG', in: ['B', 'C'] },
  { out: 'R', op: 'ELLER', in: ['C', 'E'] },
  { out: 'S', op: 'XOR', in: ['D', 'E'] },
  { out: 'U', op: 'IKKE-ELLER', in: ['B', 'E'] },
  { out: 'V', op: 'OG', in: ['A', 'C'] },
  { out: 'W', op: 'OG', in: ['B', 'E'] },
  { out: '⭐1', op: 'OG', in: ['P', 'R'] },
  { out: '⭐2', op: 'OG', in: ['Q', 'D'] },
  { out: '⭐3', op: 'OG', in: ['S', 'U'] },
  { out: '⭐4', op: 'ELLER', in: ['V', 'W'] },
];

export const lamps = ['⭐1', '⭐2', '⭐3', '⭐4'];

export const OPS = {
  OG: (a, b) => a && b,
  ELLER: (a, b) => a || b,
  XOR: (a, b) => a !== b,
  'IKKE-OG': (a, b) => !(a && b),
  'IKKE-ELLER': (a, b) => !(a || b),
};

/** Regner ut alle signalene for en bryterstilling, f.eks. { A: true, B: false, … }. */
export function evaluateCircuit(input) {
  const v = { ...input };
  for (const g of gates) v[g.out] = OPS[g.op](v[g.in[0]], v[g.in[1]]);
  return v;
}

// ---------- Lås 3: nonogram ----------

export const nonogram = {
  rows: [
    [2, 1, 3, 2, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1],
    [2, 1, 1, 1, 1, 2],
    [1, 1, 1, 1, 1, 1, 1, 1],
    [2, 3, 3, 1, 1, 1, 1],
  ],
  cols: [[5], [1, 1, 1], [1, 1], [], [5], [1], [1], [], [1, 1], [5], [1, 1], [], [5], [1], [4], [], [5], [1], [2, 2]],
};

// ---------- Lås 4: lys av/på ----------

/** 1 = lampen lyser. Rader 1–5 ovenfra, kolonner A–E fra venstre. */
export const panel = ['11110', '11011', '10101', '11101', '11010'];
