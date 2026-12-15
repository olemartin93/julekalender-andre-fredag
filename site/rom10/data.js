// Rom 10 – Det digitale julekortet (lett, CyberChef). Ren data (ingen DOM).

export const room = {
  id: 'rom10',
  title: 'Det digitale julekortet',
  subtitle: 'Et julekort har blitt til rare tegn. Kok det tilbake med CyberChef.',
  path: 'rom10/',
  locks: [
    {
      id: 'julekort',
      title: 'Lås 1 · Julekortet',
      hash: '486098730df37cfd98e9922fd2b9f41184253fc8c1c215428b70f57787047999',
      hints: [
        'Teksten består bare av store og små bokstaver, tall, + og /. Det er et typisk kjennetegn på Base64.',
        'Lim teksten inn i «Input» i CyberChef og dra operasjonen «From Base64» inn i «Recipe». (Eller prøv tryllestaven «Magic».)',
      ],
    },
    {
      id: 'pakkelapp',
      title: 'Lås 2 · Pakkelappen',
      hash: '0c6a2d4f03fd2a5880d1ef4d00a8fd5c753f6befae1d6f725d6e72b982eb8b04',
      hints: [
        'Hver gruppe er to tegn fra 0–9 og a–f. Det er heksadesimale tall – ett tall per byte.',
        'Bruk «From Hex» i CyberChef. Rare tegn som «Ã¸» betyr at teksten er UTF-8 – CyberChef viser den riktig.',
      ],
    },
    {
      id: 'gaate',
      title: 'Lås 3 · Gåten bak frimerket',
      hash: 'cfe3ec11d8a936037b77f52b2b05da1845ce97e277d04ea5248be05efb5f13d5',
      hints: [
        'Teksten ser ut som norsk med bokstavene forskjøvet. Æ, Ø og Å er urørt – det er bare A–Z som er flyttet. Hvor langt? Halve alfabetet.',
        'Bruk «ROT13» i CyberChef. Da får dere en gåte – og svaret på gåten er passordet.',
      ],
    },
  ],
};

// ---------- Lås 1: Base64 ----------
export const cardBase64 =
  'R29kIGp1bCBmcmEgSVQtbmlzc2VuZSEgS29kZW4gdGlsIHBha2tlbGFwcGVuIGVyIEtSVU1LQUtFLiBJa2tlIHNpIGRldCB0aWwgR3JpbmNoZW4u';

// ---------- Lås 2: heksadesimalt ----------
export const labelHex =
  '49 6e 6e 68 6f 6c 64 3a 20 31 20 73 74 6b 20 4b 41 4e 45 4c 53 54 41 4e 47 20 28 73 6b 6a c3 b8 72 21 29';

// ---------- Lås 3: ROT13 ----------
export const stampRot13 =
  'Tenghyrere, qrer xna EBG13! Fvfgr tågr: Wrt re uivg, zra vatra une znyg zrt. Wrt une frxf nezre, zra vatra uraqre. Vatra ni bff re uryg yvxr, bt wrt sbefivaare uivf qh ubyqre zrt v uåaqra. Finerg re rgg beq cå åggr obxfgnire.';
