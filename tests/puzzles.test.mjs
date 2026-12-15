// Beviser at hver gåte faktisk kan løses ut fra informasjonen på siden,
// at løsningen er entydig, og at den gir svaret i fasiten.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { normalize } from '../site/js/crypto.js';
import * as r1 from '../site/rom1/data.js';
import * as r2 from '../site/rom2/data.js';
import * as r3 from '../site/rom3/data.js';
import * as r4 from '../site/rom4/data.js';
import * as r5 from '../site/rom5/data.js';
import * as r6 from '../site/rom6/data.js';
import * as r7 from '../site/rom7/data.js';
import * as r8 from '../site/rom8/data.js';
import * as r9 from '../site/rom9/data.js';
import * as r10 from '../site/rom10/data.js';
import * as r11 from '../site/rom11/data.js';
import * as r12 from '../site/rom12/data.js';
import * as r13 from '../site/rom13/data.js';
import * as r14 from '../site/rom14/data.js';
import * as r15 from '../site/rom15/data.js';
import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { fasit, hemmeligheter } from './fasit.mjs';
import {
  bridgeAndTorch,
  bridgeEscortFastest,
  findWord,
  graphDegrees,
  greedyKnapsack,
  greedyTour,
  knapsack,
  losingPositions,
  nonogramClue,
  permutations,
  pourPuzzle,
  shortestTour,
  solveCodeLock,
  solveCryptarithm,
  solveKnightsKnaves,
  solveLightsOut,
  solveNonogram,
  solveSudoku,
  solveZebra,
} from './lib/solvers.mjs';

const nb = (a, b) => Math.abs(a - b) === 1;

// ======================================================================
describe('Rom 1 – Grinchens bakdør', () => {
  test('lås 1: de tre fragmentene i HTML-en blir passordet', async () => {
    const html = await readFile(new URL('../site/rom1/index.html', import.meta.url), 'utf8');
    const f1 = html.match(/<!--[\s\S]*?fragment 1\/3: (\w+)[\s\S]*?-->/)?.[1];
    const f2 = html.match(/class="hidden-ink">fragment 2\/3: (\w+)</)?.[1];
    const f3 = html.match(/<meta name="fragment-3-av-3" content="(\w+)"/)?.[1];
    assert.ok(f1 && f2 && f3, 'alle tre fragmentene må finnes');
    assert.equal(f1 + f2 + f3, fasit.rom1.kilde);
  });

  test('lås 2: notatets regler gir nøkkelen, og nøkkelen dekrypterer passordet', () => {
    const lines = r1.files['tilgang.log'].split('\n');
    const parsed = lines.map((l) => Object.fromEntries([...l.matchAll(/(\w+)=(\S+)/g)].map((m) => [m[1], m[2]])));
    const key = parsed
      .filter((e) => e.host === 'grinch-pc' && e.user === 'grinch' && e.status === 'OK')
      .reduce((sum, e) => sum + Number(e.port), 0);
    assert.equal(key, hemmeligheter.rom1.xorNokkel);

    const text = r1.xorDecrypt(r1.files['hemmelig.enc'], key);
    assert.match(text, new RegExp(`\\b${fasit.rom1.konsoll}\\b`));
    assert.match(text, /Vigenère/);
    assert.match(text, /udelelige/);
  });

  test('lås 2: typiske feil (feltene ignoreres) gir IKKE passordet', () => {
    const parsed = r1.files['tilgang.log']
      .split('\n')
      .map((l) => Object.fromEntries([...l.matchAll(/(\w+)=(\S+)/g)].map((m) => [m[1], m[2]])));
    const sum = (f) => parsed.filter(f).reduce((s, e) => s + Number(e.port), 0);
    const wrongKeys = [
      sum((e) => e.host.includes('grinch') && e.user === 'grinch' && e.status === 'OK'), // lookalike-verter
      sum((e) => e.host === 'grinch-pc' && e.status === 'OK'), // glemt user
      sum((e) => e.user === 'grinch' && e.status === 'OK'), // glemt host
      sum((e) => e.host === 'grinch-pc' && e.user.startsWith('grinch') && e.status === 'OK'), // grincher
      sum((e) => e.host === 'grinch-pc' && e.user === 'grinch'), // glemt status
    ];
    assert.equal(new Set(wrongKeys).size, wrongKeys.length, 'hver feil bør gi en ulik nøkkel');
    for (const k of wrongKeys) {
      assert.notEqual(k, hemmeligheter.rom1.xorNokkel);
      assert.doesNotMatch(r1.xorDecrypt(r1.files['hemmelig.enc'], k), new RegExp(fasit.rom1.konsoll));
    }
  });

  test('lås 3: primtallslukene staver Vigenère-nøkkelen', () => {
    const isPrime = (n) => n > 1 && [...Array(n).keys()].slice(2).every((d) => n % d);
    const doors = [...Array(24).keys()].map((i) => i + 1);
    const key = doors.filter(isPrime).map((n) => r1.calendarLetters[n - 1]).join('');
    assert.equal(key, hemmeligheter.rom1.vigenereNokkel);
    const decoy = doors.filter((n) => !isPrime(n)).map((n) => r1.calendarLetters[n - 1]).join('');
    assert.equal(decoy, 'FALSKSPORHAHAHA');
    assert.deepEqual([...r1.calendarLayout].sort((a, b) => a - b), doors, 'layouten må vise alle 24 luker');
  });

  test('lås 3: Vigenère-dekryptering gir kodeordet', () => {
    const key = hemmeligheter.rom1.vigenereNokkel;
    let j = 0;
    const plain = r1.vigenereCiphertext.replace(/[A-Z]/g, (c) => {
      const k = key.charCodeAt(j++ % key.length) - 65;
      return String.fromCharCode(((c.charCodeAt(0) - 65 - k + 26) % 26) + 65);
    });
    assert.equal(plain, hemmeligheter.rom1.vigenereKlartekst);
    assert.ok(plain.endsWith(`KODEORDET ${fasit.rom1.vigenere}.`));
  });

  test('lås 4: logikkgåten har nøyaktig én løsning', () => {
    const A = {
      Navn: r1.workshop.attributes.Navn,
      Lue: r1.workshop.attributes.Lue,
      Snacks: r1.workshop.attributes.Snacks,
      Verktøy: r1.workshop.attributes.Verktøy,
    };
    // Hvert predikat tilsvarer hintet med samme indeks i data.js.
    const clues = [
      { uses: ['Navn'], test: (p) => [0, 4].includes(p('Navn', 'Tuva')) },
      { uses: ['Lue'], test: (p) => p('Lue', 'blå') === p('Lue', 'gull') + 1 },
      { uses: ['Lue', 'Snacks'], test: (p) => p('Snacks', 'marsipan') === p('Lue', 'hvit') },
      { uses: ['Navn', 'Verktøy'], test: (p) => p('Navn', 'Halvor') === p('Verktøy', 'sag') },
      { uses: ['Verktøy'], test: (p) => p('Verktøy', 'lim') === p('Verktøy', 'sag') + 1 },
      { uses: ['Snacks'], test: (p) => p('Snacks', 'grøt') === 4 },
      { uses: ['Navn', 'Lue'], test: (p) => p('Navn', 'Eirik') === p('Lue', 'blå') },
      { uses: ['Lue', 'Snacks'], test: (p) => nb(p('Snacks', 'pepperkaker'), p('Lue', 'rød')) },
      { uses: ['Snacks', 'Verktøy'], test: (p) => p('Snacks', 'kokosbolle') === p('Verktøy', 'malerkost') },
      { uses: ['Navn'], test: (p) => p('Navn', 'Eirik') === p('Navn', 'Sigrid') + 1 },
      { uses: ['Lue', 'Verktøy'], test: (p) => p('Lue', 'rød') === p('Verktøy', 'hammer') },
      { uses: ['Snacks', 'Verktøy'], test: (p) => p('Snacks', 'grøt') === p('Verktøy', 'skrutrekker') },
    ];
    assert.equal(clues.length, r1.workshop.clues.length, 'predikatene må speile hintene på siden');
    const solutions = solveZebra(A, clues);
    assert.equal(solutions.length, 1);
    const [s] = solutions;
    const who = s.Navn[s.Snacks.indexOf('marsipan')];
    assert.equal(who.toUpperCase(), fasit.rom1.verksted);
  });

  test('lås 5: superpassordet regnes ut fra de andre svarene', () => {
    const svar = ['kilde', 'konsoll', 'vigenere', 'verksted'].map((id) => fasit.rom1[id]);
    const expr = r1.superpasswordCode.replace(/^const superpassord = /, 'return ').replace(/;$/, '');
    const result = new Function('svar', expr)(svar);
    assert.equal(result, fasit.rom1.superpassord);
    // 1-indeksert feiltolkning gir noe annet
    const oneBased = svar[2][7] + svar[0][6] + svar[1][2] + svar[3][3];
    assert.notEqual(oneBased, fasit.rom1.superpassord);
  });
});

