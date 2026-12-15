import { startRoom } from '../js/engine.js';
import { boxes, cages, room, shelfCols, shelfLetters, shelfRows, tasks } from './data.js';

function kenkenHtml() {
  const owner = {};
  cages.forEach((k, i) => k.cells.forEach(([r, c]) => (owner[`${r},${c}`] = i)));
  const label = {};
  cages.forEach((k) => {
    const [r, c] = [...k.cells].sort((a, b) => a[0] - b[0] || a[1] - b[1])[0];
    label[`${r},${c}`] = `${k.value}${k.op}`;
  });
  let html = '';
  for (let r = 0; r < 4; r++)
    for (let c = 0; c < 4; c++) {
      const me = owner[`${r},${c}`];
      const cls = [
        r === 0 || owner[`${r - 1},${c}`] !== me ? 'bt' : '',
        c === 0 || owner[`${r},${c - 1}`] !== me ? 'bl' : '',
        r === 3 || owner[`${r + 1},${c}`] !== me ? 'bb' : '',
        c === 3 || owner[`${r},${c + 1}`] !== me ? 'br' : '',
      ].join(' ');
      html += `<div class="kk ${cls}">${label[`${r},${c}`] ? `<small>${label[`${r},${c}`]}</small>` : ''}<input inputmode="numeric" maxlength="1" aria-label="Rad ${r + 1}, kolonne ${c + 1}" autocomplete="off"></div>`;
    }
  return `<div class="kenken">${html}</div>`;
}

function shelfHtml() {
  const head = `<tr><th></th>${shelfCols.map((n) => `<th>${n}</th>`).join('')}</tr>`;
  const rows = shelfLetters
    .map(
      (row, r) =>
        `<tr><th>${shelfRows[r]}</th>${[...row]
          .map((ch, c) => `<td><button type="button" data-s="0" aria-label="Rad ${r + 1}, kolonne ${c + 1}, ${ch}">${ch}</button></td>`)
          .join('')}</tr>`,
    )
    .join('');
  return `<div class="table-scroll"><table class="shelf">${head}${rows}</table></div>`;
}

const renderers = {
  plan: {
    label: 'Antall timer',
    placeholder: 'Et tall',
    render(el) {
      el.innerHTML = `
        <p>Julenissen vil ha en ny slede så fort som mulig. Verkstedet har så mange nisser at alle oppgaver som
        <em>kan</em> gjøres samtidig, blir gjort samtidig. En oppgave kan bare starte når alle oppgavene den venter på,
        er ferdige.</p>
        <div class="table-scroll"><table class="plan">
          <thead><tr><th>Oppgave</th><th>Timer</th><th>Venter på</th></tr></thead>
          <tbody>${tasks
            .map((t) => `<tr><td><b>${t.id}</b> ${t.name}</td><td>${t.hours}</td><td>${t.after.join(', ') || '–'}</td></tr>`)
            .join('')}</tbody>
        </table></div>
        <p><strong>Hvor mange timer tar det minst før sleden er ferdig innpakket?</strong></p>`;
    },
  },
  kenken: {
    label: 'Den øverste raden',
    placeholder: 'Fire sifre',
    render(el) {
      el.innerHTML = `
        <p>Pakkene i verkstedet er nummerert 1–4, og de skal stables i et 4 × 4-rutenett. Hver rad og hver kolonne
        skal ha ett av hvert nummer. Gruppene med tykk ramme har en sum (+), et produkt (×) eller en forskjell (−).</p>
        ${kenkenHtml()}
        <p><strong>Hvilke fire tall står i den øverste raden, fra venstre mot høyre?</strong></p>`;
      el.querySelectorAll('.kenken input').forEach((inp) =>
        inp.addEventListener('input', () => {
          if (!/^[1-4]$/.test(inp.value)) inp.value = '';
        }),
      );
    },
  },
  kasser: {
    label: 'Ordet under kassene',
    render(el) {
      el.innerHTML = `
        <p>Fem kasser er satt på en hylle med bokstavmerker: én lang (3 ruter), to mellomstore (2 ruter) og to små
        (1 rute). Kassene står vannrett eller loddrett og <strong>rører aldri hverandre</strong>, heller ikke på skrå.
        Tallene sier hvor mange ruter som er dekket i hver rad og kolonne.</p>
        <p class="muted">Kassene: ${boxes.map((b) => '▮'.repeat(b)).join('  ')} · Trykk på en rute for å veksle
        mellom kasse 📦, tom ✕ og umerket.</p>
        ${shelfHtml()}
        <p><strong>Les bokstavene under kassene rad for rad. Hvilket ord blir det?</strong></p>`;
      el.querySelectorAll('.shelf button').forEach((b) =>
        b.addEventListener('click', () => (b.dataset.s = String((Number(b.dataset.s) + 1) % 3))),
      );
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>Produksjonen er i rute! 🛠️</h2>
      <p>Den nye sleden står lakkert og klar, pakkene er stablet og hylla er ryddet. Verkstedsjefen kan bli frisk i
      fred – planleggingen er i trygge hender.</p>`;
  },
});
