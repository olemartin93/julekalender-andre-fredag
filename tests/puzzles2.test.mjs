// Beviser at gåtene i rom 16–24 kan løses ut fra siden, at løsningen er entydig og stemmer med fasiten.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { normalize } from '../site/js/crypto.js';
import * as r16 from '../site/rom16/data.js';
import * as r17 from '../site/rom17/data.js';
import * as r18 from '../site/rom18/data.js';
import * as r19 from '../site/rom19/data.js';
import * as r20 from '../site/rom20/data.js';
import * as r21 from '../site/rom21/data.js';
import * as r22 from '../site/rom22/data.js';
import * as r23 from '../site/rom23/data.js';
import * as r24 from '../site/rom24/data.js';
import { fasit, hemmeligheter } from './fasit.mjs';
import { enigma } from './lib/enigma.mjs';
import { permutations } from './lib/solvers.mjs';

const words = (t) => t.toUpperCase().match(/[A-ZÆØÅ0-9]+/g) ?? [];
const has = (text, answer) => assert.ok(words(text).includes(normalize(answer)), `«${answer}» finnes ikke i: ${text}`);
const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

describe('Rom 16 – Nissens gamle mobil', () => {
  const keyOf = Object.fromEntries(r16.keypad.flatMap(([k, letters]) => [...letters].map((l) => [l, k])));
  test('lås 1: multitap gir koden', () => {
    const text = r16.smsDigits
      .split(' ')
      .map((g) => {
        assert.ok(new Set(g).size === 1, `blandet gruppe ${g}`);
        if (g === '0') return ' ';
        const letters = r16.keypad.find(([k]) => k === g[0])[1];
        assert.ok(g.length <= letters.length);
        return letters[g.length - 1];
      })
      .join('');
    assert.match(text, /^HEI FRA NISSEN/);
    assert.equal(text.split(' ').at(-1), fasit.rom16.sms);
  });
  test('lås 2: ordet blir telefonnummeret', () => {
    assert.equal([...r16.hotlineWord].map((c) => keyOf[c]).join(''), fasit.rom16.nummer);
  });
  test('lås 3: én tast til venstre gir meldingen', () => {
    const plain = [...r16.mittenText]
      .map((c) => {
        for (const row of r16.keyboardRows) {
          const i = row.indexOf(c);
          if (i === 0) assert.fail(`${c} har ingen tast til venstre`);
          if (i > 0) return row[i - 1];
        }
        return c;
      })
      .join('');
    assert.match(plain, /^hei hei, her er nissen/);
    assert.equal(plain.split(' ').at(-1).toUpperCase(), fasit.rom16.tastatur);
  });
});

describe('Rom 17 – Fyrstikkfabrikken', () => {
  const { SEGMENTS, OPERATORS } = r17;
  const key = (s) => [...s].sort().join('');
  const symbol = (set, isOp) => {
    const table = isOp ? OPERATORS : SEGMENTS;
    return Object.keys(table).find((k) => key(table[k]) === key([...set])) ?? null;
  };
  const valid = (eq) => {
    const [l, r] = eq.split('=');
    if (!/^\d+([+-]\d+)+$/.test(l) || !/^\d+$/.test(r) || /(^|[+-])0\d/.test(l) || /^0\d/.test(r)) return false;
    const val = l.match(/[+-]?\d+/g).reduce((a, x) => a + Number(x), 0);
    return val === Number(r);
  };
  /** Alle riktige likninger man kan nå ved å flytte nøyaktig k fyrstikker. */
  function moves(eq, k) {
    const syms = [...eq].map((c) => (c === '=' ? null : { isOp: c in OPERATORS, set: new Set(c in OPERATORS ? OPERATORS[c] : SEGMENTS[c]) }));
    const slots = syms.flatMap((s, i) => (s ? [...(s.isOp ? 'hv' : 'abcdefg')].map((x) => [i, x]) : []));
    const res = new Set();
    const rec = (state, left) => {
      if (left === 0) {
        const out = [...eq].map((c, i) => (c === '=' ? '=' : symbol(state[i], syms[i].isOp)));
        if (out.every(Boolean)) {
          const e = out.join('');
          if (e !== eq && valid(e)) res.add(e);
        }
        return;
      }
      for (const [i, x] of slots) {
        if (!state[i].has(x)) continue;
        for (const [j, y] of slots) {
          if (state[j].has(y) || (i === j && x === y)) continue;
          const st = state.map((s) => s && new Set(s));
          st[i].delete(x);
          st[j].add(y);
          rec(st, left - 1);
        }
      }
    };
    rec(syms.map((s) => s && s.set), k);
    return [...res];
  }
  test('lås 1: nøyaktig én likning med én flyttet fyrstikk', () => {
    assert.ok(!valid(r17.equationOne));
    assert.deepEqual(moves(r17.equationOne, 1), [fasit.rom17.en]);
  });
  test('lås 2: ingen løsning med én, nøyaktig én med to', () => {
    assert.ok(!valid(r17.equationTwo));
    assert.deepEqual(moves(r17.equationTwo, 1), []);
    assert.deepEqual(moves(r17.equationTwo, 2), [fasit.rom17.to]);
  });
  test('lås 3: antall hele kvadrater', () => {
    const { horizontal: h, vertical: v } = r17;
    const H = v.length;
    const W = h[0].length;
    let n = 0;
    for (let s = 1; s <= Math.min(W, H); s++)
      for (let r = 0; r + s <= H; r++)
        for (let c = 0; c + s <= W; c++) {
          let ok = true;
          for (let k = 0; k < s; k++)
            if (h[r][c + k] !== '1' || h[r + s][c + k] !== '1' || v[r + k][c] !== '1' || v[r + k][c + s] !== '1') ok = false;
          if (ok) n++;
        }
    assert.equal(String(n), fasit.rom17.kvadrater);
  });
});

