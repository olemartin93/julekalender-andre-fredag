// Rom 15 – Grinchens RSA-hvelv (vanskelig, RSA). Ren data (ingen DOM).

export const room = {
  id: 'rom15',
  title: 'Grinchens RSA-hvelv',
  subtitle: 'Fire RSA-låser, fire nybegynnerfeil. Regn dere inn i hvelvet.',
  path: 'rom15/',
  locks: [
    {
      id: 'privat',
      title: 'Lås 1 · Den private nøkkelen',
      hash: 'bc6178a3d189cbd4d7098b44de0e726e714d2566ff163b387b2362437c172e76',
      hints: [
        'Regn først ut φ = (p − 1) · (q − 1) = 46 · 58 = 2668.',
        'd er tallet som gjør at 13 · d gir rest 1 når man deler på 2668. Velg «a⁻¹ mod m» i kalkulatoren med a = 13 og m = 2668, eller skriv hvelv.inv(13, 2668) i konsollen.',
        'Sjekk svaret: 13 · d bør bli 1 større enn et multiplum av 2668.',
      ],
    },
    {
      id: 'bokstaver',
      title: 'Lås 2 · Bokstav for bokstav',
      hash: 'c3d7e270718828412acb9e56012ddaccab2a6724b104a6611b32538c3c55c2b8',
      hints: [
        'n = 3233 er lite nok til å faktorisere for hånd: prøv å dele på primtall opp til √3233 ≈ 56. Svaret er to primtall i 50- og 60-årene.',
        '3233 = 53 · 61, så φ = 52 · 60 = 3120, og d = 17⁻¹ mod 3120 = 2753.',
        'Dekrypter hvert tall med m = c^d mod n, altså «a^b mod m» med b = 2753 og m = 3233. 1 = A, 2 = B, … Første tall, 615, blir 19 = S.',
      ],
    },
    {
      id: 'kuberot',
      title: 'Lås 3 · Den lille eksponenten',
      hash: '28c9df6171ab8c866d5e1ee7b9960aa045c34255b2136f433bfab66122d8dc12',
      hints: [
        'Se på lengdene: n har 154 sifre, men c har bare 86. Med e = 3 og en kort melding ble m³ aldri større enn n – så «mod n» gjorde ingenting. Da er c = m³ helt vanlig.',
        'Ta kubikkroten av c: «b-te rot av a» med b = 3 (eller hvelv.rot(c, 3)). Sjekk at roten er eksakt.',
        'Gjør tallet om til tekst med «tall → tekst» (eller hvelv.tilTekst(m)). Det fungerer også i CyberChef: «To Base» med radix 16, og så «From Hex».',
      ],
    },
    {
      id: 'fermat',
      title: 'Lås 4 · Naboprimtallene',
      hash: '77bfdc52d4d1554b7a048a7d4324fc227478d41d638054f20236090e431d75fb',
      hints: [
        'Når p og q er nesten like store, ligger begge veldig nær √n. Fermats metode: start med a = ⌈√n⌉ og sjekk om a² − n er et kvadrattall b². Hvis ja: p = a − b og q = a + b. Hvis ikke: prøv a + 1.',
        'I konsollen: let a = hvelv.isqrt(hvelv.n4) + 1n; let b = hvelv.isqrt(a*a - hvelv.n4); console.log(b*b === a*a - hvelv.n4, a - b, a + b) – her treffer dere på første forsøk.',
        'Med p og q: φ = (p − 1)(q − 1), d = 65537⁻¹ mod φ, m = c^d mod n, og til slutt «tall → tekst».',
      ],
    },
  ],
};

// ---------- Lås 1 ----------
export const lock1 = { p: 47, q: 59, e: 13 };

// ---------- Lås 2: én bokstav per tall, A = 1 ----------
export const lock2 = { n: 3233, e: 17, c: [615, 1730, 3086, 1387, 3086, 3023, 1188, 2100] };

// ---------- Lås 3: e = 3, ingen padding ----------
export const lock3 = {
  n: '9876920821832846100428958495013375150426060219182051858185798576459579085798910508849064828071119633855253535256244545356988225192913659921716573268981637',
  e: '3',
  c: '13667887179581244092363917486754004105186145295577405056517376386562733203952311798923',
};

// ---------- Lås 4: p og q ligger for nær hverandre ----------
export const lock4 = {
  n: '316133355725106830342303694919176628901',
  e: '65537',
  c: '76670801054195803332853270061029601009',
};
