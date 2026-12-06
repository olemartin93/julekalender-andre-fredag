import { escapeHtml, startRoom } from '../js/engine.js';
import { letterLines, letterPs, mailPile, room, sorter, village } from './data.js';

// ---------- Lås 2: flytskjemaet ----------

function levels(tree) {
  const out = [];
  let row = [tree];
  while (row.length) {
    out.push(row);
    row = row.flatMap((n) => (n.q ? [n.ja, n.nei] : []));
  }
  return out;
}

function flowchart() {
  const rows = levels(sorter);
  const cols = 2 ** (rows.length - 1);
  return `
    <div class="table-scroll">
      <div class="flow" style="--cols:${cols}">
        ${rows
          .map((row) =>
            row
              .map((n) => {
                const span = cols / row.length;
                return n.q
                  ? `<div class="node" style="grid-column: span ${span}"><div class="q">${escapeHtml(n.q)}</div><div class="yn"><span>↙ ja</span><span>nei ↘</span></div></div>`
                  : `<div class="node shelf" style="grid-column: span ${span}"><span>Hylle</span><b>${n.hylle}</b></div>`;
              })
              .join(''),
          )
          .join('')}
      </div>
    </div>`;
}

// ---------- Lås 3: kartet med postruten ----------

function villageSvg() {
  const { nodes, streets } = village;
  const lines = streets
    .map(([a, b], i) => {
      const [x1, y1] = nodes[a];
      const [x2, y2] = nodes[b];
      return `<line class="street" data-street="${i}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" />`;
    })
    .join('');
  const places = Object.entries(nodes)
    .map(([name, [x, y]]) => {
      const below = y < 150 ? -18 : 30;
      return `<g class="place" data-place="${name}" tabindex="0" role="button" aria-label="${name}">
        <circle cx="${x}" cy="${y}" r="15" />
        <text x="${x}" y="${y + below}">${name}</text></g>`;
    })
    .join('');
  return `<svg viewBox="0 0 600 420" role="img" aria-label="Kart over landsbyen">${lines}${places}</svg>`;
}

function activateRoute(el) {
  const { streets } = village;
  const svg = el.querySelector('.village svg');
  const status = el.querySelector('[data-route-status]');
  let current = null;
  let start = null;
  let used = new Set();

  const draw = (msg = '') => {
    svg.querySelectorAll('.street').forEach((s) => s.classList.toggle('used', used.has(Number(s.dataset.street))));
    svg.querySelectorAll('.place').forEach((p) => {
      p.classList.toggle('current', p.dataset.place === current);
      p.classList.toggle('start', p.dataset.place === start);
    });
    let text = current
      ? `Postnissen står ved <b>${current}</b>. Gater gått: ${used.size} / ${streets.length}.`
      : 'Klikk på stedet der postnissen skal starte.';
    if (used.size === streets.length)
      text = `<span class="good">Alle gatene er gått nøyaktig én gang! Turen gikk fra ${start} til ${current}. 🎉</span>`;
    status.innerHTML = msg ? `${text} <span class="bad">${msg}</span>` : text;
  };

  const visit = (name) => {
    if (used.size === streets.length) return;
    if (!current) {
      current = start = name;
      return draw();
    }
    const i = streets.findIndex(
      ([a, b], idx) => !used.has(idx) && ((a === current && b === name) || (b === current && a === name)),
    );
    if (i < 0) {
      const any = streets.some(([a, b]) => (a === current && b === name) || (b === current && a === name));
      return draw(any ? 'Den gata er allerede brukt.' : 'Det går ingen gate dit herfra.');
    }
    used.add(i);
    current = name;
    draw();
  };

  svg.querySelectorAll('.place').forEach((p) => {
    p.addEventListener('click', () => visit(p.dataset.place));
    p.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        visit(p.dataset.place);
      }
    });
  });
  el.querySelector('[data-route-reset]').addEventListener('click', () => {
    current = start = null;
    used = new Set();
    draw();
  });
  draw();
}

// ---------- Renderere ----------

const renderers = {
  brevet: {
    label: 'Hva ønsker Sunniva seg?',
    render(el) {
      el.innerHTML = `
        <p>Øverst i bunken ligger et brev med nydelig håndskrift. Postnissen må vite nøyaktig hva Sunniva
        ønsker seg, ellers havner feil gave under treet.</p>
        <div class="letter">
          ${letterLines.map((l) => `<p>${escapeHtml(l)}</p>`).join('')}
          <p class="ps">${escapeHtml(letterPs)}</p>
        </div>`;
    },
  },
  sortering: {
    label: 'Bokstavene på hyllene, i samme rekkefølge som brevene',
    placeholder: 'F.eks. ABCDEFG',
    render(el) {
      el.innerHTML = `
        <p>Sorteringsmaskinen er ødelagt, så dere må sortere for hånd. Hver sending går gjennom
        flytskjemaet fra toppen og havner på en hylle. Hyllene er merket med bokstaver.</p>
        ${flowchart()}
        <p>Her er bunken, ovenfra og ned:</p>
        <div class="pile">
          ${mailPile
            .map(
              (b, i) => `
            <div class="envelope">
              <span class="stamp stamp-${b.frimerke}" title="${b.frimerke} frimerke"></span>
              <small>Brev ${i + 1}</small>
              <strong>${escapeHtml(b.navn)}, ${b.alder} år</strong>
              <span>Postnr. ${b.postnr}</span>
              <span>${b.vekt} g · ${b.frimerke} frimerke</span>
            </div>`,
            )
            .join('')}
        </div>
        <p><strong>Hvilke hyller havner brevene på? Skriv hyllebokstavene i samme rekkefølge som bunken.</strong></p>`;
    },
  },
  postruten: {
    label: 'Hvor starter og slutter turen? Skriv begge stedene',
    placeholder: 'F.eks. «Skolen og Butikken»',
    render(el, { solved }) {
      el.innerHTML = `
        <p>Postnissen har forstuet foten og vil ikke gå et eneste skritt for mye. Han vil gå gjennom
        <strong>hver gate i landsbyen nøyaktig én gang</strong> – ingen gate to ganger – og kan gjerne
        passere et sted flere ganger. Turen trenger ikke å starte på postkontoret.</p>
        <div class="village">${villageSvg()}</div>
        ${
          solved
            ? ''
            : `<p class="status-line" data-route-status></p>
        <div class="btn-row"><button type="button" class="btn ghost" data-route-reset>↺ Start på nytt</button></div>
        <p class="muted">Prøv dere fram: klikk på stedene i den rekkefølgen postnissen skal gå.</p>`
        }
        <p><strong>Det finnes bare to steder turen kan starte og slutte. Hvilke?</strong></p>`;
      if (!solved) activateRoute(el);
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>Posten er levert! 📮</h2>
      <p>Sunniva får akkurat det hun ønsket seg, alle brevene ligger på riktig hylle og postnissen
      kom seg gjennom landsbyen uten å gå et skritt for mye. Nissen er imponert – dere har fast jobb til neste år.</p>`;
  },
});
