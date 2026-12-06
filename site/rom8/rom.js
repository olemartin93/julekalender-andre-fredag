import { startRoom } from '../js/engine.js';
import { gates, lamps, lightGroups, nonogram, panel, room, switches } from './data.js';

const COLS = 'ABCDE';

function gateText(g) {
  const [a, b] = g.in;
  switch (g.op) {
    case 'IKKE-OG':
      return `IKKE (${a} OG ${b})`;
    case 'IKKE-ELLER':
      return `IKKE (${a} ELLER ${b})`;
    default:
      return `${a} ${g.op} ${b}`;
  }
}

// ---------- Lås 3: nonogram ----------

function activateNonogram(el) {
  el.querySelectorAll('.ng-cell').forEach((c) =>
    c.addEventListener('click', () => {
      const state = (Number(c.dataset.s) + 1) % 3; // tom → lys → kryss
      c.dataset.s = String(state);
      c.setAttribute('aria-label', ['tom', 'lys', 'mørk'][state]);
    }),
  );
  el.querySelector('[data-ng-reset]')?.addEventListener('click', () =>
    el.querySelectorAll('.ng-cell').forEach((c) => (c.dataset.s = '0')),
  );
}

function nonogramHtml() {
  const { rows, cols } = nonogram;
  const maxCol = Math.max(...cols.map((c) => c.length || 1));
  const head = Array.from({ length: maxCol }, (_, k) =>
    `<tr><th></th>${cols
      .map((c) => {
        const clue = c.length ? c : [0];
        const v = clue[clue.length - maxCol + k];
        return `<th class="cc">${v ?? ''}</th>`;
      })
      .join('')}</tr>`,
  ).join('');
  const body = rows
    .map(
      (r, ri) =>
        `<tr><th class="rc">${r.join(' ')}</th>${cols
          .map(
            (_, ci) =>
              `<td class="${(ci + 1) % 5 === 0 ? 'thick' : ''}"><button type="button" class="ng-cell" data-s="0" aria-label="tom" data-r="${ri}" data-c="${ci}"></button></td>`,
          )
          .join('')}</tr>`,
    )
    .join('');
  return `<div class="table-scroll"><table class="nonogram"><thead>${head}</thead><tbody>${body}</tbody></table></div>`;
}

// ---------- Lås 4: kontrollpanelet ----------

function activatePanel(el) {
  const root = el.querySelector('.panel-sim');
  let lit;
  let pressed;
  let count;

  const reset = () => {
    lit = panel.map((r) => [...r].map((c) => c === '1'));
    pressed = panel.map((r) => [...r].map(() => false));
    count = 0;
    draw();
  };

  function draw() {
    const allOff = lit.every((r) => r.every((x) => !x));
    const marks = root.querySelector('[data-marks]')?.checked ?? false;
    root.innerHTML = `
      <div class="panel-grid">
        <span></span>${[...COLS].map((c) => `<span class="lbl">${c}</span>`).join('')}
        ${lit
          .map(
            (row, r) =>
              `<span class="lbl">${r + 1}</span>${row
                .map(
                  (on, c) =>
                    `<button type="button" class="bulb ${on ? 'on' : ''} ${marks && pressed[r][c] ? 'mark' : ''}" data-r="${r}" data-c="${c}" aria-label="${COLS[c]}${r + 1}${on ? ' (lyser)' : ''}"></button>`,
                )
                .join('')}`,
          )
          .join('')}
      </div>
      <p class="status-line">Trykk: <b>${count}</b>${allOff ? ' <span class="good">– alle lampene er slukket!</span>' : ''}</p>
      <div class="btn-row">
        <label><input type="checkbox" data-marks ${marks ? 'checked' : ''}> Marker knapper som er trykket et oddetall ganger</label>
      </div>
      <div class="btn-row"><button type="button" class="btn ghost" data-reset>↺ Start på nytt</button></div>`;
    root.querySelectorAll('.bulb').forEach((b) =>
      b.addEventListener('click', () => {
        const r = Number(b.dataset.r);
        const c = Number(b.dataset.c);
        for (const [dr, dc] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) {
          if (lit[r + dr]?.[c + dc] !== undefined) lit[r + dr][c + dc] = !lit[r + dr][c + dc];
        }
        pressed[r][c] = !pressed[r][c];
        count++;
        draw();
      }),
    );
    root.querySelector('[data-marks]').addEventListener('change', () => draw());
    root.querySelector('[data-reset]').addEventListener('click', reset);
  }
  reset();
}

