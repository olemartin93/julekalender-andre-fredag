// Små, generelle løsere som brukes av testene for å bevise at gåtene
// har nøyaktig én løsning (og at fasiten faktisk er den løsningen).

/** Alle permutasjoner av en liste. */
export function permutations(list) {
  if (list.length <= 1) return [list.slice()];
  const out = [];
  list.forEach((item, i) => {
    const rest = [...list.slice(0, i), ...list.slice(i + 1)];
    for (const p of permutations(rest)) out.push([item, ...p]);
  });
  return out;
}

/**
 * Løser en "Einstein/zebra"-gåte.
 * attributes: { navn: [...verdier], lue: [...], ... }  (alle like lange)
 * clues: [{ uses: ['navn', 'lue'], test: (pos) => boolean }]
 *   der pos(attr, verdi) gir posisjonen (0-indeksert) til verdien.
 * Returnerer alle løsninger som { attr: [verdi i posisjon 0, 1, ...] }.
 */
export function solveZebra(attributes, clues) {
  const names = Object.keys(attributes);
  const perms = names.map((n) => permutations(attributes[n]));
  const solutions = [];
  const current = {};

  const makePos = () => (attr, value) => {
    const idx = current[attr].indexOf(value);
    if (idx < 0) throw new Error(`Ukjent verdi ${attr}=${value}`);
    return idx;
  };

  function rec(depth) {
    if (depth === names.length) {
      solutions.push(Object.fromEntries(names.map((n) => [n, current[n].slice()])));
      return;
    }
    const name = names[depth];
    const assigned = new Set(names.slice(0, depth + 1));
    // Kun hint som blir fullt definert akkurat på dette nivået sjekkes her.
    const relevant = clues.filter(
      (c) => c.uses.includes(name) && c.uses.every((u) => assigned.has(u)),
    );
    for (const p of perms[depth]) {
      current[name] = p;
      const pos = makePos();
      if (relevant.every((c) => c.test(pos))) rec(depth + 1);
    }
    delete current[name];
  }
  rec(0);
  return solutions;
}

/** Floyd–Warshall: korteste avstand mellom alle par. */
export function allPairs(nodes, edges) {
  const d = {};
  for (const a of nodes) {
    d[a] = {};
    for (const b of nodes) d[a][b] = a === b ? 0 : Infinity;
  }
  for (const [a, b, w] of edges) {
    d[a][b] = Math.min(d[a][b], w);
    d[b][a] = Math.min(d[b][a], w);
  }
  for (const k of nodes)
    for (const i of nodes)
      for (const j of nodes)
        if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
  return d;
}

/** Korteste tur start -> (alle stopp i valgfri rekkefølge) -> slutt. */
export function shortestTour(nodes, edges, start, stops, end) {
  const d = allPairs(nodes, edges);
  let best = Infinity;
  let bestOrders = [];
  for (const order of permutations(stops)) {
    const path = [start, ...order, end];
    let sum = 0;
    for (let i = 0; i < path.length - 1; i++) sum += d[path[i]][path[i + 1]];
    if (sum < best) {
      best = sum;
      bestOrders = [order];
    } else if (sum === best) bestOrders.push(order);
  }
  return { best, bestOrders, dist: d };
}

/** Grådig tur: gå alltid til nærmeste gjenværende stopp. */
export function greedyTour(nodes, edges, start, stops, end) {
  const d = allPairs(nodes, edges);
  let here = start;
  let left = [...stops];
  let sum = 0;
  while (left.length) {
    left.sort((a, b) => d[here][a] - d[here][b]);
    const next = left.shift();
    sum += d[here][next];
    here = next;
  }
  return sum + d[here][end];
}

/** 0/1-ryggsekk ved fullt søk. Returnerer maks verdi og alle optimale utvalg. */
export function knapsack(items, capacity) {
  let best = -1;
  let bestSets = [];
  const n = items.length;
  for (let mask = 0; mask < 1 << n; mask++) {
    let w = 0;
    let v = 0;
    for (let i = 0; i < n; i++)
      if (mask & (1 << i)) {
        w += items[i].vekt;
        v += items[i].glede;
      }
    if (w > capacity) continue;
    if (v > best) {
      best = v;
      bestSets = [mask];
    } else if (v === best) bestSets.push(mask);
  }
  return {
    best,
    bestSets: bestSets.map((m) => items.filter((_, i) => m & (1 << i)).map((it) => it.navn)),
  };
}