describe('Rom 18 – Julenummeret', () => {
  test('lås 1: ordene passer rutene, og løsningskolonnen gir svaret', () => {
    const ord = hemmeligheter.rom18.kryssordOrd;
    assert.equal(ord.length, r18.crossword.length);
    r18.crossword.forEach((w, i) => assert.equal([...ord[i]].length, w.length, ord[i]));
    assert.equal(ord.map((w, i) => [...w][r18.crossword[i].key]).join(''), fasit.rom18.kryssord);
  });
  test('lås 2: nøyaktig ett ord i lista passer med alle gjetningene, og begge trengs', () => {
    const fb = (guess, ans) => {
      const g = [...guess];
      const a = [...ans];
      const r = Array(5).fill('-');
      const left = {};
      a.forEach((c, i) => (g[i] === c ? (r[i] = 'G') : (left[c] = (left[c] ?? 0) + 1)));
      g.forEach((c, i) => {
        if (r[i] !== 'G' && left[c]) {
          r[i] = 'Y';
          left[c]--;
        }
      });
      return r.join('');
    };
    assert.ok(r18.wordList.every((w) => [...w].length === 5));
    const ok = (skip) => r18.wordList.filter((w) => r18.guesses.every((g, i) => i === skip || fb(g.word, w) === g.result));
    assert.deepEqual(ok(-1), [fasit.rom18.ordgaate]);
    r18.guesses.forEach((_, i) => assert.ok(ok(i).length > 1, `gjetning ${i + 1} er overflødig`));
  });
  test('lås 3: anagrammene og forbokstavene', () => {
    const ord = hemmeligheter.rom18.anagramOrd;
    const sorted = (w) => [...w].sort().join('');
    r18.anagrams.forEach((a, i) => {
      assert.equal(sorted(a.letters), sorted(ord[i]));
      assert.notEqual(a.letters, ord[i]);
    });
    assert.equal(ord.map((w) => w[0]).join(''), fasit.rom18.anagram);
  });
});

