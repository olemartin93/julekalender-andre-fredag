// Rom 12 – Grinchens lekkede e-post (middels, CyberChef). Ren data (ingen DOM).

export const room = {
  id: 'rom12',
  title: 'Grinchens lekkede e-post',
  subtitle: 'Tre e-poster fra Grinchen har havnet på avveie. Vedleggene skjuler planene hans.',
  path: 'rom12/',
  locks: [
    {
      id: 'vedlegg',
      title: 'Lås 1 · Huskelista',
      hash: 'ad14c9dcf35d52466a771b88aa314eea069b483509911778eb1f9a7ce65bdd1f',
      hints: [
        '«Content-Transfer-Encoding: base64» forteller hvordan vedlegget er kodet. Kopier bare de to linjene med kode – ikke overskriftene.',
        'Bruk «From Base64» i CyberChef. Linjeskiftet midt i spiller ingen rolle. Passordet står på siste linje i huskelista.',
      ],
    },
    {
      id: 'gzip',
      title: 'Lås 2 · Den pakkede planen',
      hash: '3866b0aeb15e6d339d70ca6593bc777f2f742403a0ed9c509c5083c5ec5542e4',
      hints: [
        'Filnavnet slutter på .gz. «From Base64» gir bare rot – fordi innholdet fortsatt er komprimert. Base64 som starter med «H4sI» er nesten alltid gzip.',
        'Oppskrift: «From Base64» og så «Gunzip». (Tryllestaven «Magic» finner det også.)',
      ],
    },
    {
      id: 'xor',
      title: 'Lås 3 · Den krypterte beskjeden',
      hash: '05a00b3270cba71c0e414b7267fb4421566e10a596452b8d5f1d81e8bcf35664',
      hints: [
        'XOR med én byte som nøkkel: hver byte i meldingen er «XOR-et» med det samme tallet. Nøkkelen er dagen for julaften – altså tallet 24.',
        'Oppskrift: «From Hex» og så «XOR» med nøkkel 24 og formatet satt til «Decimal» (eller nøkkel 18 med formatet «Hex» – det er samme tall).',
      ],
    },
  ],
};

// ---------- Lås 1: Base64-vedlegg (MIME) ----------
export const attachmentLines = [
  'SFVTS0VMSVNURSBGT1IgREVTRU1CRVIKLSBTdGplbCBqdWxlc3RqZXJuYQotIMOYZGVsZWdnIHBh',
  'a2tlYsOlbmRldAotIFBhc3NvcmQgdGlsIGRlbiBoZW1tZWxpZ2UgbWFwcGE6IFNLSUJSSUxMRVIK',
];

// ---------- Lås 2: gzip + Base64 ----------
export const gzipLines = [
  'H4sIAAAAAAACAyXLOwoCMRQF0D6ruCsYULt0I+gUUWYND3PHifnyEgt3L2J74CwaymNn6diZM1N4',
  'Ei1JMeYqnThYLC9mRIlSWaa/Hi3OnzHwHpCUiMbWqFEiFZkeWnso1Mm46lnVY6uK7TdPFm5283q/',
  '3Jz5Aq0MDQ18AAAA',
];

// ---------- Lås 3: XOR med én byte ----------
export const xorHex =
  '5e 79 6b 7d 38 2b 38 6b 6c 79 6a 6c 7d 6a 38 6e 7d 7c 38 75 71 7c 76 79 6c 6c 36 38 55 db a0 6c 7d 6b 6c 7d 7c 22 38 4c 4a 57 54 54 4b 53 57 5f';