/** Grådig ryggsekk: høyest glede per kilo først. */
export function greedyKnapsack(items, capacity) {
  const sorted = [...items].sort((a, b) => b.glede / b.vekt - a.glede / a.vekt);
  let w = 0;
  let v = 0;
  for (const it of sorted)
    if (w + it.vekt <= capacity) {
      w += it.vekt;
      v += it.glede;
    }
  return v;
}

/** Sannsiger/løgner-gåte: finn alle tildelinger som er konsistente. */
export function solveKnightsKnaves(people, statements) {
  const out = [];
  for (let mask = 0; mask < 1 << people.length; mask++) {
    const truthful = Object.fromEntries(people.map((p, i) => [p, !(mask & (1 << i))]));
    const ok = people.every((p) => statements[p](truthful) === truthful[p]);
    if (ok) out.push(people.filter((p) => !truthful[p]));
  }
  return out;
}

// ---------------------------------------------------------------------------
// Løsere for rom 4–9
// ---------------------------------------------------------------------------

/** Kodelås-tilbakemelding: [riktig plass, riktig siffer men feil plass]. */
export function codeFeedback(code, guess) {
  let exact = 0;
  let near = 0;
  for (let i = 0; i < guess.length; i++) {
    if (guess[i] === code[i]) exact++;
    else if (code.includes(guess[i])) near++;
  }
  return [exact, near];
}

/** Alle koder med `length` ulike sifre som stemmer med alle hintene. */
export function solveCodeLock(clues, length = 3) {
  const out = [];
  for (let n = 0; n < 10 ** length; n++) {
    const code = String(n).padStart(length, '0');
    if (new Set(code).size !== length) continue;
    if (clues.every((c) => codeFeedback(code, c.guess).join() === [c.exact, c.near].join())) out.push(code);
  }
  return out;
}

/**
 * Sudoku-løser for N×N med bokser på boxRows×boxCols. grid: array av strenger,
 * '.' = tom. Returnerer opptil `limit` løsninger (som arrays av strenger).
 */
export function solveSudoku(grid, symbols, boxRows, boxCols, limit = 2) {
  const n = grid.length;
  const cells = grid.map((r) => [...r]);
  const out = [];
  const ok = (r, c, s) => {
    for (let i = 0; i < n; i++) if (cells[r][i] === s || cells[i][c] === s) return false;
    const br = r - (r % boxRows);
    const bc = c - (c % boxCols);
    for (let i = 0; i < boxRows; i++) for (let j = 0; j < boxCols; j++) if (cells[br + i][bc + j] === s) return false;
    return true;
  };
  function rec(pos) {
    if (out.length >= limit) return;
    if (pos === n * n) return void out.push(cells.map((r) => r.join('')));
    const r = Math.floor(pos / n);
    const c = pos % n;
    if (cells[r][c] !== '.') return rec(pos + 1);
    for (const s of symbols)
      if (ok(r, c, s)) {
        cells[r][c] = s;
        rec(pos + 1);
        cells[r][c] = '.';
      }
  }
  // Sjekk at de gitte tallene ikke allerede bryter reglene.
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++) {
      const s = cells[r][c];
      if (s === '.') continue;
      cells[r][c] = '.';
      if (!ok(r, c, s)) return [];
      cells[r][c] = s;
    }
  rec(0);
  return out;
}

/** Hvordan en rad/kolonne (array av 0/1) beskrives i et nonogram. */
export function nonogramClue(line) {
  const out = [];
  let run = 0;
  for (const v of line) {
    if (v) run++;
    else if (run) {
      out.push(run);
      run = 0;
    }
  }
  if (run) out.push(run);
  return out;
}

/** Alle måter å plassere blokkene `clue` i en linje med lengde `len`. */
function linePlacements(clue, len) {
  const out = [];
  const line = new Array(len).fill(0);
  function rec(k, start) {
    if (k === clue.length) return void out.push(line.slice());
    const rest = clue.slice(k + 1).reduce((a, b) => a + b + 1, 0);
    for (let s = start; s + clue[k] + rest <= len; s++) {
      for (let i = 0; i < clue[k]; i++) line[s + i] = 1;
      rec(k + 1, s + clue[k] + 1);
      for (let i = 0; i < clue[k]; i++) line[s + i] = 0;
    }
  }
  rec(0, 0);
  return out;
}