// ======================================================================
describe('Rom 2 – Reinsdyr-logistikk', () => {
  const MORSE = {
    A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---',
    K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-',
    U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..',
  };
  const DECODE = Object.fromEntries(Object.entries(MORSE).map(([k, v]) => [v, k]));

  test('lås 1: morsesignalet staver ordet', () => {
    assert.equal(r2.morseSignal.map((s) => DECODE[s]).join(''), fasit.rom2.morse);
    const t = r2.morseTiming;
    assert.ok(t.dash > t.dot && t.letterGap > t.symbolGap && t.wordGap > t.letterGap, 'tydelige pauser');
  });

  test('lås 2: korteste rute er entydig og grådig strategi er en felle', () => {
    const { nodes, edges, start, stops, end } = r2.map;
    const names = Object.keys(nodes);
    for (const [a, b, w] of edges) {
      assert.ok(names.includes(a) && names.includes(b), `${a}–${b}`);
      assert.ok(w > 0);
    }
    const { best, bestOrders } = shortestTour(names, edges, start, stops, end);
    assert.equal(String(best), fasit.rom2.rute);
    assert.equal(bestOrders.length, 1, 'bare én optimal rekkefølge');
    assert.notEqual(greedyTour(names, edges, start, stops, end), best, 'grådig skal gi feil svar');
  });

  test('lås 3: gavefordelingen har nøyaktig én løsning', () => {
    const A = { navn: r2.children, gave: r2.gifts };
    const age = (p, a, v) => p(a, v) + 3; // posisjon 0..5 = alder 3..8
    const clues = [
      null, // «Barna er 3–8 år» – innebygd i modellen
      { uses: ['gave'], test: (p) => p('gave', 'Teleskop') > p('gave', 'Sykkel') },
      { uses: ['gave'], test: (p) => p('gave', 'Kjelke') === p('gave', 'Lego') + 1 },
      { uses: ['navn'], test: (p) => age(p, 'navn', 'Ada') === 2 * age(p, 'navn', 'Bo') },
      {
        uses: ['navn', 'gave'],
        test: (p) => !['Bok', 'Teleskop', 'Sykkel'].some((g) => p('gave', g) === p('navn', 'Cecilie')),
      },
      { uses: ['navn'], test: (p) => p('navn', 'Didrik') > p('navn', 'Ada') },
      { uses: ['gave'], test: (p) => age(p, 'gave', 'Dukke') + age(p, 'gave', 'Lego') === 11 },
      { uses: ['navn'], test: (p) => age(p, 'navn', 'Fredrik') !== 4 },
      { uses: ['navn', 'gave'], test: (p) => ['Kjelke', 'Sykkel'].some((g) => p('gave', g) === p('navn', 'Emma')) },
      { uses: ['navn', 'gave'], test: (p) => p('navn', 'Fredrik') < p('gave', 'Sykkel') },
      { uses: ['navn', 'gave'], test: (p) => p('navn', 'Didrik') === p('gave', 'Sykkel') + 1 },
    ];
    assert.equal(clues.length, r2.giftClues.length, 'predikatene må speile hintene på siden');
    const solutions = solveZebra(A, clues.filter(Boolean));
    assert.equal(solutions.length, 1);
    const initials = solutions[0].gave.map((g) => g[0]).join('');
    assert.equal(initials, fasit.rom2.gaver);
    assert.equal(new Set(r2.gifts.map((g) => g[0])).size, r2.gifts.length, 'unike forbokstaver');
  });

  test('lås 4: maks glede, og grådig strategi gir feil svar', () => {
    const { best } = knapsack(r2.sledItems, r2.sledCapacity);
    assert.equal(String(best), fasit.rom2.slede);
    assert.ok(greedyKnapsack(r2.sledItems, r2.sledCapacity) < best);
  });
});

