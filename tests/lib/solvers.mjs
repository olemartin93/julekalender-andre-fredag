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
