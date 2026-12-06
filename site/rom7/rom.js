import { escapeHtml, startRoom } from '../js/engine.js';
import { bridge, cryptarithm, jugs, nimGame, room } from './data.js';

// ---------- Lås 1: simulator for snøbroen ----------

function bridgeSim(el) {
  const { hikers, capacity } = bridge;
  const root = el.querySelector('.bridge-sim');
  let side;
  let lantern;
  let selected;
  let time;
  let log;

  const reset = () => {
    side = hikers.map(() => 0);
    lantern = 0;
    selected = new Set();
    time = 0;
    log = [];
    draw();
  };

  const chip = (h, i) =>
    `<button type="button" class="hiker ${selected.has(i) ? 'sel' : ''}" data-h="${i}" ${side[i] !== lantern ? 'disabled' : ''}>
      ${h.ikon} ${escapeHtml(h.navn)} <small>${h.min} min</small></button>`;

  function draw() {
    const bank = (s) =>
      hikers
        .map((h, i) => (side[i] === s ? chip(h, i) : ''))
        .join('') + (lantern === s ? '<span class="lantern" title="Lykta">🔦</span>' : '');
    const cost = Math.max(0, ...[...selected].map((i) => hikers[i].min));
    const done = side.every((s) => s === 1);
    root.innerHTML = `
      <div class="banks">
        <div class="bank"><h4>Denne siden</h4>${bank(0)}</div>
        <div class="span" aria-hidden="true">〰️〰️</div>
        <div class="bank"><h4>Andre siden</h4>${bank(1)}</div>
      </div>
      <div class="btn-row">
        <button type="button" class="btn" data-go ${selected.size ? '' : 'disabled'}>Gå over med lykta${selected.size ? ` (${cost} min)` : ''}</button>
        <button type="button" class="btn ghost" data-reset>↺ Start på nytt</button>
      </div>
      <p class="status-line">Brukt tid: <b>${time} min</b>${done ? ' <span class="good">– alle er over!</span>' : ''}</p>
      ${log.length ? `<ol class="log">${log.map((l) => `<li>${l}</li>`).join('')}</ol>` : ''}`;
    root.querySelectorAll('[data-h]').forEach((b) =>
      b.addEventListener('click', () => {
        const i = Number(b.dataset.h);
        if (selected.has(i)) selected.delete(i);
        else if (selected.size < capacity) selected.add(i);
        draw();
      }),
    );
    root.querySelector('[data-go]').addEventListener('click', () => {
      if (!selected.size) return;
      const names = [...selected].map((i) => hikers[i].navn);
      time += cost;
      for (const i of selected) side[i] = 1 - lantern;
      log.push(`${names.join(' og ')} ${lantern === 0 ? 'går over' : 'går tilbake'} (${cost} min)`);
      lantern = 1 - lantern;
      selected = new Set();
      draw();
    });
    root.querySelector('[data-reset]').addEventListener('click', reset);
  }
  reset();
}

// ---------- Lås 2: simulator for gløggkannene ----------

function jugSim(el) {
  const root = el.querySelector('.jug-sim');
  let levels;
  let from;
  let pours;

  const reset = () => {
    levels = [...jugs.start];
    from = null;
    pours = 0;
    draw();
  };

  function draw(msg = '') {
    const goal = levels.every((v, i) => v === jugs.target[i]);
    root.innerHTML = `
      <div class="jugs">
        ${jugs.names
          .map(
            (n, i) => `
          <button type="button" class="jug ${from === i ? 'sel' : ''}" data-j="${i}" aria-label="${n}: ${levels[i]} av ${jugs.capacities[i]} liter">
            <span class="vessel" style="height:${jugs.capacities[i] * 15}px"><span class="fill" style="--f:${(levels[i] / jugs.capacities[i]) * 100}%"></span></span>
            <b>${levels[i]} / ${jugs.capacities[i]} L</b><small>${n}</small>
          </button>`,
          )
          .join('')}
      </div>
      <p class="status-line">Helletrekk: <b>${pours}</b>
        ${goal ? '<span class="good">– gløggen er delt likt!</span>' : ''}
        ${msg ? `<span class="bad">${msg}</span>` : ''}</p>
      <p class="muted">${from === null ? 'Klikk på karet dere vil helle <em>fra</em>.' : `Hell fra ${jugs.names[from]} til …?`}</p>
      <div class="btn-row"><button type="button" class="btn ghost" data-reset>↺ Start på nytt</button></div>`;
    root.querySelectorAll('[data-j]').forEach((b) =>
      b.addEventListener('click', () => {
        const i = Number(b.dataset.j);
        if (from === null) {
          if (!levels[i]) return draw('Det karet er tomt.');
          from = i;
          return draw();
        }
        if (from === i) {
          from = null;
          return draw();
        }
        const amount = Math.min(levels[from], jugs.capacities[i] - levels[i]);
        if (!amount) {
          from = null;
          return draw('Det karet er allerede fullt.');
        }
        levels[from] -= amount;
        levels[i] += amount;
        pours++;
        from = null;
        draw();
      }),
    );
    root.querySelector('[data-reset]').addEventListener('click', reset);
  }
  reset();
}