// ======================================================================
describe('Rom 3 – Mysteriet på verkstedet', () => {
  const people = r3.suspects;
  const liarCount = (t) => people.filter((p) => !t[p]).length;
  // Speiler utsagnene i data.js
  const logic = {
    Bjelle: (t) => !(t.Kanel && t.Pepper),
    Kanel: (t) => !t.Bjelle,
    Mistel: (t) => liarCount(t) === 2,
    Pepper: (t) => t.Snø === t.Pepper,
    Snø: (t) => t.Mistel === t.Bjelle,
  };

  test('lås 1: sannsiger/løgner-gåten har én løsning', () => {
    assert.deepEqual(r3.statements.map(([w]) => w), people);
    const solutions = solveKnightsKnaves(people, logic);
    assert.equal(solutions.length, 1);
    assert.equal(normalize(solutions[0].join(' '), 'set'), normalize(fasit.rom3.vitner, 'set'));
  });

  const toMin = (t) => {
    const [h, m] = t.split(':').map(Number);
    return h * 60 + m;
  };

  async function aloneIntervals() {
    const log = JSON.parse(await readFile(new URL('../site/rom3/data/dorlogg.json', import.meta.url), 'utf8'));
    const events = log.hendelser.filter((e) => e.rom === 'Pakkesalen');
    const inside = new Set();
    const result = [];
    let soloSince = null;
    let soloWho = null;
    let soloEntry = null;
    const entryTime = {};
    for (const e of events) {
      const now = toMin(e.tid);
      if (soloWho) result.push({ who: soloWho, from: soloSince, to: now, entered: soloEntry });
      soloWho = null;
      if (e.retning === 'INN') {
        assert.ok(!inside.has(e.nisse), `${e.nisse} går inn to ganger`);
        inside.add(e.nisse);
        entryTime[e.nisse] = e.tid;
      } else {
        assert.ok(inside.has(e.nisse), `${e.nisse} går ut uten å ha gått inn`);
        inside.delete(e.nisse);
      }
      if (inside.size === 1) {
        [soloWho] = inside;
        soloSince = now;
        soloEntry = entryTime[soloWho];
      }
    }
    assert.equal(inside.size, 0, 'alle har gått ut til slutt');
    return result;
  }

  test('lås 2: bare én løgner var alene i Pakkesalen lenge nok', async () => {
    const [liars] = solveKnightsKnaves(people, logic);
    const from = toMin('23:10');
    const to = toMin('23:58');
    const candidates = (await aloneIntervals())
      .map((i) => ({ ...i, from: Math.max(i.from, from), to: Math.min(i.to, to) }))
      .filter((i) => i.to - i.from >= 10);
    const liarCandidates = candidates.filter((c) => liars.includes(c.who));
    assert.equal(liarCandidates.length, 1);
    assert.equal(liarCandidates[0].who, hemmeligheter.rom3.gjerningsnisse);
    assert.equal(normalize(liarCandidates[0].entered), normalize(fasit.rom3.dorlogg));
    // Lås 1 må være nødvendig: en sannferdig nisse oppfyller også tidskravet.
    assert.ok(candidates.some((c) => !liars.includes(c.who)), 'lås 1 skal være nødvendig');
  });

  test('lås 3: emojilappen dekodes entydig til metoden', () => {
    const plain = hemmeligheter.rom3.lappKlartekst.split(' ');
    assert.equal(plain.length, r3.cipherWords.length);
    const map = new Map();
    const reverse = new Map();
    plain.forEach((word, wi) => {
      const sym = [...r3.cipherWords[wi]];
      assert.equal(sym.length, word.length, `ord ${wi} har feil lengde`);
      [...word].forEach((ch, i) => {
        if (!/[A-Z]/.test(ch)) return assert.equal(sym[i], ch);
        assert.equal(map.get(sym[i]) ?? ch, ch, `${sym[i]} brukes for flere bokstaver`);
        assert.equal(reverse.get(ch) ?? sym[i], sym[i], `${ch} har flere symboler`);
        map.set(sym[i], ch);
        reverse.set(ch, sym[i]);
      });
    });
    for (const [s, l] of r3.tornKey) assert.equal(map.get(s), l, 'den avrevne nøkkelen stemmer');
    const signature = [...r3.cipherWords.at(-1)].map((s) => map.get(s)).join('');
    assert.equal(signature, hemmeligheter.rom3.gjerningsnisse.toUpperCase(), 'underskriften er sabotøren');
    assert.ok(plain.includes(fasit.rom3.lapp));
  });
});

