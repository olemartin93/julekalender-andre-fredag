// Beviser at hver gåte faktisk kan løses ut fra informasjonen på siden,
// at løsningen er entydig, og at den gir svaret i fasiten.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { normalize } from '../site/js/crypto.js';
import * as r1 from '../site/rom1/data.js';
import * as r2 from '../site/rom2/data.js';
import * as r3 from '../site/rom3/data.js';
import { fasit, hemmeligheter } from './fasit.mjs';
import {
  greedyKnapsack,
  greedyTour,
  knapsack,
  shortestTour,
  solveKnightsKnaves,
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
