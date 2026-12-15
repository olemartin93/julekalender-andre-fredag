import { startRoom } from '../js/engine.js';
import { OPERATORS, SEGMENTS, equationOne, equationTwo, horizontal, room, vertical } from './data.js';

const W = 46; // bredde per tegn
const SEG_LINES = {
  a: [8, 6, 32, 6],
  b: [36, 10, 36, 32],
  c: [36, 40, 36, 62],
  d: [8, 66, 32, 66],
  e: [4, 40, 4, 62],
  f: [4, 10, 4, 32],
  g: [8, 36, 32, 36],
  h: [8, 36, 32, 36],
  v: [20, 24, 20, 48],
};

const stick = ([x1, y1, x2, y2], dx, attrs = '') =>
  `<g class="stick" ${attrs}><line class="hit" x1="${x1 + dx}" y1="${y1}" x2="${x2 + dx}" y2="${y2}"/><line x1="${x1 + dx}" y1="${y1}" x2="${x2 + dx}" y2="${y2}"/><circle cx="${x1 + dx}" cy="${y1}" r="3.2"/></g>`;

/** Interaktive fyrstikker: klikk for å plukke opp, klikk på et tomt spor for å legge ned. */
function matchPuzzle(eq) {
  let svg = '';
  [...eq].forEach((ch, i) => {
    const dx = i * W + 4;
    if (ch === '=') {
      svg += stick([8, 29, 32, 29], dx) + stick([8, 43, 32, 43], dx);
      return;
    }
    const isOp = ch in OPERATORS;
    const have = isOp ? OPERATORS[ch] : SEGMENTS[ch];
    for (const s of isOp ? 'hv' : 'abcdefg') {
      svg += stick(SEG_LINES[s], dx, `data-slot="${i}${s}" data-on="${have.includes(s)}" role="button" tabindex="0" aria-label="Spor ${s} i tegn ${i + 1}"`);
    }
  });
  return `
    <div class="match-board">
      <svg viewBox="0 0 ${eq.length * W + 8} 74" role="group" aria-label="Fyrstikklikning">${svg}</svg>
    </div>
    <div class="btn-row"><span class="status-line" data-hand>I hånda: 0</span>
      <button type="button" class="btn ghost" data-reset>Legg alt tilbake</button></div>`;
}

function activateMatches(el) {
  const board = el.querySelector('.match-board');
  if (!board) return;
  const hand = el.querySelector('[data-hand]');
  let held = 0;
  const slots = [...board.querySelectorAll('[data-slot]')];
  const initial = slots.map((s) => s.dataset.on);
  const update = () => (hand.textContent = `I hånda: ${held} fyrstikk${held === 1 ? '' : 'er'}`);
  const toggle = (s) => {
    if (s.dataset.on === 'true') {
      s.dataset.on = 'false';
      held++;
    } else if (held > 0) {
      s.dataset.on = 'true';
      held--;
    }
    update();
  };
  slots.forEach((s) => {
    s.addEventListener('click', () => toggle(s));
    s.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle(s);
      }
    });
  });
  el.querySelector('[data-reset]').addEventListener('click', () => {
    slots.forEach((s, i) => (s.dataset.on = initial[i]));
    held = 0;
    update();
  });
}

function squareGrid() {
  const S = 52;
  let svg = '';
  horizontal.forEach((row, r) =>
    [...row].forEach((on, c) => {
      if (on === '1') svg += stick([c * S + 10, r * S + 8, c * S + S - 2, r * S + 8], 4);
    }),
  );
  vertical.forEach((row, r) =>
    [...row].forEach((on, c) => {
      if (on === '1') svg += stick([c * S + 8, r * S + 12, c * S + 8, r * S + S + 4], 4);
    }),
  );
  return `<div class="match-board square"><svg viewBox="0 0 ${4 * S + 20} ${4 * S + 20}" aria-label="Rutenett av fyrstikker">${svg}</svg></div>`;
}

const renderers = {
  en: {
    label: 'Den riktige likningen',
    placeholder: 'F.eks. 1+2=3',
    render(el) {
      el.innerHTML = `
        <p>Regnestykket på tavla stemmer ikke. <strong>Flytt nøyaktig én fyrstikk</strong> slik at det blir riktig.
        Klikk på en fyrstikk for å plukke den opp, og på et tomt spor for å legge den ned.</p>
        ${matchPuzzle(equationOne)}
        <p><strong>Skriv den riktige likningen.</strong></p>`;
      activateMatches(el);
    },
  },
  to: {
    label: 'Den riktige likningen',
    placeholder: 'F.eks. 1+2=3',
    render(el) {
      el.innerHTML = `
        <p>Neste tavle er verre. Her må dere <strong>flytte nøyaktig to fyrstikker</strong>. Bare én løsning gir et riktig
        regnestykke.</p>
        ${matchPuzzle(equationTwo)}
        <p><strong>Skriv den riktige likningen.</strong></p>`;
      activateMatches(el);
    },
  },
  kvadrater: {
    label: 'Antall kvadrater',
    placeholder: 'Et tall',
    render(el) {
      el.innerHTML = `
        <p>Lagerdøra har en kodelås, og koden er antall kvadrater i fyrstikkmønsteret på døra. Noen fyrstikker har
        falt ned – et kvadrat teller bare hvis alle sidene er hele.</p>
        ${squareGrid()}
        <p><strong>Hvor mange kvadrater (av alle størrelser) er det?</strong></p>`;
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>Fabrikken går igjen! 🔥</h2>
      <p>Regnestykkene stemmer, kvadratene er talt, og de første eskene med juleklare fyrstikker ruller ut av fabrikken.
      Grinchen må finne noe annet å rote med.</p>`;
  },
});
