import { startRoom } from '../js/engine.js';
import { activateCopy, chefLink, codeBox } from '../js/ui.js';
import { barcodes, grid, logBase32, programs, room } from './data.js';

const COLS = 'ABCDEFG';

function mapHtml() {
  const n = grid.length;
  return `
    <div class="table-scroll">
      <table class="warehouse" aria-label="Lagerkart">
        <thead><tr><th></th>${[...COLS].map((c) => `<th>${c}</th>`).join('')}</tr></thead>
        <tbody>
          ${grid
            .map(
              (row, r) =>
                `<tr><th>${n - r}</th>${[...row]
                  .map((ch) =>
                    ch === '.'
                      ? '<td class="dock" title="Ladestasjon">🤖</td>'
                      : `<td><button type="button" aria-pressed="false">${ch}</button></td>`,
                  )
                  .join('')}</tr>`,
            )
            .join('')}
        </tbody>
      </table>
    </div>`;
}

const renderers = {
  robot: {
    label: 'Ordet roboten staver',
    placeholder: '5 bokstaver',
    render(el) {
      el.innerHTML = `
        <p>Pakke-Per kjenner bare tre kommandoer. Et tall foran en kommando gjentar den, og et tall foran en parentes
        gjentar alt inni parentesen.</p>
        <ul class="cmds">
          <li><code>F</code> – kjør én rute fram</li>
          <li><code>V</code> – snu 90° mot venstre (på stedet)</li>
          <li><code>H</code> – snu 90° mot høyre (på stedet)</li>
        </ul>
        <p>Hvert program starter på nytt fra ladestasjonen 🤖, med fronten mot nord (oppover på kartet).
        Trykk på ruter for å markere dem.</p>
        ${mapHtml()}
        <ol class="programs">${programs.map((p) => `<li><code>${p}</code></li>`).join('')}</ol>
        <p><strong>Hvilket ord staver bokstavene der roboten stopper, i programrekkefølge?</strong></p>`;
      el.querySelectorAll('.warehouse button').forEach((b) =>
        b.addEventListener('click', () => b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'))),
      );
    },
  },
  strekkode: {
    label: 'Pakkenumrene med feil kontrollsiffer',
    placeholder: 'F.eks. 1 2 3',
    render(el) {
      el.innerHTML = `
        <p>Alle ekte pakker har en EAN-13-strekkode. Det siste sifferet er et <em>kontrollsiffer</em> som regnes ut fra de
        tolv første. Grinchen har smuglet inn tre falske pakker – og han kan ikke regne.</p>
        <div class="barcodes">
          ${barcodes
            .map(
              (c, i) => `
            <div class="pkg">
              <span class="pkg-no">Pakke ${i + 1}</span>
              <span class="bars" aria-hidden="true"></span>
              <code>${c.slice(0, 1)} ${c.slice(1, 7)} ${c.slice(7)}</code>
            </div>`,
            )
            .join('')}
        </div>
        <p><strong>Hvilke tre pakker er falske?</strong></p>`;
    },
  },
  logg: {
    label: 'Lagersjefens nye kode',
    render(el) {
      el.innerHTML = `
        <p>Lagersjefen skriver dagboka si i en kode hun tror ingen kan lese. Siste innslag:</p>
        ${codeBox(logBase32)}
        <p>${chefLink()}</p>
        <p><strong>Hva er den nye koden?</strong></p>`;
      activateCopy(el);
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>Lageret er i gang igjen! 📦</h2>
      <p>Pakke-Per piper fornøyd, de falske pakkene er sendt i retur til Grinchen, og lagersjefen har fått beskjed om
      å finne en bedre kode til dagboka.</p>`;
  },
});