// ======================================================================
describe('Rom 4 – Pepperkakebakeriet', () => {
  test('lås 1: kodelåsen har nøyaktig én løsning, og alle hintene trengs', () => {
    assert.deepEqual(solveCodeLock(r4.codeClues, r4.codeLength), [fasit.rom4.kakeboks]);
    r4.codeClues.forEach((_, i) => {
      const fewer = r4.codeClues.filter((__, j) => j !== i);
      assert.ok(solveCodeLock(fewer, r4.codeLength).length > 1, `hint ${i + 1} er overflødig`);
    });
  });

  test('lås 2: regnestykkene gir svaret – og «fra venstre mot høyre» er en felle', () => {
    // Løs likningene ovenfra og ned.
    const v = {};
    const terms = (expr) => expr.split(/\s*[+×]\s*/);
    for (const [left, right] of r4.recipe.slice(0, -1)) {
      const t = terms(left);
      const unknown = t.filter((x) => !(x in v));
      assert.equal(new Set(unknown).size, 1, `${left} skal ha én ukjent`);
      const known = t.filter((x) => x in v).reduce((a, x) => a + v[x], 0);
      v[unknown[0]] = (Number(right) - known) / unknown.length;
      assert.ok(Number.isInteger(v[unknown[0]]));
    }
    const [lastLeft, q] = r4.recipe.at(-1);
    assert.equal(q, '?');
    const expr = lastLeft.replace(/[^\s+×]+/gu, (x) => String(v[x])).replace(/×/g, '*');
    assert.equal(String(eval(expr)), fasit.rom4.oppskrift); // eslint-disable-line no-eval
    const [a, , b, , c] = expr.split(/\s+/);
    const leftToRight = (Number(a) + Number(b)) * Number(c);
    assert.notEqual(String(leftToRight), fasit.rom4.oppskrift);
  });

  test('lås 3: pepperkakebyen har nøyaktig én løsning', () => {
    const nb = (a, b) => Math.abs(a - b) === 1;
    const clues = [
      { uses: ['Tak'], test: (p) => p('Tak', 'grønn') === 3 },
      { uses: ['Baker'], test: (p) => p('Baker', 'Ingrid') === p('Baker', 'Mari') + 2 },
      { uses: ['Tak', 'Pynt'], test: (p) => p('Pynt', 'kokos') === p('Tak', 'rosa') },
      { uses: ['Tak'], test: (p) => nb(p('Tak', 'hvit'), p('Tak', 'gul')) },
      { uses: ['Baker', 'Pynt'], test: (p) => p('Pynt', 'sølvkuler') === p('Baker', 'Ola') },
      { uses: ['Pynt'], test: (p) => p('Pynt', 'mandler') === p('Pynt', 'smarties') + 1 },
      { uses: ['Baker', 'Tak'], test: (p) => p('Tak', 'hvit') === p('Baker', 'Ola') },
    ];
    assert.equal(clues.length, r4.town.clues.length, 'predikatene må speile hintene på siden');
    const solutions = solveZebra(r4.town.attributes, clues);
    assert.equal(solutions.length, 1);
    assert.equal(solutions[0].Baker.map((n) => n[0]).join(''), fasit.rom4.pepperkakebyen);
    assert.equal(new Set(r4.town.attributes.Baker.map((n) => n[0])).size, 4, 'unike forbokstaver');
  });
});

// ======================================================================
describe('Rom 5 – Nissens postkontor', () => {
  test('lås 1: forbokstavene i brevet staver ønsket', () => {
    const acrostic = r5.letterLines.map((l) => l[0].toUpperCase()).join('');
    assert.equal(acrostic, fasit.rom5.brevet);
    assert.match(r5.letterPs, /først/);
  });

  const sort = (tree, b) => (tree.hylle ? tree.hylle : sort(tree.test(b) ? tree.ja : tree.nei, b));

  test('lås 2: brevene havner på hyllene som staver svaret', () => {
    const shelves = r5.mailPile.map((b) => sort(r5.sorter, b)).join('');
    assert.equal(shelves, fasit.rom5.sortering);
  });

  test('lås 2: spørsmålene og testene stemmer overens, og hyllene er unike', () => {
    const leaves = [];
    const walk = (n) => {
      if (n.hylle) return leaves.push(n.hylle);
      assert.ok(n.q && typeof n.test === 'function');
      walk(n.ja);
      walk(n.nei);
    };
    walk(r5.sorter);
    assert.equal(new Set(leaves).size, leaves.length, 'hver hylle har sin egen bokstav');
    // Grensetilfellene er med med vilje: 500 g er ikke «over 500 g», 10 år er ikke «yngre enn 10», 5000 er ikke «lavere enn 5000».
    assert.ok(r5.mailPile.some((b) => b.vekt === 500));
    assert.ok(r5.mailPile.some((b) => b.alder === 10));
    assert.ok(r5.mailPile.some((b) => b.postnr === '5000'));
    assert.ok(r5.mailPile.some((b) => b.navn.length === 4));
  });

  test('lås 3: landsbyen har en Euler-sti med nøyaktig to mulige endepunkter', () => {
    const names = Object.keys(r5.village.nodes);
    for (const [a, b] of r5.village.streets) assert.ok(names.includes(a) && names.includes(b), `${a}–${b}`);
    const { connected, odd, deg } = graphDegrees(names, r5.village.streets);
    assert.ok(connected);
    assert.equal(odd.length, 2);
    assert.equal(normalize(odd.join(' '), 'set'), normalize(fasit.rom5.postruten, 'set'));
    assert.equal(deg.Postkontoret % 2, 0, 'postkontoret er fellen, ikke svaret');
  });
});

