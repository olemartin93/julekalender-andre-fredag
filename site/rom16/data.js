// Rom 16 – Nissens gamle mobil (lett). Ren data (ingen DOM).

export const room = {
  id: 'rom16',
  title: 'Nissens gamle mobil',
  subtitle: 'En SMS av tall, et nummer av bokstaver og en melding skrevet på feil taster.',
  path: 'rom16/',
  locks: [
    {
      id: 'sms',
      title: 'Lås 1 · SMS-en',
      hash: 'f3ebe7eb72cab215bc20fd23c6d2e3abe387df737cd235f47eddd2d317944f99',
      hints: [
        'På gamle mobiler trykket man flere ganger på samme tast for å få neste bokstav: 2 = A, 22 = B, 222 = C. 0 er mellomrom.',
        'Første ord: 44 = H, 33 = E, 444 = I. Fortsett gruppe for gruppe – siste ord er koden.',
      ],
    },
    {
      id: 'nummer',
      title: 'Lås 2 · Nissens hotline',
      hash: '7a4e4056f9743ed9cd833f6021708205f9275d03ffa0ade1b8a5acb1fd504978',
      hints: [
        'Hver bokstav står på en tast. Bytt hver bokstav med tallet på tasten den står på.',
        'S står på 7, L på 5 og E på 3. Svaret er åtte sifre.',
      ],
    },
    {
      id: 'tastatur',
      title: 'Lås 3 · De nye vottene',
      hash: 'f41313820a0e3696b2a10630a2ac6332e53507cc3e25c8f579b00ed2c6e0773a',
      hints: [
        'Med votter traff nissen tasten rett til høyre for den han skulle trykke på. Se på tastaturet: «j» ligger rett til høyre for «h».',
        'Bytt hver bokstav med tasten til venstre for den: j → h, r → e, o → i. Første ord blir «hei».',
      ],
    },
  ],
};

export const keypad = [
  ['1', ''],
  ['2', 'ABC'],
  ['3', 'DEF'],
  ['4', 'GHI'],
  ['5', 'JKL'],
  ['6', 'MNO'],
  ['7', 'PQRS'],
  ['8', 'TUV'],
  ['9', 'WXYZ'],
  ['*', ''],
  ['0', '␣'],
  ['#', ''],
];

// ---------- Lås 1: multitap ----------
export const smsDigits =
  '44 33 444 0 333 777 2 0 66 444 7777 7777 33 66 0 55 666 3 33 66 0 33 777 0 6 2 66 3 2 777 444 66';

// ---------- Lås 2: bokstaver → tall ----------
export const hotlineWord = 'SLEDEHUS';

// ---------- Lås 3: forskjøvet tastatur ----------
export const keyboardRows = ['qwertyuiopå', 'asdfghjkløæ', 'zxcvbnm,.-'];
export const mittenText =
  'jro jro. jrt rt moddrm ohkrm- krh jst lkæåy mur bpyyrt ph ytrggrt ollr ysdyrmr- lpfrm rt dlojpåå';
