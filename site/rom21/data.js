// Rom 21 – Snølabyrinten (lett). Ren data (ingen DOM).

export const room = {
  id: 'rom21',
  title: 'Snølabyrinten',
  subtitle: 'En labyrint, en akebakke og et glatt isflak.',
  path: 'rom21/',
  locks: [
    {
      id: 'labyrint',
      title: 'Lås 1 · Snølabyrinten',
      hash: '091c467b0b19c5c68304df52664de2ef517a5c5bfe995e589f5b8e8b3e8f5766',
      hints: [
        'Det finnes bare én vei fra reinsdyret øverst til venstre til stallen nederst til høyre. Bokstavene i blindveiene er lureri.',
        'Trykk på rutene for å markere veien. Begynn gjerne bakfra fra stallen – det er ofte lettere. Ordet er et skip som knuser isen.',
      ],
    },
    {
      id: 'akebakke',
      title: 'Lås 2 · Akebakken',
      hash: 'b22972e567e4b9ba0889afb97a98a3735c84cc7c27b98fb8a5e05191f023170a',
      hints: [
        'Skriv et tall i hver rute: antall måter å komme dit på. Ruta øverst til venstre er 1. Hver rute er summen av ruta over og ruta til venstre. Trær er 0.',
        'Hele øverste rad og venstre kolonne er 1 fram til første tre. Fortsett rad for rad – tallet i stallruta er svaret.',
      ],
    },
    {
      id: 'isflak',
      title: 'Lås 3 · Isflaket',
      hash: '5eba5815b3ff46541189508430662335f72fc4209f465a79ac64887714962e28',
      hints: [
        'Rimfrost kan ikke stoppe på isen – hun glir helt til hun treffer en stein eller kanten. Bruk pilene og prøv dere fram.',
        'Tenk baklengs: hvilke ruter kan Rimfrost stoppe på som gjør at hun glir rett inn i høyballen? Hun må stoppe på høyet, ikke gli forbi.',
      ],
    },
  ],
};

// ---------- Lås 1: labyrint ----------
// Hvert siffer: +1 = vegg til høyre, +2 = vegg under. Start øverst til venstre, mål nederst til høyre.
export const mazeWalls = ['211020221', '032303103', '222231031', '100211101', '112123231', '031222223', '212100221', '121231031', '222223223'];
export const mazeLetters = ['..G......', '.....SNB.', 'I....S..R', 'U.......R', '.........', '.TL.Y....', '......R..', 'A......K.', '..E......'];

// ---------- Lås 2: akebakke (bare høyre og ned, T = tre) ----------
export const hill = ['.......', '...T...', '.T.....', '....T..', '..T....', '......T', '...T...'];

// ---------- Lås 3: isflak (# = stein, S = start, H = høy) ----------
export const ice = ['...#....', '........', '...#...#', '.#...#..', '.....H#.', '#.......', '........', 'S.......'];
