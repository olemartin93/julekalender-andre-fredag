// Rom 3 – Mysteriet på verkstedet. Ren data (ingen DOM).
// Dørloggen ligger i data/dorlogg.json og lastes kun "i bakgrunnen".

export const room = {
  id: 'rom3',
  title: 'Mysteriet på verkstedet',
  subtitle: 'Natt til 1. desember stoppet pakkebåndet. Noen saboterte det – finn ut hvem, når og hvordan.',
  path: 'rom3/',
  locks: [
    {
      id: 'vitner',
      title: 'Lås 1 · Vitneavhørene',
      mode: 'set',
      hash: '51686583414f524fa3c6d7ccd4fa8235a7e3ed607d6798d66734aa3654b687dc',
      hints: [
        'Anta at én bestemt nisse snakker sant, og se hva det tvinger de andre til å være. Får du en selvmotsigelse, var antagelsen feil.',
        'Snø sier at Mistel og Bjelle er av samme type. Kanel sier at Bjelle lyver. Kan Kanel og Bjelle være av samme type?',
      ],
    },
    {
      id: 'dorlogg',
      title: 'Lås 2 · Dørloggen',
      hash: '46717d9b08a1547ac347a47362b11865b525c2a959eaa0da792764961d1d5d5c',
      hints: [
        'Skjermen er død, men siden har faktisk hentet loggen. Utviklerverktøy (F12) → fanen «Nettverk/Network» → last siden på nytt.',
        'Bare hendelser for Pakkesalen er relevante. Finn tidsrom der nøyaktig én nisse er inne – og husk at bare løgnere er mistenkte.',
      ],
    },
    {
      id: 'lapp',
      title: 'Lås 3 · Lappen i skapet',
      hash: 'ec569f72d1f5177acabe7475b09a1029a6e6d4515af703c091b34d2a6953235c',
      hints: [
        'Hvem skrev lappen? Det siste ordet er nok en underskrift – og ordet foran er en hilsen.',
        'Når dere har underskriften og hilsenen, se etter ord med kjent mønster: _RIN_HEN, G_ORT …',
      ],
    },
  ],
};

export const suspects = ['Bjelle', 'Kanel', 'Mistel', 'Pepper', 'Snø'];

export const statements = [
  ['Bjelle', 'Kanel og Pepper snakker ikke begge sant.'],
  ['Kanel', 'Bjelle lyver.'],
  ['Mistel', 'Nøyaktig to av oss fem lyver.'],
  ['Pepper', 'Snø og jeg er av samme type – enten snakker vi begge sant, eller så lyver vi begge.'],
  ['Snø', 'Mistel og Bjelle er av samme type.'],
];

export const machineReport = [
  'MASKINRAPPORT · Pakkebånd 3',
  '23:58  Båndet stoppet. Feilkode: SENSOR_DRIFT',
  'Analyse: Sensoren ble manipulert en gang mellom 23:10 og 23:58.',
  'Analyse: Manipulasjonen tok minst 10 sammenhengende minutter.',
  'Analyse: Ingen andre var i Pakkesalen mens det skjedde.',
];

export const cipherWords = [
  '🎶🦌🌰', '🎄🥛🦌🛷🎁🧦🔔🛷.', '⛄🍬🎅🎅🔔🛷', '🔔🥛', '🎄⛄🍬🥛🎶.', '⛄🔔🎄', '🎅🥛🍭🐧🎶🔔', '🔔🛷',
  '🍊🌟🎄🛷🔔🎶', '🧤🌟🌟', '🎀🔔🛷🎀🍬🥛🔔🛷', '🎀🌟🌟', '🎅🌟🌟🛷🍪🔔🎶', '🎀🎶🍬🧤🧤🔔🎶.', '🧦🦌🌰🎀🔔🛷',
  '🧤🔔🧤🧤🔔🥛',
];

/** Den avrevne biten av kodenøkkelen som ble funnet sammen med lappen. */
export const tornKey = [
  ['🌟', 'A'],
  ['🍬', 'O'],
  ['🎶', 'T'],
];

export const lappQuestion = 'Hvilken gjenstand ble brukt til sabotasjen?';
