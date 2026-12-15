// Rom 20 – IT-avdelingen (middels, utviklerverktøy + CyberChef). Ren data (ingen DOM).

export const room = {
  id: 'rom20',
  title: 'IT-avdelingen',
  subtitle: 'Beskjeder gjemt i farger, i tomrom og i en innloggingslogg.',
  path: 'rom20/',
  locks: [
    {
      id: 'farger',
      title: 'Lås 1 · Malingsspannene',
      hash: '4f5ab2b0158011c4cfc68baa478c2518f2820cbe617ef9cf869e8ec22442d7a7',
      hints: [
        'Hver farge har en heksadesimal fargekode, som #4b4f44. Høyreklikk på et spann og velg «Inspiser» (eller bruk fargepipetten i utviklerverktøyene) for å se koden.',
        'Hver fargekode er tre bytes. Sett sammen alle seks kodene uten # og bruk «From Hex» i CyberChef. Første spann gir «KOD».',
      ],
    },
    {
      id: 'blank',
      title: 'Lås 2 · Det tomme brevet',
      hash: 'ad9457c18ccb08dd9409f75eccb8ab90356ad3b80650a961fdaa5591dc0f7ec7',
      hints: [
        'Marker teksten med musa: mellom linjene ligger det «tomme» linjer som består av mellomrom og tabulatorer. Mellomrom = 0, tabulator = 1. Åtte tegn per linje = én bokstav.',
        'CyberChef: «Filter» med regex ^[ \\t]+$ (behold bare de tomme linjene), «Find / Replace» mellomrom → 0, «Find / Replace» \\t → 1 (velg «Extended»), og til slutt «From Binary».',
      ],
    },
    {
      id: 'logg',
      title: 'Lås 3 · Innloggingsloggen',
      hash: '9ef17dd9641f07cada0e60899d94311f905971df1b6b899c5690f87a6883155a',
      hints: [
        'Tallene er Unix-tid: antall sekunder siden 1. januar 1970 (UTC). Bruk «From UNIX Timestamp» i CyberChef.',
        'Pass på: én linje er i millisekunder (13 sifre) – del på 1000, eller velg «Milliseconds» i CyberChef. Bare én innlogging er mellom 00:00 og 06:00 UTC den 24. desember.',
      ],
    },
  ],
};

// ---------- Lås 1: fargekoder ----------
export const paintColors = ['#4b4f44', '#454e20', '#455220', '#47554c', '#4c4b41', '#4e542e'];

// ---------- Lås 2: whitespace-steganografi ----------
export const blankLetter = "Kjære kolleger i IT-avdelingen,\n \t  \t \t\t\n\n \t  \t\t\t\t\ntakk for et fantastisk år på serverrommet.\n \t   \t  \nVi har byttet 412 tastaturer, 38 mus\n \t   \t \t\nog én kaffetrakter som ble hacket.\n  \t\t\t \t \n\n  \t     \nHusk å slå av skjermen før juleferien,\n \t \t  \t\t\nog ikke klikk på lenker fra Grinchen.\n \t \t    \nHan har sendt oss «gratis julesanger»\n \t   \t \t\ntre ganger denne uka.\n \t  \t  \t\n\n \t  \t\t  \nVi ses på julebordet!\n \t    \t \n\n \t  \t\t  \nGod jul fra\n \t     \t\nIT-nissen\n \t  \t\t\t \n(som aldri går tom for blekk)\n \t  \t \t\t";

// ---------- Lås 3: Unix-tid ----------
export const loginLog = [
  ['1798018255', 'pepperkakebakeren'],
  ['1798092284000', 'snekkernissen'],
  ['1797970554', 'nissemor'],
  ['1798123521', 'reinsdyrpasseren'],
  ['1798070302', 'rampenissen'],
  ['1798078633', 'lurenissen'],
  ['1798157030', 'julenissen'],
  ['1798031528', 'fjøsnissen'],
];
