// Rom 7 – Ekspedisjonen (vanskelig). Ren data (ingen DOM).

export const room = {
  id: 'rom7',
  title: 'Ekspedisjonen',
  subtitle: 'Grinchen har stjålet stjerna fra juletreet. Hent den tilbake fra toppen av Grinchfjellet.',
  path: 'rom7/',
  locks: [
    {
      id: 'broen',
      title: 'Lås 1 · Snøbroen i mørket',
      hash: 'c302254704fc1c0598f473f1993e81603d2ebc05216eabb87ef13fa139310fac',
      hints: [
        'Å la den raskeste følge alle over én og én virker smart, men er ikke det beste. Hva om de to tregeste går over sammen?',
        'Hvis de to tregeste går sammen, må noen raske stå klare på den andre siden for å løpe tilbake med lykta. Send de to raskeste over først.',
      ],
    },
    {
      id: 'glogg',
      title: 'Lås 2 · Gløggen i leiren',
      hash: '489cc982690e8d19e6a50b281ed70e33920b4dfa34e4efc4cc70f6e46e357d42',
      hints: [
        'Dere kan ikke måle «halvveis» – en helling stopper bare når kilden er tom eller målet er fullt. Bruk simulatoren og tell trekkene.',
        'Det finnes to naturlige strategier: start med å helle i 7-literen, eller start med å helle i 3-literen. Prøv begge helt til mål – den ene er kortere.',
      ],
    },
    {
      id: 'nim',
      title: 'Lås 3 · Grinchens polkagrisspill',
      hash: 'ed801c5a616eaaad370470588d4a795fceccb2cea49bde7d8bfcc135751edbe6',
      mode: 'set',
      hints: [
        'Jobb baklengs fra små hauger. Med 0 polkagriser igjen har den som skal trekke tapt. Med 1, 3 eller 4 kan man vinne med en gang. Hva med 2?',
        'En haug er «tapt» for den som skal trekke hvis alle trekk gir motstanderen en vinnende haug. Lag en tabell fra 0 til 30 – et mønster dukker opp.',
      ],
    },
    {
      id: 'toppen',
      title: 'Lås 4 · Døra på toppen',
      hash: '33489c5253ae58660a440264ce40a950271cc1e2af1250963171a68d5f60fcdf',
      hints: [
        'Summen av to firesifrede tall er under 20 000. Hva betyr det for P? Og hva må da G være for at det skal bli et femsifret tall?',
        'E + E slutter på E – da må E være 0. Se så på tierplassen: V + V gir K, og hundrerplassen A + A gir også K (kanskje med mente).',
      ],
    },
  ],
};

// ---------- Lås 1: bro og lykt ----------

export const bridge = {
  capacity: 2,
  hikers: [
    { navn: 'Pil', min: 1, ikon: '🏃' },
    { navn: 'Fia', min: 2, ikon: '⛷️' },
    { navn: 'Bamse', min: 7, ikon: '🧸' },
    { navn: 'Gubben', min: 10, ikon: '🧓' },
    { navn: 'Bestefar Nisse', min: 15, ikon: '🎅' },
  ],
};

// ---------- Lås 2: kannene ----------

export const jugs = {
  names: ['Gryta', 'Kanne A', 'Kanne B'],
  capacities: [10, 7, 3],
  start: [10, 0, 0],
  target: [5, 5, 0],
};

// ---------- Lås 3: polkagrisspillet ----------

export const nimGame = {
  moves: [1, 3, 4],
  min: 20,
  max: 30,
};

// ---------- Lås 4: bokstavregning ----------

export const cryptarithm = {
  addends: ['GAVE', 'GAVE'],
  sum: 'PAKKE',
};
