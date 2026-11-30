import { startRoom } from '../js/engine.js';
import {
  children,
  giftClues,
  gifts,
  map,
  morseSignal,
  morseTiming,
  room,
  sledCapacity,
  sledItems,
} from './data.js';

// ---------- Lås 1: Rudolfs blinkende nese ----------

function morseSchedule() {
  const t = morseTiming;
  const steps = [];
  morseSignal.forEach((letter) => {
    [...letter].forEach((sym, i) => {
      steps.push([true, sym === '.' ? t.dot : t.dash]);
      steps.push([false, i === letter.length - 1 ? t.letterGap : t.symbolGap]);
    });
  });
  steps[steps.length - 1] = [false, t.wordGap];
  return steps;
}

function startMorse(el) {
  const nose = el.querySelector('.nose');
  const steps = morseSchedule();
  let i = 0;
  let speed = 1;
  let paused = false;
  el.querySelector('[data-speed]').addEventListener('click', (e) => {
    speed = speed === 1 ? 2.5 : 1;
    e.currentTarget.textContent = speed === 1 ? '🐢 Sakte modus' : '🐇 Normal fart';
  });
  el.querySelector('[data-pause]').addEventListener('click', (e) => {
    paused = !paused;
    e.currentTarget.textContent = paused ? '▶️ Start' : '⏸ Pause';
    if (!paused) step();
  });
  el.querySelector('[data-restart]').addEventListener('click', () => {
    i = 0;
  });
  function step() {
    if (!nose.isConnected || paused) return;
    const [on, units] = steps[i];
    nose.classList.toggle('on', on);
    i = (i + 1) % steps.length;
    setTimeout(step, units * morseTiming.unit * speed);
  }
  // Start med en lang pause, så det er tydelig hvor ordet begynner.
  setTimeout(step, morseTiming.wordGap * morseTiming.unit);
}

// ---------- Lås 2: kartet ----------

function mapSvg() {
  const { nodes, edges, start, stops, end } = map;
  const lines = edges
    .map(([a, b, w]) => {
      const [x1, y1] = nodes[a];
      const [x2, y2] = nodes[b];
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      return `<line class="edge" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" />
        <text class="w" x="${mx}" y="${my}">${w}</text>`;
    })
    .join('');
  const cities = Object.entries(nodes)
    .map(([name, [x, y]]) => {
      const cls = name === start ? 'start' : name === end ? 'end' : stops.includes(name) ? 'stop' : '';
      const left = x < 200; // byer på vestkysten får navnet til venstre
      return `<g class="city ${cls}"><circle cx="${x}" cy="${y}" r="9" />
        <text x="${left ? x - 14 : x + 14}" y="${y - 12}" text-anchor="${left ? 'end' : 'start'}">${name}</text></g>`;
    })
    .join('');
  return `<svg viewBox="-70 0 680 730" role="img" aria-label="Kart over sledeflyvninger">${lines}${cities}</svg>`;
}

// ---------- Lås 3: kladderutenett ----------

function scratchGrid(rowLabel, rows, cols) {
  return `<table>
    <thead><tr><th>${rowLabel}</th>${cols.map((c) => `<th>${c}</th>`).join('')}</tr></thead>
    <tbody>${rows
      .map((r) => `<tr><th>${r}</th>${cols.map(() => '<td><button type="button"></button></td>').join('')}</tr>`)
      .join('')}</tbody></table>`;
}

const CYCLE = ['', '✗', '✓'];

// ---------- Renderere ----------