// ---------- Lås 3: spill mot Grinchen ----------

/** Grinchen spiller perfekt når han kan, ellers tar han 1. */
function grinchMove(n) {
  const win = [false];
  for (let k = 1; k <= n; k++) win[k] = nimGame.moves.some((m) => m <= k && !win[k - m]);
  return nimGame.moves.find((m) => m <= n && !win[n - m]) ?? Math.min(...nimGame.moves.filter((m) => m <= n));
}

function nimSim(el) {
  const root = el.querySelector('.nim-sim');
  let pile = null;
  let log = [];

  function setup() {
    pile = null;
    log = [];
    root.innerHTML = `
      <div class="btn-row">
        <label>Antall polkagriser:
          <select data-n>${Array.from({ length: nimGame.max - nimGame.min + 1 }, (_, i) => nimGame.min + i)
            .map((n) => `<option>${n}</option>`)
            .join('')}</select></label>
        <button type="button" class="btn" data-start>Spill mot Grinchen</button>
      </div>`;
    root.querySelector('[data-start]').addEventListener('click', () => {
      pile = Number(root.querySelector('[data-n]').value);
      log = [`Haugen har ${pile} polkagriser.`];
      grinchTurn();
    });
  }

  function grinchTurn() {
    const m = grinchMove(pile);
    pile -= m;
    log.push(`😈 Grinchen tar ${m}. Igjen: ${pile}.`);
    draw(pile === 0 ? 'grinch' : null);
  }

  function draw(winner) {
    root.innerHTML = `
      <div class="pile-view" aria-label="${pile} polkagriser">${'🍬'.repeat(pile)}</div>
      <p class="status-line">Igjen: <b>${pile}</b></p>
      ${
        winner
          ? `<p class="status-line ${winner === 'dere' ? 'good' : 'bad'}">${
              winner === 'dere' ? 'Dere tok den siste – dere vant! 🎉' : 'Grinchen tok den siste og vant. 😈'
            }</p>`
          : `<div class="btn-row">${nimGame.moves
              .map((m) => `<button type="button" class="btn" data-take="${m}" ${m > pile ? 'disabled' : ''}>Ta ${m}</button>`)
              .join('')}</div>`
      }
      <ol class="log">${log.map((l) => `<li>${l}</li>`).join('')}</ol>
      <div class="btn-row"><button type="button" class="btn ghost" data-again>↺ Nytt spill</button></div>`;
    root.querySelectorAll('[data-take]').forEach((b) =>
      b.addEventListener('click', () => {
        const m = Number(b.dataset.take);
        pile -= m;
        log.push(`🙋 Dere tar ${m}. Igjen: ${pile}.`);
        if (pile === 0) return draw('dere');
        grinchTurn();
      }),
    );
    root.querySelector('[data-again]').addEventListener('click', setup);
  }
  setup();
}

// ---------- Renderere ----------