describe('Rom 19 – Enigma-maskinen', () => {
  const ct = (id) => r19.messages[id].ciphertext.replace(/\s/g, '');
  // Meldingene slutter med «…ER <KODEORD>»
  const kode = (plain) => plain.match(/^HEIGRINCHX.*ORD(?:ET)?ER([A-Z]+)$/)?.[1];
  test('chifferteksten er nøyaktig klarteksten kryptert (ingen ekstra bokstaver)', () => {
    const cfg = {
      maskin: { rotors: ['II', 'IV', 'I'], rings: 'BUL', pos: 'JUL', plugs: 'GR IN CH' },
      start: { rotors: ['II', 'IV', 'I'], rings: 'BUL', pos: `JU${hemmeligheter.rom19.startposisjon}`, plugs: 'GR IN CH' },
      stecker: { rotors: ['V', 'II', 'III'], rings: 'NIS', pos: 'SEN', plugs: 'KN ES TA HU LY' },
      rotorer: { rotors: hemmeligheter.rom19.rotorer, rings: 'GOD', pos: 'JUL', plugs: 'PO LA RS' },
    };
    for (const [id, c] of Object.entries(cfg)) {
      const plain = enigma(ct(id), c);
      assert.ok(kode(plain), `${id}: ${plain}`);
      assert.equal(enigma(plain, c).match(/.{1,5}/g).join(' '), r19.messages[id].ciphertext);
    }
  });
  test('kjent testvektor', () => {
    assert.equal(enigma('AAAAA', { rotors: ['I', 'II', 'III'], rings: 'AAA', pos: 'AAA' }), 'BDZGO');
  });
  test('lås 1: dagens innstillinger', () => {
    const p = enigma(ct('maskin'), { rotors: ['II', 'IV', 'I'], rings: 'BUL', pos: 'JUL', plugs: 'GR IN CH' });
    assert.match(p, /^HEIGRINCH/);
    assert.equal(kode(p), fasit.rom19.maskin);
  });
  test('lås 2: bare én startposisjon gir HEIGRINCH', () => {
    const hits = [...A].filter((x) =>
      enigma(ct('start'), { rotors: ['II', 'IV', 'I'], rings: 'BUL', pos: `JU${x}`, plugs: 'GR IN CH' }).startsWith('HEIGRINCH'),
    );
    assert.deepEqual(hits, [hemmeligheter.rom19.startposisjon]);
    const p = enigma(ct('start'), { rotors: ['II', 'IV', 'I'], rings: 'BUL', pos: `JU${hits[0]}`, plugs: 'GR IN CH' });
    assert.equal(kode(p), fasit.rom19.start);
  });
  test('lås 3: tallparene er kablene', () => {
    const cables = r19.messages.stecker.settings
      .find(([k]) => k === 'Plugboard')[1]
      .split(' · ')
      .map((pair) => pair.split('–').map((n) => A[Number(n) - 1]).join(''))
      .join(' ');
    assert.equal(cables, 'KN ES TA HU LY');
    const p = enigma(ct('stecker'), { rotors: ['V', 'II', 'III'], rings: 'NIS', pos: 'SEN', plugs: cables });
    assert.equal(kode(p), fasit.rom19.stecker);
    const without = enigma(ct('stecker'), { rotors: ['V', 'II', 'III'], rings: 'NIS', pos: 'SEN' });
    assert.ok(!without.includes(fasit.rom19.stecker));
  });
  test('lås 4: ledetrådene gir én rotorrekkefølge, alle trengs, og den dekrypterer', () => {
    const preds = [
      (o) => !o.includes(4),
      (o) => o[0] + o[1] + o[2] === 9,
      (o) => o[0] > o[2],
      (o) => o[1] !== 1,
      (o) => o[0] !== 3,
    ];
    assert.equal(preds.length, r19.rotorClues.length);
    const all = permutations([1, 2, 3, 4, 5]).map((p) => p.slice(0, 3));
    const uniq = [...new Map(all.map((o) => [o.join(), o])).values()];
    assert.equal(uniq.length, 60);
    const ok = (skip) => uniq.filter((o) => preds.every((f, i) => i === skip || f(o)));
    const roman = ['', 'I', 'II', 'III', 'IV', 'V'];
    assert.deepEqual(ok(-1).map((o) => o.map((n) => roman[n])), [hemmeligheter.rom19.rotorer]);
    preds.forEach((_, i) => assert.ok(ok(i).length > 1, `ledetråd ${i + 1} er overflødig`));
    const p = enigma(ct('rotorer'), { rotors: hemmeligheter.rom19.rotorer, rings: 'GOD', pos: 'JUL', plugs: 'PO LA RS' });
    assert.equal(kode(p), fasit.rom19.rotorer);
  });
});