const renderers = {
  morse: {
    label: 'Ordet Rudolf blinker',
    render(el, { solved }) {
      el.innerHTML = `
        <div class="rudolf">
          <svg viewBox="0 0 200 200" aria-label="Rudolf">
            <path d="M58 40 C40 10 20 20 30 0 M58 40 C30 30 22 50 10 38 M142 40 C160 10 180 20 170 0 M142 40 C170 30 178 50 190 38" stroke="#9b6a3c" stroke-width="7" fill="none" stroke-linecap="round"/>
            <ellipse cx="100" cy="105" rx="58" ry="64" fill="#8a5a33"/>
            <ellipse cx="45" cy="70" rx="18" ry="10" fill="#8a5a33" transform="rotate(-30 45 70)"/>
            <ellipse cx="155" cy="70" rx="18" ry="10" fill="#8a5a33" transform="rotate(30 155 70)"/>
            <ellipse cx="100" cy="140" rx="38" ry="30" fill="#c08a5a"/>
            <circle cx="78" cy="92" r="7" fill="#111"/><circle cx="122" cy="92" r="7" fill="#111"/>
            <circle cx="80" cy="90" r="2" fill="#fff"/><circle cx="124" cy="90" r="2" fill="#fff"/>
            <circle class="nose" cx="100" cy="128" r="18"/>
          </svg>
          <div>
            <p>Radioen er død, men Rudolf har en reserveplan: han blinker beskjeden med nesen sin.
            Kort og langt lys – dere skjønner sikkert hvilket system han bruker.</p>
            <div class="controls">
              <button type="button" class="btn ghost" data-speed>🐢 Sakte modus</button>
              <button type="button" class="btn ghost" data-pause>⏸ Pause</button>
              <button type="button" class="btn ghost" data-restart>⏮ Start ordet på nytt</button>
            </div>
          </div>
        </div>`;
      if (!solved) startMorse(el);
      else el.querySelector('.controls').remove();
    },
  },
  rute: {
    label: 'Korteste totale distanse (i sledemil)',
    placeholder: 'Et tall',
    render(el) {
      el.innerHTML = `
        <p>Sleden må starte på <strong>Nordpolen</strong>, levere gaver i <strong>${map.stops.join(
          '</strong>, <strong>',
        )}</strong> (i valgfri rekkefølge), og til slutt lande i <strong>Oslo</strong> for å fylle på.</p>
        <p>Sleden kan bare fly langs strekningene på kartet (begge veier), men kan gjerne passere en by flere ganger.
        Tallene er avstand i sledemil.</p>
        <div class="map-wrap">${mapSvg()}</div>
        <div class="legend"><span><i style="background:#e8414f"></i>Start / slutt</span><span><i style="background:#5ee6c0"></i>Må besøkes</span><span><i style="background:#9fb0cc"></i>Annen by</span></div>
        <p><strong>Hva er den korteste mulige totale distansen for hele turen?</strong></p>`;
    },
  },
  gaver: {
    label: 'Forbokstavene til gavene, fra yngste til eldste barn',
    placeholder: 'F.eks. ABCDEF',
    render(el) {
      el.innerHTML = `
        <p>Seks barn i samme gate skal få hver sin gave: ${gifts.join(', ')}. Nissens notater er rotete, men alt
        som trengs står her:</p>
        <ol class="clues">${giftClues.map((c) => `<li>${c}</li>`).join('')}</ol>
        <p><strong>Svaret er forbokstavene til gavene i rekkefølge fra yngste til eldste barn.</strong></p>
        <details class="grid-help">
          <summary>📝 Kladderutenett (klikk i rutene for ✗ / ✓)</summary>
          <div class="table-scroll">${scratchGrid('Barn', children, ['3 år', '4 år', '5 år', '6 år', '7 år', '8 år'])}</div>
          <div class="table-scroll" style="margin-top:12px">${scratchGrid('Barn', children, gifts)}</div>
        </details>`;
      el.querySelectorAll('.grid-help td button').forEach((b) =>
        b.addEventListener('click', () => {
          b.textContent = CYCLE[(CYCLE.indexOf(b.textContent) + 1) % CYCLE.length];
        }),
      );
    },
  },
  slede: {
    label: 'Høyest mulig total glede',
    placeholder: 'Et tall',
    render(el) {
      el.innerHTML = `
        <p>Siste problem: sleden tåler maks <strong>${sledCapacity} kg</strong> før den må hente mer, og
        Rudolf vil at første tur skal gi <em>mest mulig glede</em>. Hver gave kan bare tas med én gang.</p>
        <div class="table-scroll">
          <table class="items">
            <thead><tr><th></th><th>Gave</th><th class="num">Vekt (kg)</th><th class="num">Glede</th></tr></thead>
            <tbody>
              ${sledItems
                .map(
                  (it, i) => `<tr><td><input type="checkbox" data-i="${i}" aria-label="${it.navn}"></td>
                  <td>${it.navn}</td><td class="num">${it.vekt}</td><td class="num">${it.glede}</td></tr>`,
                )
                .join('')}
            </tbody>
          </table>
        </div>
        <p class="sum">Valgt: <span data-w>0</span> / ${sledCapacity} kg · glede <span data-v>0</span></p>
        <p><strong>Hva er den høyeste totale gleden sleden kan frakte på én tur?</strong></p>
        <p class="muted">Psst: gavelisten ligger også i konsollen som <code>slede.gaver</code>.</p>`;
      const update = () => {
        let w = 0;
        let v = 0;
        el.querySelectorAll('input[data-i]').forEach((c) => {
          c.closest('tr').classList.toggle('picked', c.checked);
          if (c.checked) {
            w += sledItems[c.dataset.i].vekt;
            v += sledItems[c.dataset.i].glede;
          }
        });
        const wEl = el.querySelector('[data-w]');
        wEl.textContent = w;
        wEl.classList.toggle('over', w > sledCapacity);
        el.querySelector('[data-v]').textContent = v;
      };
      el.querySelectorAll('input[data-i]').forEach((c) => c.addEventListener('change', update));
    },
    activate() {
      window.slede = {
        kapasitet: sledCapacity,
        gaver: sledItems.map((g) => ({ ...g })),
      };
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>Sleden er klar! 🛷</h2>
      <p>Ruten er planlagt, gavene er fordelt og sleden er pakket til randen.
      Rudolf blinker fornøyd: <strong>·−−· ·−· ·· −− ·−</strong>.</p>`;
  },
});
