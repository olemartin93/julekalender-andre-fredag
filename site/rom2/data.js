// Rom 2 – Reinsdyr-logistikk. Ren data (ingen DOM).

export const room = {
  id: 'rom2',
  title: 'Reinsdyr-logistikk',
  subtitle: 'Sledesentralen har krasjet. Planlegg julaftens leveranse – med hjernekraft alene.',
  path: 'rom2/',
  locks: [
    {
      id: 'morse',
      title: 'Lås 1 · Rudolfs signal',
      hash: '7821e1b5432b6bdf78695348498c509355ac5fb3ed2bd0c7b175d1fd9aa331c2',
      hints: [
        'Kort blink = prikk, langt blink = strek. En lengre mørk pause betyr ny bokstav, en veldig lang pause betyr at ordet starter på nytt.',
        'Ordet har 8 bokstaver og har med himmelen i nord å gjøre. Film nesen med mobilen og spill av sakte!',
      ],
    },
    {
      id: 'rute',
      title: 'Lås 2 · Ruteplanleggeren',
      hash: '46ce72db73da281173ccf24e9782842713ab306ea6c7e2890edd47759ed00ca9',
      hints: [
        'Sleden kan gjerne fly gjennom en by flere ganger. Den korteste veien mellom to byer er ikke alltid den direkte streken.',
        'Det finnes bare 6 rekkefølger å besøke de tre byene i. Regn ut alle! Å fly til nærmeste by først er ikke alltid best.',
      ],
    },
    {
      id: 'gaver',
      title: 'Lås 3 · Hvem får hva?',
      hash: '3e68b5498eaf5ed2b60db014331d70f366873677f0e4497b961f65460c9ebfd2',
      hints: [
        'Barna er 3, 4, 5, 6, 7 og 8 år – én av hver. Start med hintet om Ada og Bo.',
        'Bo er yngre enn Emma, Fredrik og Cecilie. Hvis Ada er dobbelt så gammel som Bo, hvor gammel kan Bo være?',
      ],
    },
    {
      id: 'slede',
      title: 'Lås 4 · Overvekt på sleden',
      hash: 'eb2008d2a3757628018c27f8f3809d7274484cbb8fab05c1bec096ea56a9d365',
      hints: [
        'Å ta gavene med best glede per kilo først (grådig) gir IKKE det beste svaret her.',
        'Med 14 gaver finnes 16 384 kombinasjoner. Konsollen (F12) er god på å prøve alle: gaver-listen ligger i window.slede.',
      ],
    },
  ],
};

// ---------- Lås 1: morse ----------
// Morsetabell til bruk på siden er bevisst IKKE inkludert – teamet må finne den selv.
export const morseTiming = { unit: 260, dot: 1, dash: 3, symbolGap: 1, letterGap: 3, wordGap: 9 };

/** Signalet: sekvens av prikker/streker per bokstav. */
export const morseSignal = ['.--.', '---', '.-..', '.-', '.-.', '.-..', '-.--', '...'];

// ---------- Lås 2: ruteplanlegging ----------
export const map = {
  // Koordinater i et 600×720-lerret, kun for tegning.
  nodes: {
    Nordpolen: [470, 40],
    Tromsø: [420, 150],
    Bodø: [310, 230],
    Trondheim: [250, 380],
    Ålesund: [120, 410],
    Lillehammer: [300, 500],
    Bergen: [70, 530],
    Oslo: [330, 610],
    Stavanger: [80, 650],
    Kristiansand: [210, 690],
  },
  edges: [
    ['Nordpolen', 'Tromsø', 18],
    ['Nordpolen', 'Bodø', 21],
    ['Tromsø', 'Bodø', 7],
    ['Tromsø', 'Trondheim', 17],
    ['Bodø', 'Trondheim', 12],
    ['Trondheim', 'Ålesund', 5],
    ['Trondheim', 'Bergen', 5],
    ['Trondheim', 'Lillehammer', 6],
    ['Ålesund', 'Bergen', 6],
    ['Ålesund', 'Lillehammer', 4],
    ['Lillehammer', 'Oslo', 4],
    ['Bergen', 'Stavanger', 4],
    ['Bergen', 'Oslo', 10],
    ['Stavanger', 'Kristiansand', 5],
    ['Stavanger', 'Oslo', 13],
    ['Kristiansand', 'Oslo', 10],
  ],
  start: 'Nordpolen',
  stops: ['Tromsø', 'Ålesund', 'Stavanger'],
  end: 'Oslo',
};

// ---------- Lås 3: gavefordeling ----------
export const children = ['Ada', 'Bo', 'Cecilie', 'Didrik', 'Emma', 'Fredrik'];
export const gifts = ['Bok', 'Dukke', 'Kjelke', 'Lego', 'Sykkel', 'Teleskop'];
export const giftClues = [
  'Barna er 3, 4, 5, 6, 7 og 8 år gamle – ingen er like gamle.',
  'Den som får teleskop, er eldre enn den som får sykkel.',
  'Kjelka går til et barn som er nøyaktig ett år eldre enn den som får Lego.',
  'Ada er nøyaktig dobbelt så gammel som Bo.',
  'Cecilie får verken bok, teleskop eller sykkel.',
  'Didrik er eldre enn Ada.',
  'Til sammen er barnet som får dukke og barnet som får Lego 11 år.',
  'Fredrik er ikke 4 år.',
  'Emma får noe man kan ake eller sykle med.',
  'Fredrik er yngre enn barnet som får sykkel.',
  'Didrik er nøyaktig ett år eldre enn barnet som får sykkel.',
];

// ---------- Lås 4: ryggsekkproblemet ----------
export const sledCapacity = 40;
export const sledItems = [
  { navn: 'Gyngehest', vekt: 9, glede: 31 },
  { navn: 'Akebrett', vekt: 6, glede: 20 },
  { navn: 'Fotball', vekt: 2, glede: 7 },
  { navn: 'Brettspill', vekt: 3, glede: 11 },
  { navn: 'Dukkehus', vekt: 8, glede: 27 },
  { navn: 'Gitar', vekt: 5, glede: 18 },
  { navn: 'Ski', vekt: 7, glede: 22 },
  { navn: 'Lekebil', vekt: 4, glede: 13 },
  { navn: 'Teleskop', vekt: 6, glede: 21 },
  { navn: 'Bamse', vekt: 1, glede: 4 },
  { navn: 'Mikroskop', vekt: 5, glede: 17 },
  { navn: 'Trommesett', vekt: 11, glede: 37 },
  { navn: 'Puslespill', vekt: 2, glede: 6 },
  { navn: 'Kjelke', vekt: 10, glede: 33 },
];