describe('Rom 20 – IT-avdelingen', () => {
  test('lås 1: fargekodene er tekst', () => {
    const text = Buffer.from(r20.paintColors.map((c) => c.slice(1)).join(''), 'hex').toString('latin1');
    has(text, fasit.rom20.farger);
  });
  test('lås 2: mellomrom og tabulatorer i de tomme linjene', () => {
    const lines = r20.blankLetter.split('\n').filter((l) => /^[ \t]+$/.test(l));
    assert.ok(lines.every((l) => l.length === 8));
    const text = lines.map((l) => String.fromCharCode(parseInt(l.replace(/ /g, '0').replace(/\t/g, '1'), 2))).join('');
    has(text, fasit.rom20.blank);
    assert.ok(!r20.blankLetter.toUpperCase().includes(fasit.rom20.blank));
  });
  test('lås 3: nøyaktig én innlogging natt til julaften', () => {
    const from = Date.UTC(2026, 11, 24, 0, 0);
    const to = Date.UTC(2026, 11, 24, 6, 0);
    const hits = r20.loginLog
      .map(([t, u]) => [t.length === 13 ? Number(t) : Number(t) * 1000, u])
      .filter(([ms]) => ms >= from && ms < to);
    assert.deepEqual(hits.map(([, u]) => u), [fasit.rom20.logg]);
    // Fellen: millisekundlinja tolket som sekunder havner langt inn i framtida, ikke i vinduet.
    assert.ok(r20.loginLog.some(([t]) => t.length === 13));
  });
});

describe('Rom 21 – Snølabyrinten', () => {
  test('lås 1: labyrinten er perfekt, og veien staver ordet', () => {
    const n = r21.mazeWalls.length;
    const w = (r, c) => Number(r21.mazeWalls[r][c]);
    const nb = (r, c) => {
      const o = [];
      if (c < n - 1 && !(w(r, c) & 1)) o.push([r, c + 1]);
      if (c > 0 && !(w(r, c - 1) & 1)) o.push([r, c - 1]);
      if (r < n - 1 && !(w(r, c) & 2)) o.push([r + 1, c]);
      if (r > 0 && !(w(r - 1, c) & 2)) o.push([r - 1, c]);
      return o;
    };
    // Ytterkanten er hel
    for (let i = 0; i < n; i++) {
      assert.ok(w(i, n - 1) & 1);
      assert.ok(w(n - 1, i) & 2);
    }
    // Perfekt labyrint: sammenhengende og n² − 1 åpninger (et tre) ⇒ én vei mellom to ruter
    let openings = 0;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) openings += nb(r, c).length;
    assert.equal(openings / 2, n * n - 1);
    const prev = { '0,0': null };
    const q = [[0, 0]];
    while (q.length) {
      const [r, c] = q.shift();
      for (const [a, b] of nb(r, c)) if (!(`${a},${b}` in prev)) {
        prev[`${a},${b}`] = [r, c];
        q.push([a, b]);
      }
    }
    assert.equal(Object.keys(prev).length, n * n);
    const path = [];
    for (let cur = [n - 1, n - 1]; cur; cur = prev[cur.join()]) path.unshift(cur);
    const word = path.map(([r, c]) => r21.mazeLetters[r][c]).filter((ch) => ch !== '.').join('');
    assert.equal(word, fasit.rom21.labyrint);
  });
  test('lås 2: antall veier ned akebakken', () => {
    const g = r21.hill;
    const n = g.length;
    const dp = g.map((row) => [...row].map(() => 0));
    for (let r = 0; r < n; r++)
      for (let c = 0; c < n; c++) {
        if (g[r][c] === 'T') continue;
        dp[r][c] = r === 0 && c === 0 ? 1 : (r ? dp[r - 1][c] : 0) + (c ? dp[r][c - 1] : 0);
      }
    assert.equal(String(dp[n - 1][n - 1]), fasit.rom21.akebakke);
  });
  test('lås 3: færrest trekk over isflaket', () => {
    const g = r21.ice;
    const n = g.length;
    const find = (ch) => {
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (g[r][c] === ch) return [r, c];
    };
    const start = find('S');
    const goal = find('H').join();
    const dist = { [start.join()]: 0 };
    const q = [start];
    while (q.length) {
      const [r, c] = q.shift();
      for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
        let [a, b] = [r, c];
        while (a + dr >= 0 && b + dc >= 0 && a + dr < n && b + dc < n && g[a + dr][b + dc] !== '#') [a, b] = [a + dr, b + dc];
        if (!(`${a},${b}` in dist)) {
          dist[`${a},${b}`] = dist[`${r},${c}`] + 1;
          q.push([a, b]);
        }
      }
    }
    assert.equal(String(dist[goal]), fasit.rom21.isflak);
  });
});

