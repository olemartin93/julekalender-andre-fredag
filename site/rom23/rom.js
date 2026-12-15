import { escapeHtml, startRoom } from '../js/engine.js';
import { activateCopy, codeBox } from '../js/ui.js';
import { program, query, regexCols, regexRows, room, wishTable } from './data.js';

function regexGrid() {
  const head = `<tr><th></th>${regexCols.map((r) => `<th class="col"><code>${escapeHtml(r)}</code></th>`).join('')}</tr>`;
  const body = regexRows
    .map(
      (re, r) =>
        `<tr><th class="row"><code>${escapeHtml(re)}</code></th>${regexCols
          .map((_, c) => `<td><input maxlength="1" aria-label="Rad ${r + 1}, kolonne ${c + 1}" autocomplete="off"></td>`)
          .join('')}</tr>`,
    )
    .join('');
  return `<div class="table-scroll"><table class="rx">${head}${body}</table></div><p class="status-line" data-rx></p>`;
}

function activateRegex(el) {
  const inputs = [...el.querySelectorAll('.rx input')];
  if (!inputs.length) return;
  const status = el.querySelector('[data-rx]');
  const check = () => {
    const g = [0, 1, 2].map((r) => [0, 1, 2].map((c) => inputs[r * 3 + c].value));
    if (g.flat().some((v) => !v)) {
      status.textContent = '';
      return;
    }
    const rowsOk = regexRows.map((re, r) => new RegExp(re).test(g[r].join('')));
    const colsOk = regexCols.map((re, c) => new RegExp(re).test(g.map((row) => row[c]).join('')));
    const all = [...rowsOk, ...colsOk].every(Boolean);
    status.innerHTML = all
      ? '<span class="good">Alle seks regexene matcher!</span>'
      : `<span class="bad">Matcher ikke: ${[
          ...rowsOk.flatMap((ok, i) => (ok ? [] : [`rad ${i + 1}`])),
          ...colsOk.flatMap((ok, i) => (ok ? [] : [`kolonne ${i + 1}`])),
        ].join(', ')}</span>`;
  };
  inputs.forEach((inp) =>
    inp.addEventListener('input', () => {
      inp.value = inp.value.toUpperCase();
      check();
    }),
  );
}

const renderers = {
  regex: {
    label: 'De ni bokstavene',
    placeholder: 'Les rad for rad',
    render(el) {
      el.innerHTML = `
        <p>Programmeringsnissene lager kryssord med regulære uttrykk. Fyll inn én stor bokstav (A–Å) i hver rute slik at
        hver rad matcher regexen til venstre og hver kolonne regexen over.</p>
        ${regexGrid()}
        <p><strong>Les bokstavene rad for rad. Hvilket ord blir det?</strong></p>`;
      activateRegex(el);
    },
  },
  program: {
    label: 'Det programmet skriver ut',
    placeholder: 'Et tall',
    render(el) {
      el.innerHTML = `
        <p>Skjermen på serveren er død, men programmet som kjørte, ligger igjen på en lapp. Hva ville det ha skrevet ut?</p>
        <pre class="pseudo">${escapeHtml(program)}</pre>
        <p><strong>Hva skriver programmet ut?</strong></p>`;
    },
  },
  sql: {
    label: 'Resultatet av spørringen',
    render(el) {
      const { columns, rows } = wishTable;
      el.innerHTML = `
        <p>Nissens ønskeliste-database har tabellen <code>onskeliste</code>:</p>
        <div class="table-scroll"><table class="db">
          <thead><tr>${columns.map((c) => `<th>${c}</th>`).join('')}</tr></thead>
          <tbody>${rows.map((r) => `<tr>${r.map((v) => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody>
        </table></div>
        <p>Nissen kjører denne spørringen for å finne ut hva verkstedet skal lage først i morgen:</p>
        ${codeBox(query)}
        <p><strong>Hva returnerer spørringen?</strong></p>`;
      activateCopy(el);
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>Kompilert uten feil! 👩‍💻</h2>
      <p>Programmeringsnissene kommer tilbake fra ferie og finner alle oppgavene løst. «Hvem har skrevet denne koden?»
      spør de. Svaret er: dere.</p>`;
  },
});