// ---------- Renderere ----------

const renderers = {
  lysslynge: {
    label: 'Ordet i testslyngen',
    render(el) {
      el.innerHTML = `
        <p>Første kontrollsjekk: fabrikkens testslynge blinker et kontrollord i en evig løkke. Bare de som
        kan lese det, slipper inn. Den grønne pæra markerer skillet mellom tegnene.</p>
        <div class="string" role="img" aria-label="Lysslynge">
          ${lightGroups
            .map(
              (g) =>
                `<span class="group">${[...g]
                  .map((b, i) => `<i class="bulb-s ${b === '1' ? 'on' : ''}" style="--d:${(i * 0.37) % 1.5}s"></i>`)
                  .join('')}</span><i class="bulb-s sep"></i>`,
            )
            .join('')}
        </div>
        <p><strong>Hvilket ord blinker slyngen?</strong></p>`;
    },
  },
  kretskort: {
    label: 'Bryterne A–E som 1 (på) eller 0 (av)',
    placeholder: 'F.eks. 01001',
    render(el) {
      el.innerHTML = `
        <p>Andre sjekk: stjernene på taket av fabrikken skal tennes. Kretskortet har fem brytere,
        <strong>${switches.join(', ')}</strong>, som hver er enten av (0) eller på (1). Signalene går gjennom en rekke
        logiske porter. Displayet som viser resultatet er ødelagt, så dere må regne selv.</p>
        <pre class="board">${gates.map((g) => `${g.out.padEnd(3, ' ')} = ${gateText(g)}`).join('\n')}</pre>
        <div class="card-note legend-gates">
          <div><b>X OG Y</b> – på hvis begge er på</div>
          <div><b>X ELLER Y</b> – på hvis minst én er på</div>
          <div><b>X XOR Y</b> – på hvis nøyaktig én er på</div>
          <div><b>IKKE (…)</b> – snur resultatet</div>
        </div>
        <p><strong>Hvilken bryterstilling tenner alle fire stjernene (${lamps.join(', ')}) samtidig?</strong>
        Skriv bryterne i rekkefølgen ${switches.join('')}.</p>`;
    },
  },
  pixelpynt: {
    label: 'Ordet på pikselpynten',
    render(el, { solved }) {
      el.innerHTML = `
        <p>Tredje sjekk: fabrikkens store pikselskilt skal programmeres. Den forrige teknikeren la bare igjen
        tallene: for hver rad og hver kolonne står lengden på hver sammenhengende blokk med lys, i rekkefølge.
        Bildet viser et ord.</p>
        ${nonogramHtml()}
        ${solved ? '' : '<p class="muted">Klikk på en rute: én gang = lys, to ganger = mørk (kryss), tre ganger = tom igjen.</p><div class="btn-row"><button type="button" class="btn ghost" data-ng-reset>↺ Tøm skiltet</button></div>'}
        <p><strong>Hvilket ord viser skiltet?</strong></p>`;
      if (!solved) activateNonogram(el);
    },
  },
  lysbrett: {
    label: 'Knappene i den korteste løsningen',
    placeholder: 'F.eks. «A1 C4 E2»',
    render(el, { solved }) {
      el.innerHTML = `
        <p>Siste sjekk: kontrollpanelet. Alle lampene må slukkes før fabrikken kan starte. Hver lampe er også en knapp,
        men et trykk snur ikke bare lampen dere trykker på – det snur også de rett over, under, til venstre og til høyre
        (de som finnes).</p>
        <p>Sikkerhetssystemet godtar bare <strong>den løsningen som bruker færrest knapper</strong>. Skriv knappene
        som kolonne + rad, for eksempel <code>A1</code> for øverste venstre hjørne.</p>
        ${solved ? '' : '<div class="panel-sim"></div>'}
        <p><strong>Hvilke knapper må trykkes?</strong></p>`;
      if (!solved) activatePanel(el);
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>Fabrikken lyser igjen! 💡</h2>
      <p>Samlebåndene starter, og millioner av julelys ruller ut av fabrikken. Om noen dager henger de i
      vinduer, på trær og rundt rekkverk over hele verden – takket være dere.</p>`;
  },
});
