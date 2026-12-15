// Julekalenderen: hvilken luke som hører til hvilket rom, og når lukene åpnes.
// Ren logikk – ingen DOM – så den kan testes.

/** Året kalenderen gjelder for. Før 1. desember dette året er alle luker lukket, etter 24. desember er alle åpne. */
export const CALENDAR_YEAR = 2026;

/** Luke N åpner rom N. */
export const doors = [
  { day: 1, room: 'rom1', icon: '💻', stars: 3, text: 'Grinchen har hacket nissens gaveserver. Kildekode, konsoll, chiffer og logikk.', tags: ['laptop anbefalt'] },
  { day: 2, room: 'rom2', icon: '🦌', stars: 3, text: 'Sledesentralen har krasjet. Morse, ruteplanlegging, gavelogikk og en overlastet slede.' },
  { day: 3, room: 'rom3', icon: '🕵️', stars: 3, text: 'Hvem saboterte pakkebåndet? Vitneavhør, en «ødelagt» dørlogg og en kodet lapp.', tags: ['laptop anbefalt'] },
  { day: 4, room: 'rom4', icon: '🍪', stars: 1, text: 'Lærlingen har låst hele bakeriet. Kodelås, en kryptert oppskrift og en by av pepperkakehus.' },
  { day: 5, room: 'rom5', icon: '📮', stars: 2, text: 'Brevene har havnet i kaos. Et lurt ønskebrev, en sorteringsmaskin og en postrute uten omveier.' },
  { day: 6, room: 'rom6', icon: '🎠', stars: 1, text: 'Karusellen står stille og kassa er låst. Ordsøk, mini-sudoku og en krangel i køen.' },
  { day: 7, room: 'rom7', icon: '🏔️', stars: 3, text: 'Hent stjerna tilbake fra Grinchfjellet. En snøbro i mørket, gløgg som skal deles og et spill mot Grinchen.' },
  { day: 8, room: 'rom8', icon: '💡', stars: 3, text: 'Julelysfabrikken er i nødmodus. Binære lysslynger, logiske porter, pikselgåte og et lumskt kontrollpanel.', tags: ['laptop anbefalt'] },
  { day: 9, room: 'rom9', icon: '📜', stars: 3, text: 'Arkivaren er pensjonert og nøklene borte. Gamle chiffer, klokkesignaler, en bokstavsudoku og nissens dagbok.' },
  { day: 10, room: 'rom10', icon: '💌', stars: 1, text: 'Et julekort har blitt til rare tegn. Base64, heks og ROT13 – rett inn i CyberChef.', tags: ['CyberChef'] },
  { day: 11, room: 'rom11', icon: '🍽️', stars: 1, text: 'En kryptisk invitasjon, hemmelig nisse uten lapper og bordkort med bare tall.', tags: ['CyberChef'] },
  { day: 12, room: 'rom12', icon: '📧', stars: 2, text: 'Tre e-poster fra Grinchen. Vedlegg i Base64, en pakket plan og en XOR-kryptert beskjed.', tags: ['CyberChef', 'laptop anbefalt'] },
  { day: 13, room: 'rom13', icon: '🤖', stars: 2, text: 'Styr lagerroboten, avslør falske strekkoder og les en kryptert logg.', tags: ['CyberChef'] },
  { day: 14, room: 'rom14', icon: '🔐', stars: 4, text: 'JWT i en cookie, en løk av kodinger, et affint chiffer og en hash som må knekkes.', tags: ['CyberChef', 'laptop påkrevd'] },
  { day: 15, room: 'rom15', icon: '🗝️', stars: 4, text: 'Fire RSA-låser med fire klassiske nybegynnerfeil. Kalkulator og gode hint følger med.', tags: ['laptop anbefalt'] },
  { day: 16, room: 'rom16', icon: '📱', stars: 1, text: 'Nissens knappemobil: en SMS av tall, et nummer av bokstaver og en melding skrevet med votter.' },
  { day: 17, room: 'rom17', icon: '🔥', stars: 2, text: 'Flytt fyrstikker til regnestykkene stemmer, og tell kvadratene på lagerdøra.' },
  { day: 18, room: 'rom18', icon: '📰', stars: 1, text: 'Gåtesida i julenummeret: kryssord, en ordgåte og rotete anagrammer.' },
  { day: 19, room: 'rom19', icon: '⚙️', stars: 4, text: 'Grinchens Enigma-maskin. Fire meldinger – og stadig mindre av innstillingene.', tags: ['CyberChef', 'laptop anbefalt'] },
  { day: 20, room: 'rom20', icon: '🖥️', stars: 2, text: 'Beskjeder gjemt i farger, i tomrom og i en innloggingslogg.', tags: ['CyberChef', 'laptop påkrevd'] },
  { day: 21, room: 'rom21', icon: '❄️', stars: 1, text: 'Hjelp reinsdyret Rimfrost gjennom labyrinten, ned akebakken og over isflaket.' },
  { day: 22, room: 'rom22', icon: '🛠️', stars: 2, text: 'Produksjonsplan, et tallpuslespill og kasser på en hylle.' },
  { day: 23, room: 'rom23', icon: '👩‍💻', stars: 2, text: 'Regex-kryssord, et program uten skjerm og en databasespørring.' },
  { day: 24, room: 'rom24', icon: '🎄', stars: 3, text: 'Julaften i Grinchens hule. Store og små bokstaver, grunnstoffer, et gjerde og et juletre fullt av bits.', tags: ['CyberChef'] },
];

/** Rekkefølgen lukene står i på forsiden – blandet, som i en ekte julekalender. */
export const layout = [7, 19, 3, 14, 22, 10, 1, 16, 24, 5, 12, 20, 9, 2, 17, 11, 23, 6, 15, 4, 21, 13, 8, 18];

/** Hvor mange luker som er åpne på en gitt dato (lokal tid). */
export function openDays(now = new Date(), year = CALENDAR_YEAR) {
  if (now.getFullYear() > year) return 24;
  if (now.getFullYear() < year || now.getMonth() < 11) return 0;
  return Math.min(now.getDate(), 24);
}

export const STARS = ['', '⭐', '⭐⭐', '⭐⭐⭐', '⭐⭐⭐⭐'];
export const LEVEL = ['', 'Lett', 'Middels', 'Vanskelig', 'Svært vanskelig'];