// ======================================================================
describe('Rom 6 – Julemarkedet', () => {
  test('lås 1: hvert ord finnes nøyaktig én gang, og restbokstavene staver svaret', () => {
    const size = r6.wordGrid.length;
    assert.ok(r6.wordGrid.every((r) => [...r].length === size), 'kvadratisk rutenett');
    const covered = new Set();
    for (const w of r6.wordList) {
      const hits = findWord(r6.wordGrid, w);
      assert.equal(hits.length, 1, `${w} finnes ${hits.length} ganger`);
      hits[0].forEach(([r, c]) => covered.add(r * size + c));
    }
    const rest = [...r6.wordGrid.join('')].filter((_, i) => !covered.has(i)).join('');
    assert.equal(rest, fasit.rom6.ordsok);
  });

  test('lås 2: mini-sudokuen har én løsning, og stjernerutene gir koden', () => {
    const solutions = solveSudoku(r6.sudoku, ['1', '2', '3', '4'], 2, 2);
    assert.equal(solutions.length, 1);
    for (const [r, c] of r6.sudokuStars) assert.equal(r6.sudoku[r][c], '.', 'stjerneruter skal være tomme');
    assert.equal(r6.sudokuStars.map(([r, c]) => solutions[0][r][c]).join(''), fasit.rom6.kodelas);
  });

  test('lås 3: køen har nøyaktig én rekkefølge, og alle hintene trengs', () => {
    const clues = [
      (p) => p.Henrik > p.Noah,
      (p) => p.Sofie === p.Noah - 1,
      (p) => Math.abs(p.Ida - p.Noah) === 3,
      (p) => p.Jakob > p.Henrik,
      (p) => Math.abs(p.Jakob - p.Ida) !== 1,
    ];
    assert.equal(clues.length, r6.queueClues.length);
    const orders = permutations(r6.queueKids).map((o) => Object.fromEntries(o.map((k, i) => [k, i])));
    const solve = (cs) => orders.filter((p) => cs.every((c) => c(p)));
    const [only, ...rest] = solve(clues);
    assert.equal(rest.length, 0);
    const initials = Object.keys(only)
      .sort((a, b) => only[a] - only[b])
      .map((k) => k[0])
      .join('');
    assert.equal(initials, fasit.rom6.koen);
    clues.forEach((_, i) => assert.ok(solve(clues.filter((__, j) => j !== i)).length > 1, `hint ${i + 1} er overflødig`));
  });
});

// ======================================================================
describe('Rom 7 – Ekspedisjonen', () => {
  test('lås 1: korteste tid over broen, og «den raskeste følger alle» er en felle', () => {
    const times = r7.bridge.hikers.map((h) => h.min);
    const best = bridgeAndTorch(times, r7.bridge.capacity);
    assert.equal(String(best), fasit.rom7.broen);
    assert.ok(bridgeEscortFastest(times) > best);
  });

  test('lås 2: minste antall helletrekk', () => {
    const { capacities, start, target } = r7.jugs;
    assert.equal(start.reduce((a, b) => a + b), target.reduce((a, b) => a + b), 'ingenting forsvinner');
    const { steps } = pourPuzzle(capacities, start, (s) => s.join() === target.join());
    assert.equal(String(steps), fasit.rom7.glogg);
  });

  test('lås 3: tapsposisjonene for Grinchen er nøyaktig svaret', () => {
    const { moves, min, max } = r7.nimGame;
    const losing = losingPositions(max, moves).filter((n) => n >= min);
    assert.equal(normalize(losing.join(' '), 'set'), normalize(fasit.rom7.nim, 'set'));
  });

  test('lås 4: bokstavregningen har nøyaktig én løsning', () => {
    const { addends, sum } = r7.cryptarithm;
    const solutions = solveCryptarithm(addends, sum);
    assert.equal(solutions.length, 1);
    assert.equal(String(solutions[0].num(sum)), fasit.rom7.toppen);
  });
});

// ======================================================================
describe('Rom 8 – Lysfabrikken', () => {
  test('lås 1: lysslyngen er binærkode for ordet', () => {
    assert.ok(r8.lightGroups.every((g) => /^[01]{5}$/.test(g)));
    const word = r8.lightGroups.map((g) => String.fromCharCode(64 + parseInt(g, 2))).join('');
    assert.equal(word, fasit.rom8.lysslynge);
  });

  test('lås 2: nøyaktig én bryterstilling tenner alle stjernene', () => {
    const ok = [];
    const n = r8.switches.length;
    for (let m = 0; m < 1 << n; m++) {
      const bits = r8.switches.map((_, i) => Boolean(m & (1 << (n - 1 - i))));
      const v = r8.evaluateCircuit(Object.fromEntries(r8.switches.map((s, i) => [s, bits[i]])));
      if (r8.lamps.every((l) => v[l])) ok.push(bits.map(Number).join(''));
    }
    assert.deepEqual(ok, [fasit.rom8.kretskort]);
  });

  test('lås 3: nonogrammet har én løsning, og den viser ordet', () => {
    const { rows, cols } = r8.nonogram;
    const solutions = solveNonogram(rows, cols, 2);
    assert.equal(solutions.length, 1);
    const [grid] = solutions;
    // Mørke kolonner deler bildet i bokstaver på 3 × 5 ruter.
    const FONT = {
      B: ['110', '101', '110', '101', '110'],
      I: ['111', '010', '010', '010', '111'],
      K: ['101', '101', '110', '101', '101'],
      L: ['100', '100', '100', '100', '111'],
      N: ['110', '101', '101', '101', '101'],
    };
    const word = fasit.rom8.pixelpynt;
    const expected = FONT.B.map((_, r) => [...word].map((ch) => FONT[ch][r]).join('0'));
    assert.deepEqual(grid.map((r) => r.join('')), expected);
    assert.deepEqual(grid.map(nonogramClue), rows);
  });

  test('lås 4: korteste løsning på kontrollpanelet er entydig', () => {
    const solutions = solveLightsOut(r8.panel).map((s) => s.map(([r, c]) => 'ABCDE'[c] + (r + 1)).sort());
    assert.ok(solutions.length > 1, 'flere løsninger – det er derfor «korteste» trengs');
    const min = Math.min(...solutions.map((s) => s.length));
    const shortest = solutions.filter((s) => s.length === min);
    assert.equal(shortest.length, 1);
    assert.equal(normalize(shortest[0].join(' '), 'set'), normalize(fasit.rom8.lysbrett, 'set'));
  });
});

