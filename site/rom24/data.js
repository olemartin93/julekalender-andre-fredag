// Rom 24 – Julaften i Grinchens hule (vanskelig, CyberChef). Ren data (ingen DOM).

export const room = {
  id: 'rom24',
  title: 'Julaften i Grinchens hule',
  subtitle: 'Store og små bokstaver, grunnstoffer, et gjerde og et juletre fullt av bits.',
  path: 'rom24/',
  locks: [
    {
      id: 'bacon',
      title: 'Lås 1 · Det rare diktet',
      hash: 'eebf6f6db4764241c84c35417e0f7e79e871bc4779885b46292f8069e9269b64',
      hints: [
        'Se på de store og små bokstavene. Grupper på fem bokstaver, der liten = A og stor = B, er Bacons chiffer fra 1605. Æ, Ø og Å telles ikke med.',
        'I CyberChef: «Bacon Cipher Decode» med Alphabet «Complete» og Translation «Case».',
      ],
    },
    {
      id: 'grunnstoff',
      title: 'Lås 2 · Kjemilaben',
      hash: '4bfe2662b1978a9c80d73013288cc8d4164346516fd2d2f44a5265243f04a384',
      hints: [
        'Tallene er heksadesimale. Gjør dem om til vanlige tall (0x10 = 16). I CyberChef: «From Hex» og så «To Decimal».',
        'Tallene 5, 68, 3, 7 … er atomnumre. Slå opp grunnstoffene i periodesystemet og sett sammen kjemiske symboler: 5 = B, 68 = Er, 3 = Li … Det blir en småkake.',
      ],
    },
    {
      id: 'skinner',
      title: 'Lås 3 · Gjerdet',
      hash: 'a857c134e7a218324163550ee787c13aaa9473711d11aca35c654d4cea0726fc',
      hints: [
        'Et gjerde med skinner: Rail Fence-chifferet skriver teksten i sikksakk over flere rader og leser radene etter hverandre. Bruk «Rail Fence Cipher Decode» i CyberChef.',
        'Prøv ulike verdier for «Key» (antall skinner) med offset 0. Riktig nøkkel er mellom 2 og 8 – da står meldingen tydelig.',
      ],
    },
    {
      id: 'juletre',
      title: 'Lås 4 · Juletreet',
      hash: '8456f05f86fd8b39ae82f4c60adbceb072d38b1d2ffe4d1aaef80f5ebcecc8ed',
      hints: [
        'Start i stjerna på toppen. 0 betyr gå ned til venstre, 1 betyr gå ned til høyre. Når dere treffer en julekule, har dere funnet en bokstav – start på toppen igjen.',
        'De første bitene 0110 gir venstre, høyre, høyre, venstre = K. Deretter gir 1001 O. ␣ betyr mellomrom.',
      ],
    },
  ],
};

// ---------- Lås 1: Bacon (store/små bokstaver) ----------
export const poem = "Når kVeLdEn Senker Seg oVer FjeLl oG FjoRd,\noG stjErNa tENnEs stIlLE ovEr bY og jOrD,\nER dEt fRed oG ro.";

// ---------- Lås 2: atomnumre i heks ----------
export const atomsHex = '05 44 03 07 44 13 58 07 10 44';

// ---------- Lås 3: Rail Fence ----------
export const railCipher = 'KDLSLRKO!OREI  I UE SOGDLDOTTDNSEK PIS  UE ETAE.J';

// ---------- Lås 4: prefikskode-tre (venstre = 0, høyre = 1) ----------
// Et blad er en bokstav (_ = mellomrom), en gren er [venstre, høyre].
export const tree = [['E', [['F', 'J'], ['K', 'L']]], [[['N', 'O'], 'R'], ['_', ['U', 'D']]]];
export const treeBits = '01101001111100100011000101110010111100111000100101001111';