const renderers = {
  broen: {
    label: 'Korteste tid for å få alle over (minutter)',
    placeholder: 'Et tall',
    render(el, { solved }) {
      const { hikers, capacity } = bridge;
      el.innerHTML = `
        <p>Ekspedisjonen kommer fram til en smal snøbro over en bresprekk. Det er bekmørkt, og de har
        bare <strong>én lykt</strong>. Broen tåler <strong>maks ${capacity} personer</strong> om gangen, og
        ingen tør å gå uten lykta. Når to går sammen, må de gå i farten til den tregeste.
        Lykta må bæres – den kan ikke kastes.</p>
        <ul class="hikers">${hikers.map((h) => `<li>${h.ikon} <strong>${escapeHtml(h.navn)}</strong> – ${h.min} min</li>`).join('')}</ul>
        ${solved ? '' : '<details class="tool" open><summary>🧭 Simulator</summary><div class="bridge-sim"></div></details>'}
        <p><strong>Hva er den korteste tiden det kan ta å få hele ekspedisjonen over?</strong></p>`;
      if (!solved) bridgeSim(el);
    },
  },
  glogg: {
    label: 'Minste antall helletrekk',
    placeholder: 'Et tall',
    render(el, { solved }) {
      const [big, a, b] = jugs.capacities;
      el.innerHTML = `
        <p>I leiren har kokken laget ${big} liter gløgg i gryta. To lag skal ha <strong>nøyaktig like mye</strong>:
        ${jugs.target[0]} liter i gryta og ${jugs.target[1]} liter i ${jugs.names[1]}. Men det eneste dere har å måle med,
        er to tomme kanner uten merker: én på ${a} liter og én på ${b} liter.</p>
        <p>En helling stopper først når karet dere heller fra er tomt, eller karet dere heller i er fullt.
        Ingenting kan søles eller drikkes underveis.</p>
        ${solved ? '' : '<details class="tool" open><summary>🫖 Simulator</summary><div class="jug-sim"></div></details>'}
        <p><strong>Hva er det minste antallet helletrekk som trengs?</strong></p>`;
      if (!solved) jugSim(el);
    },
  },
  nim: {
    label: 'Alle antallene som gjør at dere alltid vinner',
    placeholder: 'F.eks. «20, 25»',
    render(el, { solved }) {
      el.innerHTML = `
        <p>Ved porten til hytta sitter Grinchen selv med en haug polkagriser. <em>«Ingen kommer forbi uten å slå meg
        i polkagrisspillet!»</em></p>
        <div class="card-note">
          <strong>Regler:</strong> Dere og Grinchen trekker annenhver gang. I hvert trekk må man ta
          <strong>${nimGame.moves.slice(0, -1).join(', ')} eller ${nimGame.moves.at(-1)}</strong> polkagriser fra haugen.
          <strong>Den som tar den siste polkagrisen, vinner.</strong>
        </div>
        <p>Grinchen er sjenerøs: dere får bestemme hvor mange polkagriser det skal være i haugen – mellom
        ${nimGame.min} og ${nimGame.max} – men da er det <strong>Grinchen som begynner</strong>. Og Grinchen gjør aldri feil
        hvis han kan unngå det.</p>
        ${solved ? '' : '<details class="tool"><summary>🍬 Prøv å spille mot Grinchen</summary><div class="nim-sim"></div></details>'}
        <p><strong>Hvilke antall mellom ${nimGame.min} og ${nimGame.max} gjør at dere er sikre på å vinne?
        Skriv alle.</strong></p>`;
      if (!solved) nimSim(el);
    },
  },
  toppen: {
    label: 'Tallet PAKKE',
    placeholder: 'Et femsifret tall',
    render(el) {
      const { addends, sum } = cryptarithm;
      const width = sum.length;
      const row = (w, op = '') =>
        `<div class="crow"><span class="op">${op}</span>${[...w.padStart(width, ' ')].map((c) => `<span>${c.trim()}</span>`).join('')}</div>`;
      const letters = [...new Set([...addends.join(''), ...sum])].sort();
      el.innerHTML = `
        <p>Stjerna står inne i hytta. Døra har en tallkode, og over den har Grinchen risset inn en bokstavregning.
        <strong>Hver bokstav står for ett siffer</strong>, like bokstaver er like sifre, ulike bokstaver er ulike sifre,
        og ingen tall begynner med 0.</p>
        <div class="crypt">
          ${addends.map((w, i) => row(w, i === addends.length - 1 ? '+' : '')).join('')}
          <div class="cline"></div>
          ${row(sum)}
        </div>
        <details class="tool">
          <summary>📝 Kladd</summary>
          <div class="crypt-scratch">${letters
            .map((l) => `<label>${l} = <input inputmode="numeric" maxlength="1" aria-label="Siffer for ${l}"></label>`)
            .join('')}</div>
        </details>
        <p><strong>Koden er tallet PAKKE. Hva er det?</strong></p>`;
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>Stjerna er reddet! ⭐</h2>
      <p>Døra glir opp, og der – på Grinchens kjøkkenbenk – ligger stjerna og lyser. Ekspedisjonen tar den med
      ned fra fjellet, og i kveld skinner den igjen på toppen av nissens juletre.</p>`;
  },
});