// ======================================================================
describe('Rom 9 – Nissens hemmelige arkiv', () => {
  test('lås 1: skytalen gir beskjeden bare med riktig antall kanter', () => {
    const { skytaleKanter, skytaleKlartekst } = hemmeligheter.rom9;
    const [min, max] = r9.skytaleRange;
    assert.ok(skytaleKanter >= min && skytaleKanter <= max, 'riktig tykkelse finnes i verktøyet');
    const readable = [];
    for (let f = min; f <= max; f++) if (r9.wrapStrip(r9.skytaleStrip, f).join('') === skytaleKlartekst) readable.push(f);
    assert.deepEqual(readable, [skytaleKanter]);
    assert.ok(skytaleKlartekst.includes(fasit.rom9.skytale));
  });

  test('lås 2: klokkeslagene er Polybius-koden for ordet', () => {
    const square = ['ABCDE', 'FGHIK', 'LMNOP', 'QRSTU', 'VWXYZ'];
    assert.ok(r9.bellCode.every(([a, b]) => a >= 1 && a <= 5 && b >= 1 && b <= 5));
    const word = r9.bellCode.map(([r, c]) => square[r - 1][c - 1]).join('');
    assert.equal(word, fasit.rom9.klokkene);
  });

  test('lås 3: bokstavsudokuen har én løsning, og seglene staver ordet', () => {
    const { grid, symbols, boxRows, boxCols, sealed } = r9.letterSudoku;
    const solutions = solveSudoku(grid, symbols, boxRows, boxCols);
    assert.equal(solutions.length, 1);
    for (const [r, c] of sealed) assert.equal(grid[r][c], '.', 'seglruter skal være tomme');
    assert.equal(sealed.map(([r, c]) => solutions[0][r][c]).join(''), fasit.rom9.sudoku);
  });

  test('lås 4: bokchifferet peker ut ordet i dagboka', () => {
    const words = r9.diary.map((l) => l.match(/[A-Za-zÆØÅæøå]+/g));
    const word = r9.diaryCode
      .map((code) => {
        const [l, w, c] = code.split('-').map(Number);
        const target = words[l - 1]?.[w - 1];
        assert.ok(target, `${code} peker utenfor dagboka`);
        return [...target.toUpperCase()][c - 1];
      })
      .join('');
    assert.equal(word, fasit.rom9.dagboka);
  });
});

// ---------- Hjelpere for kodingsrommene (uavhengige av sidens egen kode) ----------
const rot13 = (t) => t.replace(/[a-z]/gi, (c) => {
  const b = c <= 'Z' ? 65 : 97;
  return String.fromCharCode(((c.charCodeAt(0) - b + 13) % 26) + b);
});
const fromHex = (h) => Buffer.from(h.replace(/\s+/g, ''), 'hex');
const words = (t) => t.toUpperCase().match(/[A-ZÆØÅ0-9]+/g) ?? [];
const has = (text, answer) => assert.ok(words(text).includes(normalize(answer)), `«${answer}» finnes ikke i: ${text}`);
function fromBase32(s) {
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  let bits = '';
  for (const c of s.replace(/=+$/, '')) {
    const v = A.indexOf(c);
    assert.ok(v >= 0, `ugyldig Base32-tegn ${c}`);
    bits += v.toString(2).padStart(5, '0');
  }
  const out = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) out.push(parseInt(bits.slice(i, i + 8), 2));
  return Buffer.from(out).toString('utf8');
}
const modpow = (b, e, m) => {
  let r = 1n;
  b %= m;
  while (e > 0n) {
    if (e & 1n) r = (r * b) % m;
    b = (b * b) % m;
    e >>= 1n;
  }
  return r;
};
const modinv = (a, m) => {
  let [r0, r1, s0, s1] = [((a % m) + m) % m, m, 1n, 0n];
  while (r1) {
    const q = r0 / r1;
    [r0, r1] = [r1, r0 - q * r1];
    [s0, s1] = [s1, s0 - q * s1];
  }
  assert.equal(r0, 1n, 'ingen invers');
  return ((s0 % m) + m) % m;
};
const bigSqrt = (n) => {
  if (n < 2n) return n;
  let x = n, y = (x + 1n) / 2n;
  while (y < x) [x, y] = [y, (y + n / y) / 2n];
  return x;
};
const bigCbrt = (n) => {
  let lo = 0n, hi = 1n;
  while (hi ** 3n <= n) hi *= 2n;
  while (lo < hi) {
    const mid = (lo + hi + 1n) / 2n;
    if (mid ** 3n <= n) lo = mid;
    else hi = mid - 1n;
  }
  return lo;
};
const intToText = (m) => {
  let h = m.toString(16);
  if (h.length % 2) h = '0' + h;
  return Buffer.from(h, 'hex').toString('utf8');
};
const isPrime = (n) => {
  if (n < 2n) return false;
  for (const p of [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n]) {
    if (n === p) return true;
    if (n % p === 0n) return false;
  }
  let d = n - 1n, s = 0n;
  while (d % 2n === 0n) [d, s] = [d / 2n, s + 1n];
  outer: for (const a of [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n]) {
    let x = modpow(a, d, n);
    if (x === 1n || x === n - 1n) continue;
    for (let i = 1n; i < s; i++) {
      x = (x * x) % n;
      if (x === n - 1n) continue outer;
    }
    return false;
  }
  return true;
};

describe('Rom 10 – Det digitale julekortet', () => {
  test('lås 1: Base64-kortet inneholder koden', () => {
    assert.match(r10.cardBase64, /^[A-Za-z0-9+/]+=*$/);
    has(Buffer.from(r10.cardBase64, 'base64').toString('utf8'), fasit.rom10.julekort);
  });
  test('lås 2: hex-lappen er gyldig UTF-8 og nevner gjenstanden', () => {
    const text = fromHex(r10.labelHex).toString('utf8');
    assert.ok(!text.includes('�'));
    has(text, fasit.rom10.pakkelapp);
  });
  test('lås 3: ROT13 gir en gåte med riktig antall bokstaver, uten å røpe svaret', () => {
    const text = rot13(r10.stampRot13);
    assert.match(text, /Gratulerer, dere kan ROT13!/);
    assert.match(text, /seks armer/);
    assert.match(text, /åtte bokstaver/);
    assert.equal([...fasit.rom10.gaate].length, 8);
    assert.ok(!normalize(text).includes(normalize(fasit.rom10.gaate)));
  });
});

