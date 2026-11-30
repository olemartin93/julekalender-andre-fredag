// Rom 1 – Grinchens bakdør. Ren data (ingen DOM), slik at testene kan importere den.
// Svarene finnes kun som PBKDF2-hasher.

export const room = {
  id: 'rom1',
  title: 'Grinchens bakdør',
  subtitle: 'Grinchen har hacket nissens gaveserver. Bryt dere inn igjen før julaften!',
  path: 'rom1/',
  locks: [
    {
      id: 'kilde',
      title: 'Lås 1 · Tilgang nektet',
      hash: 'ab53ea905073f75f8e07fe680106c65bb9a20a063ef94a5ba8985ee8ee24abfc',
      hints: [
        'Det som vises på skjermen er ikke alt som finnes på siden. Hvordan ser siden ut «under panseret»?',
        'Høyreklikk → «Vis sidekilde» (Ctrl+U) eller marker all tekst med Ctrl+A. Se også i <head>.',
      ],
    },
    {
      id: 'konsoll',
      title: 'Lås 2 · Bakdøren',
      hash: 'fdb9291c597d37000bd3e0005ab2669a558c955af1cd4962c67f53188288ea7f',
      hints: [
        'Les notat.txt nøye: tre betingelser må være oppfylt samtidig for hver linje i loggen.',
        'Se nøye på vertsnavnene i loggen. Ikke alt som ligner grinch-pc er grinch-pc.',
      ],
    },
    {
      id: 'vigenere',
      title: 'Lås 3 · Den krypterte beskjeden',
      hash: '6cd9d6fc9670503bed3f813b252a215b6ef32d7c9b1845484f1e8840fd730b0a',
      hints: [
        'Udelelige tall = primtall: 2, 3, 5, 7, 11 …  Les bokstavene i stigende rekkefølge etter dørnummer.',
        'Vigenère: trekk nøkkelbokstavens posisjon (A=0) fra hver bokstav. Hopp over mellomrom og tegn – nøkkelen går bare videre på bokstaver.',
      ],
    },
    {
      id: 'verksted',
      title: 'Lås 4 · Den bestukne nissen',
      hash: '48a26c611a9eda5b02fe1935ca4b6f41733facad222c9b6bcef4aec846070d49',
      hints: [
        'Tegn et rutenett: 5 boder × (navn, lue, snacks, verktøy). Start med hintene som gir faste plasser.',
        'Grøten står i bod 5. Sag og lim står ved siden av hverandre – hvor er det plass til dem?',
      ],
    },
    {
      id: 'superpassord',
      title: 'Lås 5 · Superpassordet',
      hash: '7cf2f6b98433bea97d4741989331a6a014d9bef7dce4d0dd15593a41dae2a08f',
      hints: [
        'svar[0] er svaret på lås 1, svar[1] på lås 2 osv.',
        'JavaScript teller fra 0: "NISSE"[0] er "N".',
      ],
    },
  ],
};

// ---------- Lås 1: fragmenter som er gjemt i index.html ----------

// ---------- Lås 2: filene i grinch-konsollen ----------

export const files = {
  'notat.txt': [
    'Husk-lapp til meg selv:',
    'Nøkkelen til hemmelig.enc er SUMMEN av portnumrene for alle innlogginger',
    'som var VELLYKKET (status=OK), gjort av MEG (user=grinch),',
    'fra MIN EGEN maskin (host=grinch-pc).',
    'IKKE skriv nøkkelen ned noe sted!   – G',
  ].join('\n'),
  'tilgang.log': [
    '2026-11-27 20:14:02 host=nisse-ws07  user=bjelle  port=22    status=OK',
    '2026-11-27 21:02:11 host=grinch-pc   user=grinch  port=2222  status=OK',
    '2026-11-27 21:02:58 host=grinch-pc   user=grinch  port=2223  status=FAILED',
    '2026-11-27 22:17:09 host=grinch-pc   user=grinch  port=4040  status=FAILED',
    '2026-11-27 22:17:30 host=grinch-pc   user=grinch  port=4041  status=OK',
    '2026-11-27 23:50:45 host=nisse-ws02  user=kanel   port=443   status=OK',
    '2026-11-28 01:12:56 host=grinch-pc   user=max     port=8080  status=OK',
    '2026-11-28 03:44:02 host=grlnch-pc   user=grinch  port=1337  status=OK',
    '2026-11-28 07:30:00 host=nisse-ws02  user=grinch  port=22    status=OK',
    '2026-11-28 08:15:19 host=nisse-ws07  user=bjelle  port=22    status=FAILED',
    '2026-11-28 11:11:11 host=grinch-pc   user=grinch  port=1225  status=OK',
    '2026-11-28 11:12:40 host=grinch-pc   user=grinch  port=1225  status=FAILED',
    '2026-11-28 13:37:00 host=grinch-pc   user=max     port=2412  status=FAILED',
    '2026-11-28 16:20:04 host=grinch-pc2  user=grinch  port=5555  status=OK',
    '2026-11-28 19:45:51 host=grinch-pc   user=grinch  port=31337 status=OK',
    '2026-11-28 21:01:33 host=nordpolen   user=nissen  port=24    status=OK',
    '2026-11-29 00:00:01 host=grinch-pc   user=grinch  port=443   status=TIMEOUT',
    '2026-11-29 00:00:09 host=grinch-pc   user=grinch  port=443   status=FAILED',
    '2026-11-29 02:22:22 host=grinch-pc   user=grinch  port=9999  status=OK',
    '2026-11-29 02:23:10 host=grinch-pc   user=grincher port=7777 status=OK',
    '2026-11-29 04:04:04 host=grinch-pc   user=grinch  port=404   status=NOT_FOUND',
    '2026-11-29 06:58:12 host=nisse-ws11  user=mistel  port=3389  status=OK',
  ].join('\n'),
  'hemmelig.enc':
    'dALG6Ydkncpc+FMzcWpQpALqObTMFgt+ni/Wf1pENiq4dVyg2Lo33d9zUWjezB+EPW4Pkyrf3jAatr8h6omLtFl6IVF5ewD+4x4jM0w9Ob8cWMTZBA/heQ5g3JMm/4Isv+Hld7D3sh4itEtjs6pKHYcUntIXjxYmjHdvJHBKT59N+UgfSqva816Q7ciP19gVT9p83bFqaKRC2chRGztxz8o6kb+vMn41y/cXbl3vsSVk/L8ESGxwktUuRdZfQnpbaGtcbKHQvbzi/zy3TRAtLU/juIPCGnogtIOU03LXtQMSCsuG7sZ7T0ChQJMp70tntMEkVw==',
};