/** Nonogram-løser (rad for rad med kolonnesjekk). Returnerer opptil `limit` løsninger. */
export function solveNonogram(rowClues, colClues, limit = 2) {
  const h = rowClues.length;
  const w = colClues.length;
  const rowOpts = rowClues.map((c) => linePlacements(c, w));
  const out = [];
  const grid = [];
  const sum = (a) => a.reduce((x, y) => x + y + 1, 0) - (a.length ? 1 : 0);
  const colOk = (final) => {
    const left = h - grid.length;
    for (let c = 0; c < w; c++) {
      const col = grid.map((r) => r[c]);
      const clue = colClues[c];
      const runs = nonogramClue(col);
      if (final) {
        if (runs.join() !== clue.join()) return false;
        continue;
      }
      // Delvis sjekk: ferdige blokker må stemme, og resten må få plass.
      const open = col.at(-1) === 1;
      if (runs.length > clue.length) return false;
      for (let i = 0; i < runs.length; i++) {
        const isOpen = open && i === runs.length - 1;
        if (isOpen ? runs[i] > clue[i] : runs[i] !== clue[i]) return false;
      }
      const rest = clue.slice(runs.length);
      const need = open
        ? clue[runs.length - 1] - runs.at(-1) + (rest.length ? 1 + sum(rest) : 0)
        : rest.length
          ? sum(rest) + (col.length && col.at(-1) === 1 ? 1 : 0)
          : 0;
      if (need > left) return false;
    }
    return true;
  };
  function rec(r) {
    if (out.length >= limit) return;
    if (r === h) {
      if (colOk(true)) out.push(grid.map((row) => row.slice()));
      return;
    }
    for (const opt of rowOpts[r]) {
      grid.push(opt);
      if (colOk(false)) rec(r + 1);
      grid.pop();
    }
  }
  rec(0);
  return out;
}

/**
 * Bro-og-lykt: alle starter på én side, maks `capacity` på broen samtidig,
 * lykten må bæres over hver gang. Returnerer korteste totaltid (Dijkstra).
 */
export function bridgeAndTorch(times, capacity = 2) {
  const n = times.length;
  const full = (1 << n) - 1;
  // tilstand: maske over hvem som er på startsiden + lyktens side (0 = start)
  const dist = new Map();
  const key = (mask, side) => mask * 2 + side;
  const queue = [[0, full, 0]];
  dist.set(key(full, 0), 0);
  const subsets = (mask, max) => {
    const out = [];
    for (let s = mask; s; s = (s - 1) & mask) {
      let c = 0;
      for (let i = 0; i < n; i++) if (s & (1 << i)) c++;
      if (c <= max) out.push(s);
    }
    return out;
  };
  while (queue.length) {
    queue.sort((a, b) => a[0] - b[0]);
    const [d, mask, side] = queue.shift();
    if (d > dist.get(key(mask, side))) continue;
    if (mask === 0) return d;
    const here = side === 0 ? mask : full & ~mask;
    for (const s of subsets(here, capacity)) {
      let t = 0;
      for (let i = 0; i < n; i++) if (s & (1 << i)) t = Math.max(t, times[i]);
      const nm = side === 0 ? mask & ~s : mask | s;
      const k = key(nm, 1 - side);
      if (!dist.has(k) || d + t < dist.get(k)) {
        dist.set(k, d + t);
        queue.push([d + t, nm, 1 - side]);
      }
    }
  }
  return Infinity;
}

/** Den «naturlige» strategien: den raskeste følger alle over én og én. */
export function bridgeEscortFastest(times) {
  const [fast, ...rest] = [...times].sort((a, b) => a - b);
  return rest.reduce((sum, t) => sum + t, 0) + fast * (rest.length - 1);
}

/** Kanne-gåte: BFS over fyllingsnivåer. Hver helling er ett trekk. */
export function pourPuzzle(capacities, start, isGoal) {
  const seen = new Map([[start.join(), null]]);
  let frontier = [start];
  for (let steps = 0; frontier.length; steps++) {
    const goals = frontier.filter(isGoal);
    if (goals.length) return { steps, goals };
    const next = [];
    for (const s of frontier)
      for (let a = 0; a < s.length; a++)
        for (let b = 0; b < s.length; b++) {
          if (a === b || !s[a] || s[b] === capacities[b]) continue;
          const amount = Math.min(s[a], capacities[b] - s[b]);
          const t = s.slice();
          t[a] -= amount;
          t[b] += amount;
          if (!seen.has(t.join())) {
            seen.set(t.join(), s);
            next.push(t);
          }
        }
    frontier = next;
  }
  return { steps: Infinity, goals: [] };
}