describe('Rom 22 – Verkstedets produksjonsplan', () => {
  test('lås 1: kritisk linje', () => {
    const done = {};
    const finish = (id) => {
      if (id in done) return done[id];
      const t = r22.tasks.find((x) => x.id === id);
      return (done[id] = Math.max(0, ...t.after.map(finish)) + t.hours);
    };
    const total = Math.max(...r22.tasks.map((t) => finish(t.id)));
    assert.equal(String(total), fasit.rom22.plan);
    assert.notEqual(r22.tasks.reduce((a, t) => a + t.hours, 0), total, 'summen er en felle');
  });
  test('lås 2: KenKen har én løsning', () => {
    const P = permutations([1, 2, 3, 4]);
    const sols = [];
    for (const a of P)
      for (const b of P)
        for (const c of P)
          for (const d of P) {
            const sq = [a, b, c, d];
            if (![0, 1, 2, 3].every((j) => new Set(sq.map((row) => row[j])).size === 4)) continue;
            const ok = r22.cages.every(({ cells, op, value }) => {
              const v = cells.map(([r, cc]) => sq[r][cc]);
              if (op === '+') return v.reduce((x, y) => x + y) === value;
              if (op === '×') return v.reduce((x, y) => x * y) === value;
              if (op === '−') return Math.abs(v[0] - v[1]) === value;
              return Math.max(...v) / Math.min(...v) === value;
            });
            if (ok) sols.push(sq);
          }
    assert.equal(sols.length, 1);
    const cells = r22.cages.flatMap((k) => k.cells.map((x) => x.join()));
    assert.equal(new Set(cells).size, 16, 'gruppene dekker rutenettet nøyaktig');
    assert.equal(sols[0][0].join(''), fasit.rom22.kenken);
  });
  test('lås 3: kassene har én plassering, og bokstavene under staver ordet', () => {
    const N = r22.shelfRows.length;
    const place = (len) => {
      const out = [];
      for (let r = 0; r < N; r++)
        for (let c = 0; c < N; c++) {
          if (c + len <= N) out.push([...Array(len)].map((_, i) => [r, c + i]));
          if (len > 1 && r + len <= N) out.push([...Array(len)].map((_, i) => [r + i, c]));
        }
      return out;
    };
    const sols = [];
    const occ = [...Array(N)].map(() => Array(N).fill(0));
    const rec = (i, minIdx) => {
      if (i === r22.boxes.length) {
        const rows = occ.map((row) => row.reduce((a, b) => a + b));
        const cols = [...Array(N)].map((_, c) => occ.reduce((a, row) => a + row[c], 0));
        if (rows.join() === r22.shelfRows.join() && cols.join() === r22.shelfCols.join()) sols.push(occ.map((r) => r.join('')));
        return;
      }
      const len = r22.boxes[i];
      const list = place(len);
      for (let k = i > 0 && r22.boxes[i - 1] === len ? minIdx : 0; k < list.length; k++) {
        const cells = list[k];
        const free = cells.every(([r, c]) => {
          for (let dr = -1; dr <= 1; dr++)
            for (let dc = -1; dc <= 1; dc++) if (occ[r + dr]?.[c + dc]) return false;
          return true;
        });
        if (!free) continue;
        cells.forEach(([r, c]) => (occ[r][c] = 1));
        rec(i + 1, k + 1);
        cells.forEach(([r, c]) => (occ[r][c] = 0));
      }
    };
    rec(0, 0);
    assert.equal(sols.length, 1);
    const word = sols[0].flatMap((row, r) => [...row].flatMap((x, c) => (x === '1' ? [r22.shelfLetters[r][c]] : []))).join('');
    assert.equal(word, fasit.rom22.kasser);
  });
});