describe('Rom 11 – Julebordet', () => {
  test('lås 1: URL-dekoding gir garderobekoden', () => {
    const msg = new URL(r11.inviteUrl).searchParams.get('melding');
    has(msg, fasit.rom11.lenke);
    assert.ok(!r11.inviteUrl.toUpperCase().includes(fasit.rom11.lenke), 'koden står ikke i klartekst i lenka');
  });
  test('lås 2: nøyaktig én gavering passer, alle hint trengs, og svaret er forbokstavene fra Anne', () => {
    const P = r11.santaPeople.map((p) => p.navn);
    const W = new Set(r11.santaPeople.filter((p) => p.kjonn === 'kvinne').map((p) => p.navn));
    const preds = [
      (g) => P.every((p) => W.has(p) !== W.has(g[p])),
      (g) => g[g.Kari] === 'Anne',
      (g) => g[g[g.Jonas]] === 'Anne',
      (g) => g.Kari !== 'Mats',
    ];
    assert.equal(preds.length, r11.santaClues.length);
    // Alle ringer: Anne fast først, resten permutert.
    const rings = permutations(P.slice(1)).map((rest) => {
      const order = ['Anne', ...rest];
      return Object.fromEntries(order.map((p, i) => [p, order[(i + 1) % order.length]]));
    });
    assert.equal(rings.length, 120);
    const ok = (skip) => rings.filter((g) => preds.every((f, i) => i === skip || f(g)));
    const sol = ok(-1);
    assert.equal(sol.length, 1);
    for (let i = 0; i < preds.length; i++) assert.ok(ok(i).length > 1, `hint ${i + 1} er overflødig`);
    let cur = 'Anne';
    let initials = '';
    for (let i = 0; i < 5; i++) {
      cur = sol[0][cur];
      initials += cur[0];
    }
    assert.equal(initials, fasit.rom11.nissen);
    const chain = ['Anne'];
    for (let i = 0; i < 6; i++) chain.push(sol[0][chain.at(-1)]);
    assert.equal(chain.join(' → '), hemmeligheter.rom11.gaverekke);
  });
  test('lås 3: desimalbytene er UTF-8 for retten', () => {
    const text = Buffer.from(r11.placeCards.split(' ').map(Number)).toString('utf8');
    assert.equal(normalize(text), normalize(fasit.rom11.bordkort));
  });
});

describe('Rom 12 – Grinchens lekkede e-post', () => {
  test('lås 1: MIME-vedlegget dekodes til huskelista', () => {
    const text = Buffer.from(r12.attachmentLines.join(''), 'base64').toString('utf8');
    assert.match(text, /^HUSKELISTE/);
    has(text.trim().split('\n').at(-1), fasit.rom12.vedlegg);
  });
  test('lås 2: Base64 → Gunzip gir planen', () => {
    const raw = Buffer.from(r12.gzipLines.join(''), 'base64');
    assert.equal(raw.subarray(0, 2).toString('hex'), '1f8b', 'gzip-signatur');
    const text = gunzipSync(raw).toString('utf8');
    has(text, fasit.rom12.gzip);
    assert.ok(!normalize(raw.toString('latin1')).includes(normalize(fasit.rom12.gzip)));
  });
  test('lås 3: bare nøkkelen 24 gir lesbar tekst', () => {
    const bytes = fromHex(r12.xorHex);
    const readable = [];
    for (let k = 0; k < 256; k++) {
      const t = Buffer.from(bytes.map((b) => b ^ k)).toString('utf8');
      if (!t.includes('�') && /^[\p{L}\p{N} .,:!?-]+$/u.test(t)) readable.push([k, t]);
    }
    assert.equal(readable.length, 1, JSON.stringify(readable));
    assert.equal(readable[0][0], hemmeligheter.rom12.xorNokkel);
    has(readable[0][1], fasit.rom12.xor);
  });
});

describe('Rom 13 – Gavelageret', () => {
  const DIR = [[-1, 0], [0, 1], [1, 0], [0, -1]];
  function expand(p) {
    const out = [];
    for (const t of p.match(/\d*\([^)]*\)|\d*[FVH]/g)) {
      const [, n, body] = t.match(/^(\d*)(.*)$/);
      const cmds = body.startsWith('(') ? expand(body.slice(1, -1)) : [body];
      for (let i = 0; i < (n ? Number(n) : 1); i++) out.push(...cmds);
    }
    return out;
  }
  test('lås 1: programmene holder seg på kartet og staver ordet', () => {
    const g = r13.grid.map((row) => [...row]);
    const size = g.length;
    assert.ok(g.every((row) => row.length === size));
    assert.equal(g[size - 1][0], '.');
    const letters = r13.programs.map((p) => {
      let [r, c, d] = [size - 1, 0, 0];
      for (const t of expand(p)) {
        if (t === 'V') d = (d + 3) % 4;
        else if (t === 'H') d = (d + 1) % 4;
        else {
          [r, c] = [r + DIR[d][0], c + DIR[d][1]];
          assert.ok(r >= 0 && c >= 0 && r < size && c < size, `${p} kjører utenfor kartet`);
        }
      }
      return g[r][c];
    });
    assert.equal(letters.join(''), fasit.rom13.robot);
  });
  test('lås 2: nøyaktig de oppgitte pakkene har feil kontrollsiffer', () => {
    const check = (code) => {
      const s = [...code.slice(0, 12)].reduce((a, x, i) => a + Number(x) * (i % 2 ? 3 : 1), 0);
      return (10 - (s % 10)) % 10;
    };
    assert.equal(check('5901234123457'), 7, 'kjent eksempel');
    assert.ok(r13.barcodes.every((c) => /^\d{13}$/.test(c)));
    const fake = r13.barcodes.flatMap((c, i) => (check(c) === Number(c[12]) ? [] : [i + 1]));
    assert.equal(fake.join(' '), fasit.rom13.strekkode);
  });
  test('lås 3: Base32-loggen inneholder koden', () => {
    assert.match(r13.logBase32, /^[A-Z2-7]+=*$/);
    has(fromBase32(r13.logBase32), fasit.rom13.logg);
  });
});