/** Subtraksjonsspill: tapsposisjoner (for den som skal trekke) når siste stokk vinner. */
export function losingPositions(max, moves) {
  const win = [false];
  for (let n = 1; n <= max; n++) win[n] = moves.some((m) => m <= n && !win[n - m]);
  return win.map((w, n) => (w ? null : n)).filter((n) => n !== null);
}

/** Alle løsninger på en bokstavregning (f.eks. ['JUL', 'JUL'] = 'GAVE'). */
export function solveCryptarithm(addends, sum) {
  const letters = [...new Set([...addends.join(''), ...sum])];
  if (letters.length > 10) throw new Error('for mange bokstaver');
  const leading = new Set([...addends, sum].map((w) => w[0]));
  const out = [];
  const val = {};
  const used = new Array(10).fill(false);
  const num = (w) => [...w].reduce((a, c) => a * 10 + val[c], 0);
  function rec(i) {
    if (i === letters.length) {
      if (addends.reduce((a, w) => a + num(w), 0) === num(sum)) out.push({ ...val });
      return;
    }
    for (let d = 0; d < 10; d++) {
      if (used[d] || (d === 0 && leading.has(letters[i]))) continue;
      used[d] = true;
      val[letters[i]] = d;
      rec(i + 1);
      used[d] = false;
    }
    delete val[letters[i]];
  }
  rec(0);
  return out.map((v) => ({ value: v, num: (w) => [...w].reduce((a, c) => a * 10 + v[c], 0) }));
}

/** Grad til hver node og om grafen henger sammen (for Euler-stier). */
export function graphDegrees(nodes, edges) {
  const deg = Object.fromEntries(nodes.map((n) => [n, 0]));
  const adj = Object.fromEntries(nodes.map((n) => [n, []]));
  for (const [a, b] of edges) {
    deg[a]++;
    deg[b]++;
    adj[a].push(b);
    adj[b].push(a);
  }
  const seen = new Set([nodes[0]]);
  const stack = [nodes[0]];
  while (stack.length) for (const m of adj[stack.pop()]) if (!seen.has(m)) seen.add(m) && stack.push(m);
  return { deg, connected: seen.size === nodes.length, odd: nodes.filter((n) => deg[n] % 2) };
}

/** Lys av/på: trykk snur ruten og naboene. Returnerer alle løsningene som sett av ruter. */
export function solveLightsOut(board) {
  const h = board.length;
  const w = board[0].length;
  const out = [];
  // fullt søk over første rad, resten er tvunget (klassisk «light chasing»)
  for (let first = 0; first < 1 << w; first++) {
    const b = board.map((r) => [...r].map((c) => (c === '1' ? 1 : 0)));
    const press = [];
    const tap = (r, c) => {
      press.push([r, c]);
      for (const [dr, dc] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const rr = r + dr;
        const cc = c + dc;
        if (rr >= 0 && rr < h && cc >= 0 && cc < w) b[rr][cc] ^= 1;
      }
    };
    for (let c = 0; c < w; c++) if (first & (1 << c)) tap(0, c);
    for (let r = 1; r < h; r++) for (let c = 0; c < w; c++) if (b[r - 1][c]) tap(r, c);
    if (b.every((r) => r.every((x) => !x))) out.push(press);
  }
  return out;
}

const DIRS = [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]];

/** Alle forekomster av et ord i et ordsøk (8 retninger). Returnerer lister med celler. */
export function findWord(grid, word) {
  const letters = grid.map((r) => [...r]);
  const w = [...word];
  const out = [];
  for (let r = 0; r < letters.length; r++)
    for (let c = 0; c < letters[r].length; c++)
      for (const [dr, dc] of DIRS) {
        const cells = w.map((_, i) => [r + dr * i, c + dc * i]);
        if (cells.every(([rr, cc], i) => letters[rr]?.[cc] === w[i])) out.push(cells);
      }
  return out;
}