describe('Rom 23 – Kodeverkstedet', () => {
  test('lås 1: regex-kryssordet har én løsning, og alle seks uttrykk trengs', () => {
    const AL = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZÆØÅ'];
    const all = [...r23.regexRows, ...r23.regexCols].map((s) => new RegExp(s));
    const triples = [];
    for (const a of AL) for (const b of AL) for (const c of AL) triples.push(a + b + c);
    const solve = (skip) => {
      const rows = all.slice(0, 3).map((re, i) => (i === skip ? triples : triples.filter((t) => re.test(t))));
      const cols = all.slice(3).map((re, i) => (i + 3 === skip ? null : re));
      const out = [];
      for (const a of rows[0])
        for (const b of rows[1])
          for (const c of rows[2]) if (cols.every((re, i) => !re || re.test(a[i] + b[i] + c[i]))) out.push(a + b + c);
      return out;
    };
    assert.deepEqual(solve(-1), [fasit.rom23.regex]);
    for (let i = 3; i < 6; i++) assert.ok(solve(i).length > 1, `uttrykk ${i + 1} er overflødig`);
  });
  test('lås 2: programmet', () => {
    let x = Number(r23.program.match(/^x = (\d+)/)[1]);
    let teller = 0;
    while (x > 1) {
      if (x % 3 === 0) x /= 3;
      else if (x % 2 === 0) x /= 2;
      else x += 1;
      teller++;
    }
    assert.equal(String(teller), fasit.rom23.program);
  });
  test('lås 3: SQL-spørringen', () => {
    const { columns, rows } = r23.wishTable;
    const col = (name) => columns.indexOf(name);
    const res = rows
      .filter((r) => r[col('snill')] === 'ja' && r[col('alder')] < 10)
      .sort((a, b) => b[col('pris')] - a[col('pris')])
      .slice(1, 2)
      .map((r) => r[col('onske')]);
    assert.deepEqual(res, [fasit.rom23.sql]);
    assert.match(r23.query, /WHERE snill = 'ja' AND alder < 10/);
    assert.match(r23.query, /ORDER BY pris DESC/);
    assert.match(r23.query, /LIMIT 1 OFFSET 1/);
  });
});

describe('Rom 24 – Julaften i Grinchens hule', () => {
  test('lås 1: Bacon med store og små bokstaver (som CyberChef: bare A–Z teller)', () => {
    const bits = [...r24.poem].filter((c) => /[A-Za-z]/.test(c)).map((c) => (c >= 'A' && c <= 'Z' ? '1' : '0')).join('');
    assert.equal(bits.length % 5, 0);
    const text = bits.match(/.{5}/g).map((b) => A[parseInt(b, 2)]).join('');
    assert.equal(text, hemmeligheter.rom24.baconKlartekst);
    assert.ok(text.endsWith(fasit.rom24.bacon));
  });
  test('lås 2: atomnumrene staver ordet', () => {
    const EL = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr'.split(' ');
    const word = r24.atomsHex.split(' ').map((h) => EL[parseInt(h, 16) - 1]).join('');
    assert.equal(word.toUpperCase(), fasit.rom24.grunnstoff);
  });
  test('lås 3: Rail Fence – bare én nøkkel gir meldingen', () => {
    const decode = (ct, k) => {
      const n = ct.length;
      const rowOf = [];
      let r = 0;
      let d = 1;
      for (let i = 0; i < n; i++) {
        rowOf.push(r);
        if (k > 1) {
          if (r === 0) d = 1;
          else if (r === k - 1) d = -1;
          r += d;
        }
      }
      const order = [...Array(n).keys()].sort((a, b) => rowOf[a] - rowOf[b] || a - b);
      const out = Array(n);
      order.forEach((pos, i) => (out[pos] = ct[i]));
      return out.join('');
    };
    const hits = [];
    for (let k = 2; k <= 10; k++) if (words(decode(r24.railCipher, k)).includes(fasit.rom24.skinner)) hits.push(k);
    assert.deepEqual(hits, [hemmeligheter.rom24.skinner]);
  });
  test('lås 4: prefikskoden i juletreet', () => {
    let out = '';
    let node = r24.tree;
    for (const b of r24.treeBits) {
      node = node[Number(b)];
      if (typeof node === 'string') {
        out += node === '_' ? ' ' : node;
        node = r24.tree;
      }
    }
    assert.equal(node, r24.tree, 'bitene går opp');
    assert.equal(out.split(' ').at(-1), fasit.rom24.juletre);
  });
});