/** Grinchens hjemmesnekrede "kryptering": XOR med en xorshift32-nøkkelstrøm. */
export function keystream(key, length) {
  let s = Number(key) >>> 0 || 1;
  const out = new Uint8Array(length);
  for (let i = 0; i < length; i++) {
    s ^= s << 13;
    s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5;
    s >>>= 0;
    out[i] = s & 0xff;
  }
  return out;
}

export function base64ToBytes(b64) {
  const bin = atob(b64);
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

export function xorDecrypt(b64, key) {
  const bytes = base64ToBytes(b64);
  const ks = keystream(key, bytes.length);
  return new TextDecoder('utf-8', { fatal: false }).decode(bytes.map((b, i) => b ^ ks[i]));
}

// ---------- Lås 3: adventskalender + Vigenère ----------

/** Bokstav bak hver av de 24 lukene (indeks 0 = luke 1). */
export const calendarLetters = [
  'F', 'J', 'U', 'A', 'L', 'L', 'E', 'S', 'K', 'S', 'K', 'P',
  'V', 'O', 'R', 'H', 'E', 'A', 'L', 'H', 'A', 'H', 'D', 'A',
];

/** Rekkefølgen lukene vises i på skjermen (stokket, som en ekte adventskalender). */
export const calendarLayout = [
  17, 4, 22, 9, 1, 14, 20, 7, 12, 24, 3, 16, 10, 19, 5, 23, 2, 13, 8, 21, 15, 6, 18, 11,
];

export const vigenereCiphertext =
  'KLL NYWFPW, JAPRDZV. RURHNLOI LLU PDPQD BEGHWY T IX WYYNNL FRNZV TVNH. QSB VE VRVGP MXI XCHWAPV NZVP NXXPSBYIE PJHOIVBEGH.';

// ---------- Lås 4: logikkgåten ----------

export const workshop = {
  intro:
    'Grinchen har bestukket én av de fem verkstednissene med en pose godteri. Nissene jobber i hver sin bod, nummerert 1–5 fra venstre mot høyre. Hver nisse har sin egen luefarge, sin egen favorittsnacks og sitt eget verktøy.',
  attributes: {
    Navn: ['Eirik', 'Halvor', 'Jonas', 'Sigrid', 'Tuva'],
    Lue: ['blå', 'grønn', 'gull', 'hvit', 'rød'],
    Snacks: ['grøt', 'kokosbolle', 'mandarin', 'marsipan', 'pepperkaker'],
    Verktøy: ['hammer', 'lim', 'malerkost', 'sag', 'skrutrekker'],
  },
  clues: [
    'Tuva jobber i en av de to endebodene.',
    'Nissen med blå lue jobber rett til høyre for nissen med gullue.',
    'Nissen som elsker marsipan, har hvit lue.',
    'Halvor bruker sag.',
    'Sagen brukes i boden rett til venstre for boden der limet brukes.',
    'Grøten spises i bod 5.',
    'Eirik har blå lue.',
    'Den som spiser pepperkaker, jobber ved siden av nissen med rød lue.',
    'Malerkosten tilhører nissen som spiser kokosboller.',
    'Sigrid jobber rett til venstre for Eirik.',
    'Hammeren tilhører nissen med rød lue.',
    'Skrutrekkeren tilhører grøtspiseren.',
  ],
  question:
    'Grinchen bestakk nissen som elsker marsipan. Hva heter den bestukne nissen?',
};

// ---------- Lås 5: superpassordet ----------

export const superpasswordCode = 'const superpassord = svar[2][6] + svar[0][5] + svar[1][1] + svar[3][2];';
