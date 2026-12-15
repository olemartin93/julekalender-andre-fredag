// Rom 11 – Julebordet (lett, CyberChef + logikk). Ren data (ingen DOM).

export const room = {
  id: 'rom11',
  title: 'Julebordet',
  subtitle: 'Invitasjonen er kryptisk, ingen husker hemmelig nisse, og bordkortene er tall.',
  path: 'rom11/',
  locks: [
    {
      id: 'lenke',
      title: 'Lås 1 · Invitasjonen',
      hash: '06fbb8450d2f6a110656bea12d8107c2faa6d34892708d8fbd2534dd8e7fc30e',
      hints: [
        'Alt etter «melding=» er tekst der hvert tegn er skrevet som % og to heksadesimale sifre. %20 er for eksempel et mellomrom.',
        'Dette kalles URL-koding (prosentkoding). Bruk «URL Decode» i CyberChef.',
      ],
    },
    {
      id: 'nissen',
      title: 'Lås 2 · Hemmelig nisse',
      hash: 'b3f5ba4db4f36bbf4f9886f96fafe116b90d97634c393b18dc7a96a83f1fd836',
      hints: [
        'Tegn seks prikker i en ring. Hvis ingen gir til noen av samme kjønn, må kvinner og menn stå annenhver gang rundt ringen.',
        'Start ringen med Anne. Hint 3 sier at Jonas står tre plasser før Anne, altså rett overfor henne. Prøv de få måtene som er igjen mot hintene om Kari og Mats.',
      ],
    },
    {
      id: 'bordkort',
      title: 'Lås 3 · Bordkortene',
      hash: 'fc405749b51e1ef954ea8501e8700413dcb821d153a3da2b38c836fe85d919fd',
      hints: [
        'Tallene er under 256, så hvert tall er én byte. 65 er «A» i ASCII-tabellen.',
        'Bruk «From Decimal» i CyberChef (skilletegn: Space). De to store tallene 195 og 152 er sammen én norsk bokstav i UTF-8.',
      ],
    },
  ],
};

// ---------- Lås 1: URL-koding ----------
export const inviteUrl =
  'https://julebord.nisse.no/invitasjon?melding=%48%65%69%20%61%6C%6C%65%20%73%61%6D%6D%65%6E%21%20%47%61%72%64%65%72%6F%62%65%6B%6F%64%65%6E%20%74%69%6C%20%6A%75%6C%65%62%6F%72%64%65%74%20%65%72%20%47%41%56%45%4B%4F%52%54%2E%20%48%75%73%6B%20%70%65%6E%74%20%61%6E%74%72%65%6B%6B%20%3A%29';

// ---------- Lås 2: hemmelig nisse ----------
export const santaPeople = [
  { navn: 'Anne', kjonn: 'kvinne' },
  { navn: 'Bjørn', kjonn: 'mann' },
  { navn: 'Eva', kjonn: 'kvinne' },
  { navn: 'Jonas', kjonn: 'mann' },
  { navn: 'Kari', kjonn: 'kvinne' },
  { navn: 'Mats', kjonn: 'mann' },
];

export const santaRules = [
  'Alle gir én gave og får én gave, og ingen gir til seg selv.',
  'Gavene danner én stor ring: følger man gavene fra person til person, kommer man innom alle seks før man er tilbake.',
];

export const santaClues = [
  'Ingen gir gave til noen av samme kjønn.',
  'Den Kari gir gave til, gir gave videre til Anne.',
  'Følger man gavene fra Jonas, er Anne den tredje personen man kommer til.',
  'Mats får ikke gave fra Kari.',
];

// ---------- Lås 3: desimale bytes ----------
export const placeCards = '80 73 78 78 69 75 74 195 152 84 84';