describe('Rom 14 – Nissens kryptolab', () => {
  test('lås 1: JWT-en har det hemmelige ordet i nyttelasten', () => {
    const [header, payload, sig] = r14.token.split('.');
    assert.equal(JSON.parse(Buffer.from(header, 'base64url')).typ, 'JWT');
    assert.ok(sig.length > 20);
    assert.equal(JSON.parse(Buffer.from(payload, 'base64url')).hemmelig_ord, fasit.rom14.jwt);
  });
  test('lås 2: løken skrelles med oppskriften i hintet', () => {
    let t = Buffer.from(r14.onionLines.join(''), 'base64').toString('utf8');
    assert.match(t, /^[0-9a-f]+$/);
    t = fromHex(t).toString('utf8');
    t = [...rot13(t)].reverse().join('');
    t = Buffer.from(t, 'base64').toString('utf8');
    has(t, fasit.rom14.lok);
  });
  test('lås 3: signaturen gir entydige nøkler, og dekryptering gir passordet', () => {
    const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const enc = (t, a, b) => t.replace(/[A-Z]/g, (c) => A[(a * A.indexOf(c) + b) % 26]);
    const keys = [];
    for (let a = 1; a < 26; a++) {
      if ([2, 13].some((p) => a % p === 0)) continue;
      for (let b = 0; b < 26; b++) if (r14.affineCipher.endsWith(enc('HILSEN GRINCHEN', a, b))) keys.push([a, b]);
    }
    assert.deepEqual(keys, [[hemmeligheter.rom14.affinA, hemmeligheter.rom14.affinB]]);
    const [a, b] = keys[0];
    const dec = Object.fromEntries([...A].map((c) => [enc(c, a, b), c]));
    const plain = r14.affineCipher.replace(/[A-Z]/g, (c) => dec[c]);
    assert.match(plain, /TA MED (\w+) SOM PASSORD/);
    assert.equal(plain.match(/TA MED (\w+) SOM PASSORD/)[1], fasit.rom14.affin);
  });
  test('lås 4: nøyaktig ett passord i søkerommet gir hashen', () => {
    const hits = [];
    for (const r of r14.dishes)
      for (let d = 1; d <= 24; d++) {
        const p = r + String(d).padStart(2, '0');
        if (createHash('sha256').update(p).digest('hex') === r14.passwordHash) hits.push(p);
      }
    assert.deepEqual(hits, [fasit.rom14.hash]);
  });
});

describe('Rom 15 – Grinchens RSA-hvelv', () => {
  test('lås 1: d er den private eksponenten', () => {
    const { p, q, e } = r15.lock1;
    assert.ok(isPrime(BigInt(p)) && isPrime(BigInt(q)));
    const d = modinv(BigInt(e), BigInt((p - 1) * (q - 1)));
    assert.equal(String(d), fasit.rom15.privat);
    const n = BigInt(p * q);
    assert.equal(modpow(modpow(42n, BigInt(e), n), d, n), 42n, 'RSA-runde');
  });
  test('lås 2: faktorisering av n og dekryptering bokstav for bokstav', () => {
    const { n, e, c } = r15.lock2;
    const factors = [];
    for (let i = 2; i * i <= n; i++) if (n % i === 0) factors.push(i, n / i);
    assert.deepEqual(factors, [hemmeligheter.rom15.p2, hemmeligheter.rom15.q2]);
    const d = modinv(BigInt(e), BigInt((factors[0] - 1) * (factors[1] - 1)));
    const word = c.map((x) => String.fromCharCode(64 + Number(modpow(BigInt(x), d, BigInt(n))))).join('');
    assert.equal(word, fasit.rom15.bokstaver);
  });
  test('lås 3: c = m³ uten modulo, så kubikkroten gir meldingen', () => {
    const n = BigInt(r15.lock3.n), c = BigInt(r15.lock3.c);
    assert.equal(r15.lock3.e, '3');
    assert.ok(n.toString(2).length >= 500, 'n skal være stor');
    const m = bigCbrt(c);
    assert.equal(m ** 3n, c, 'eksakt kubikkrot');
    assert.ok(m ** 3n < n);
    assert.equal(modpow(m, 3n, n), c);
    assert.equal(intToText(m), fasit.rom15.kuberot);
  });
  test('lås 4: Fermat faktoriserer n på første forsøk og gir meldingen', () => {
    const n = BigInt(r15.lock4.n), e = BigInt(r15.lock4.e), c = BigInt(r15.lock4.c);
    const a = bigSqrt(n) + 1n;
    const b2 = a * a - n;
    const b = bigSqrt(b2);
    assert.equal(b * b, b2, 'første a gir et kvadrattall');
    const [p, q] = [a - b, a + b];
    assert.deepEqual([String(p), String(q)], [hemmeligheter.rom15.p4, hemmeligheter.rom15.q4]);
    assert.ok(isPrime(p) && isPrime(q));
    assert.ok(q - p < 2_000_000n, 'p og q ligger omtrent en million fra hverandre');
    const d = modinv(e, (p - 1n) * (q - 1n));
    assert.equal(intToText(modpow(c, d, n)), fasit.rom15.fermat);
  });
  test('hvelv-verktøyene på siden regner riktig', async () => {
    const h = await import('../site/rom15/hvelv.js');
    assert.equal(h.inv(13, 2668), 821n);
    assert.equal(h.pow(615, 2753, 3233), 19n);
    assert.equal(h.rot(27n, 3), 3n);
    assert.equal(h.rot(26n, 3), 2n);
    assert.equal(h.isqrt(10n ** 40n), 10n ** 20n);
    assert.equal(h.tilTekst(h.tilTall('Snø')), 'Snø');
    assert.equal(h.gcd(84, 36), 12n);
    assert.throws(() => h.inv(4, 8));
    assert.throws(() => h.big('12a'));
  });
});

