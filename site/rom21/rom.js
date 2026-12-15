import { startRoom } from '../js/engine.js';
import { hill, ice, mazeLetters, mazeWalls, room } from './data.js';

const toggleable = (el, sel) =>
  el.querySelectorAll(sel).forEach((b) =>
    b.addEventListener('click', () => b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'))),
  );

function mazeHtml() {
  const n = mazeWalls.length;
  const cells = mazeWalls
    .flatMap((row, r) =>
      [...row].map((w, c) => {
        const cls = [Number(w) & 1 ? 'wr' : '', Number(w) & 2 ? 'wb' : '', r === 0 ? 'wt' : '', c === 0 ? 'wl' : '']
          .filter(Boolean)
          .join(' ');
        const ch = mazeLetters[r][c];
        const label = r === 0 && c === 0 ? '🦌' : r === n - 1 && c === n - 1 ? '🏠' : ch === '.' ? '' : ch;
        return `<button type="button" class="${cls}" aria-pressed="false" aria-label="Rad ${r + 1}, kolonne ${c + 1}${ch === '.' ? '' : `, ${ch}`}">${label}</button>`;
      }),
    )
    .join('');
  return `<div class="maze" style="--n:${n}">${cells}</div>`;
}

function hillHtml() {
  const n = hill.length;
  return `<div class="hill" style="--n:${n}">${hill
    .flatMap((row, r) =>
      [...row].map((ch, c) => {
        if (ch === 'T') return '<span class="tree" aria-label="Tre">🌲</span>';
        if (r === 0 && c === 0) return '<span class="flag" aria-label="Start">🛷</span>';
        if (r === n - 1 && c === n - 1) return '<span class="flag" aria-label="Mål">🏁</span>';
        return '<input inputmode="numeric" maxlength="4" aria-label="Rute" autocomplete="off">';
      }),
    )
    .join('')}</div>`;
}

const DIRS = { up: [-1, 0, '⬆️', 'Opp'], left: [0, -1, '⬅️', 'Venstre'], down: [1, 0, '⬇️', 'Ned'], right: [0, 1, '➡️', 'Høyre'] };

function iceHtml() {
  return `
    <div class="ice-wrap">
      <div class="ice" style="--n:${ice.length}" data-ice></div>
      <div class="pad">
        ${Object.entries(DIRS)
          .map(([k, [, , icon, name]]) => `<button type="button" class="btn ghost" data-dir="${k}" aria-label="${name}">${icon}</button>`)
          .join('')}
        <button type="button" class="btn ghost" data-ice-reset>↺ Start på nytt</button>
      </div>
    </div>
    <p class="status-line" data-ice-status>Trekk: 0</p>`;
}

function activateIce(el) {
  const board = el.querySelector('[data-ice]');
  if (!board) return;
  const n = ice.length;
  const start = (() => {
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (ice[r][c] === 'S') return [r, c];
    return [0, 0];
  })();
  let pos = [...start];
  let moves = 0;
  const status = el.querySelector('[data-ice-status]');
  const draw = () => {
    board.innerHTML = ice
      .flatMap((row, r) =>
        [...row].map((ch, c) => {
          if (r === pos[0] && c === pos[1]) return '<span class="me">🦌</span>';
          if (ch === '#') return '<span class="rock">🪨</span>';
          if (ch === 'H') return '<span class="hay">🌾</span>';
          return '<span></span>';
        }),
      )
      .join('');
    const home = ice[pos[0]][pos[1]] === 'H';
    status.innerHTML = home
      ? `<span class="good">Rimfrost er fram etter ${moves} trekk! Klarer dere det med færre?</span>`
      : `Trekk: ${moves}`;
  };
  const move = (dir) => {
    const [dr, dc] = DIRS[dir];
    let [r, c] = pos;
    while (true) {
      const a = r + dr;
      const b = c + dc;
      if (a < 0 || b < 0 || a >= n || b >= n || ice[a][b] === '#') break;
      [r, c] = [a, b];
    }
    if (r !== pos[0] || c !== pos[1]) {
      pos = [r, c];
      moves++;
    }
    draw();
  };
  el.querySelectorAll('[data-dir]').forEach((b) => b.addEventListener('click', () => move(b.dataset.dir)));
  el.querySelector('[data-ice-reset]').addEventListener('click', () => {
    pos = [...start];
    moves = 0;
    draw();
  });
  draw();
}

const renderers = {
  labyrint: {
    label: 'Ordet langs veien',
    render(el) {
      el.innerHTML = `
        <p>Rimfrost står øverst til venstre og skal hjem til stallen nederst til høyre. Langs den eneste riktige
        veien ligger det bokstaver i snøen. Trykk på ruter for å markere veien.</p>
        ${mazeHtml()}
        <p><strong>Hvilket ord ligger langs veien, fra start til stall?</strong></p>`;
      toggleable(el, '.maze button');
    },
  },
  akebakke: {
    label: 'Antall veier',
    placeholder: 'Et tall',
    render(el) {
      el.innerHTML = `
        <p>Fra toppen av akebakken kan Rimfrost bare ake <strong>mot høyre eller nedover</strong> – aldri opp eller til
        venstre – og trærne må hun styre unna. Rutene kan brukes som kladd.</p>
        ${hillHtml()}
        <p><strong>Hvor mange forskjellige veier finnes fra 🛷 til 🏁?</strong></p>`;
    },
  },
  isflak: {
    label: 'Færrest mulige trekk',
    placeholder: 'Et tall',
    render(el) {
      el.innerHTML = `
        <p>Siste hinder: et isflak. Når Rimfrost begynner å gli, glir hun helt til hun treffer en stein eller kanten.
        Hun må <strong>stoppe</strong> på høyet 🌾 for å komme hjem.</p>
        ${iceHtml()}
        <p><strong>Hva er det minste antallet trekk som trengs?</strong></p>`;
      activateIce(el);
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>Rimfrost er hjemme! ❄️</h2>
      <p>Hun har spist opp hele høyballen og sover tungt i stallen. I morgen skal hun trekke sleden – takket være dere
      kommer hun til å være uthvilt.</p>`;
  },
});
