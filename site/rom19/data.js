// Rom 19 – Enigma-maskinen (vanskelig, CyberChef). Ren data (ingen DOM).
// Alle meldinger: Enigma I/M3 med 3 rotorer og reflektor B.

export const room = {
  id: 'rom19',
  title: 'Enigma-maskinen',
  subtitle: 'Fire meldinger fra Grinchens Enigma – og stadig mindre av innstillingene.',
  path: 'rom19/',
  locks: [
    {
      id: 'maskin',
      title: 'Lås 1 · Dagens innstillinger',
      hash: '99124b2b33865ce42407b41e98f8fc353a9a372f1ea8563e054627c1585abb05',
      hints: [
        'I CyberChef: søk opp «Enigma» og dra den inn i oppskriften. Velg «3-rotor» og reflektor B. «Left-hand rotor» er rotoren lengst til venstre.',
        'Venstre rotor II (ring B, start J), midten IV (ring U, start U), høyre I (ring L, start L). Plugboard: «GR IN CH». X betyr mellomrom.',
      ],
    },
    {
      id: 'start',
      title: 'Lås 2 · Den glemte startposisjonen',
      hash: '559af5100e005018b2f968970559470acb744a9662bc750f690f210100c9e8e4',
      hints: [
        'Alt er likt som i lås 1, bortsett fra startposisjonen til høyre rotor. Det er bare 26 muligheter – prøv dem én etter én.',
        'Se på klarteksten fra lås 1: Grinchen begynner alltid meldingene på samme måte. Når utdata begynner med HEIGRINCH, har dere funnet riktig bokstav.',
        'Startposisjonen til høyre rotor er Q.',
      ],
    },
    {
      id: 'stecker',
      title: 'Lås 3 · Kablene i steckerbrettet',
      hash: '2b5c06abb0e3685f7eb1dbf51198902bd8f6eae77972e74eb0534c85f38c0b0b',
      hints: [
        'Tallene er bokstaver: A = 1, B = 2, … Z = 26. Hvert tallpar er én kabel i plugboardet.',
        '11–14 er K og N. Plugboard-feltet skal inneholde «KN ES TA HU LY».',
      ],
    },
    {
      id: 'rotorer',
      title: 'Lås 4 · Rotorene i esken',
      hash: 'fff7ac4ab17367101cdbb68a70a1ef46ea6dbeec0025eab05c6e0d22fbc7a57e',
      hints: [
        'Hvilke tre tall fra 1, 2, 3 og 5 har summen 9? Bare én kombinasjon passer.',
        'Med rotor I, III og V: venstre må ha høyere nummer enn høyre, I kan ikke stå i midten, og III kan ikke stå til venstre. Rekkefølgen blir V – III – I.',
      ],
    },
  ],
};

export const messages = {
  maskin: {
    ciphertext: 'NVFUZ LSYWK AQFJE WXJMV THKGT TQVOR O',
    settings: [
      ['Rotorer (venstre → høyre)', 'II · IV · I'],
      ['Ringstilling', 'B · U · L'],
      ['Startposisjon', 'J · U · L'],
      ['Plugboard', 'GR IN CH'],
    ],
  },
  start: {
    ciphertext: 'OOTMN EWVKM TIWVL YERVU ABMBG YY',
    settings: [
      ['Rotorer (venstre → høyre)', 'II · IV · I'],
      ['Ringstilling', 'B · U · L'],
      ['Startposisjon', 'J · U · ?'],
      ['Plugboard', 'GR IN CH'],
    ],
  },
  stecker: {
    ciphertext: 'MMEXD OVOLR CFNXG BYCGL IZPTC',
    settings: [
      ['Rotorer (venstre → høyre)', 'V · II · III'],
      ['Ringstilling', 'N · I · S'],
      ['Startposisjon', 'S · E · N'],
      ['Plugboard', '11–14 · 5–19 · 20–1 · 8–21 · 12–25'],
    ],
  },
  rotorer: {
    ciphertext: 'JBSUM FBVXL WYZKP HVAQR KGGFQ YCQLH ZYXL',
    settings: [
      ['Rotorer (venstre → høyre)', '? · ? · ?'],
      ['Ringstilling', 'G · O · D'],
      ['Startposisjon', 'J · U · L'],
      ['Plugboard', 'PO LA RS'],
    ],
  },
};

export const rotorClues = [
  'Grinchen har fem rotorer: I, II, III, IV og V. Rotor IV ligger igjen i esken.',
  'Summen av de tre rotornumrene i maskinen er 9.',
  'Rotoren til venstre har høyere nummer enn rotoren til høyre.',
  'Rotor I står ikke i midten.',
  'Rotor III står ikke lengst til venstre.',
];
