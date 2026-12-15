// Rom 13 – Gavelageret (middels, logikk + CyberChef). Ren data (ingen DOM).

export const room = {
  id: 'rom13',
  title: 'Gavelageret',
  subtitle: 'Styr lagerroboten, finn de falske pakkene og les den krypterte loggen.',
  path: 'rom13/',
  locks: [
    {
      id: 'robot',
      title: 'Lås 1 · Robotprogrammene',
      hash: 'aaff2f06f146558a78d519b4d55486fdef1f3b6be1aced635ade8f262f2be0e0',
      hints: [
        'Følg hvert program med fingeren på kartet. Roboten starter alltid i ladestasjonen nede til venstre med nesa mot nord (oppover). Husk å snu før dere går: «H» betyr snu mot høyre uten å flytte seg.',
        '«2(3F H)» betyr «3F H 3F H». Første program, «4F H 3F», går fire ruter opp, snur mot øst og går tre ruter til høyre. Bokstavene ved endepunktene staver et annet ord for nisse.',
      ],
    },
    {
      id: 'strekkode',
      title: 'Lås 2 · De falske pakkene',
      hash: 'fe53f27aa3d5347d97c17e79c150908953a2c0ae209958e061a000b629d29e17',
      mode: 'set',
      hints: [
        'Gang sifrene annenhver gang med 1 og 3 (første siffer med 1, andre med 3 osv.) for de tolv første sifrene, og legg sammen. Kontrollsifferet er det som mangler opp til nærmeste tier.',
        'Eksempel: summen 87 gir kontrollsiffer 3 (fordi 87 + 3 = 90). Er summen 90, blir kontrollsifferet 0. Tre av pakkene har feil kontrollsiffer – svar med pakkenumrene, f.eks. «1 2 3».',
      ],
    },
    {
      id: 'logg',
      title: 'Lås 3 · Den krypterte loggen',
      hash: '38ce0a43bb7ed6fea4a2dd54bc7d0a4fe7aa929711934c870cc08b63d6b8ebf9',
      hints: [
        'Teksten består bare av store bokstaver A–Z og sifrene 2–7. Det er kjennetegnet på Base32 – en slektning av Base64.',
        'Bruk «From Base32» i CyberChef. Koden står til slutt i loggen.',
      ],
    },
  ],
};

// ---------- Lås 1: robot ----------
// Rad 0 er øverst. Ruta «.» nede til venstre er ladestasjonen.
export const grid = ['YEVMTPC', 'SÅDPKYÆ', 'LHETÆÅH', 'RUHLOKB', 'ÅVATSYM', 'KÅÅHKOY', '.EGUGSJ'];
export const programs = ['4F H 3F', 'F H 5F', '2(3F H) 2V 3F', 'H 6F V 2(2F V) H F', '3(2F H) F'];

// ---------- Lås 2: EAN-13 ----------
export const barcodes = [
  '7063833687063',
  '7083807609492',
  '7052565522742',
  '7010188200751',
  '7022043016397',
  '7089502010314',
  '7083563005167',
  '7093369389797',
];

// ---------- Lås 3: Base32 ----------
export const logBase32 = 'JRHUORZAGE2C4MJSHIQFI4TVMNVSAMZAOBQXE23FOJ2C4ICOPEQGYYLHMVZHG2TFMYWWW33EMU5CAUCBJRGEKTGDTBDFIRKS';
