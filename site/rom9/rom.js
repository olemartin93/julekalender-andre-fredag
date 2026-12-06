import { escapeHtml, startRoom } from '../js/engine.js';
import {
  bellCode,
  diary,
  diaryCode,
  diaryDate,
  letterSudoku,
  room,
  skytaleRange,
  skytaleStrip,
  wrapStrip,
} from './data.js';

// ---------- Lås 1: skytale ----------

function activateSkytale(el) {
  const range = el.querySelector('[data-faces]');
  const out = el.querySelector('[data-wrapped]');
  const label = el.querySelector('[data-faces-label]');
  const draw = () => {
    const faces = Number(range.value);
    label.textContent = String(faces);
    out.innerHTML = wrapStrip(skytaleStrip, faces)
      .map((row) => `<div>${[...row].map((c) => `<span>${c}</span>`).join('')}</div>`)
      .join('');
  };
  range.addEventListener('input', draw);
  draw();
}

// ---------- Lås 2: klokketårnet ----------

const bells = (n) => '<i>🔔</i>'.repeat(n);

function activateBells(el) {
  const bell = el.querySelector('.big-bell');
  const btn = el.querySelector('[data-ring]');
  const status = el.querySelector('[data-bell-status]');
  let playing = false;
  // Hvert tegn: slag, kort pause, slag, lang pause.
  const schedule = bellCode.flatMap(([a, b], i) => [
    ...Array.from({ length: a }, () => ['ring', 450]),
    ['pause', 700],
    ...Array.from({ length: b }, () => ['ring', 450]),
    ['pause', i === bellCode.length - 1 ? 0 : 1600],
  ]);
  btn.addEventListener('click', async () => {
    if (playing) return;
    playing = true;
    btn.disabled = true;
    for (const [what, ms] of schedule) {
      if (!bell.isConnected) return;
      if (what === 'ring') {
        bell.classList.remove('ring');
        void bell.offsetWidth;
        bell.classList.add('ring');
      }
      status.textContent = what === 'ring' ? 'DING' : '…';
      await new Promise((r) => setTimeout(r, ms));
    }
    status.textContent = 'Stille.';
    playing = false;
    btn.disabled = false;
  });
}

// ---------- Lås 3: bokstavsudoku ----------

function sudokuHtml() {
  const { grid, sealed, boxRows, boxCols } = letterSudoku;
  const isSealed = (r, c) => sealed.some(([sr, sc]) => sr === r && sc === c);
  return `<div class="lsudoku" style="--n:${grid.length}">${grid
    .map((row, r) =>
      [...row]
        .map((v, c) => {
          const cls = [
            (c + 1) % boxCols === 0 && c < row.length - 1 ? 'br' : '',
            (r + 1) % boxRows === 0 && r < grid.length - 1 ? 'bb' : '',
            isSealed(r, c) ? 'seal' : '',
          ].join(' ');
          return v === '.'
            ? `<label class="sq ${cls}"><input maxlength="1" autocapitalize="characters" aria-label="Rad ${r + 1}, kolonne ${c + 1}"></label>`
            : `<span class="sq given ${cls}">${v}</span>`;
        })
        .join(''),
    )
    .join('')}</div>`;
}

// ---------- Renderere ----------

const renderers = {
  skytale: {
    label: 'Kodeordet i beskjeden',
    render(el, { solved }) {
      const [min, max] = skytaleRange;
      el.innerHTML = `
        <p>På arkivdøra henger en smal lærremse med bokstaver. Ved siden av står en tom holder – det som en gang
        sto i den, var rund og kantet. Arkivaren skrev en gang: <em>«Den gamle greske måten er fortsatt den beste.»</em></p>
        <div class="strip" aria-label="Lærremsa">${[...skytaleStrip].map((c) => `<span>${c}</span>`).join('')}</div>
        ${
          solved
            ? ''
            : `<details class="tool">
          <summary>🪵 Vikle remsa rundt en stav</summary>
          <label class="faces">Antall kanter på staven: <b data-faces-label></b>
            <input type="range" min="${min}" max="${max}" value="${min}" data-faces aria-label="Antall kanter"></label>
          <div class="wrapped" data-wrapped></div>
        </details>`
        }
        <p><strong>Hva er kodeordet til arkivet?</strong></p>`;
      if (!solved) activateSkytale(el);
    },
  },
  klokkene: {
    label: 'Ordet klokkene ringer',
    render(el, { solved }) {
      el.innerHTML = `
        <p>Innenfor døra går en vindeltrapp opp i klokketårnet. Hver natt klokka tolv ringer tårnklokka en
        beskjed – arkivarens gamle signal til nissen. Nattvakta har notert hvordan klokka slo i går:</p>
        <div class="bell-notes">${bellCode
          .map(([a, b]) => `<span class="pair"><span>${bells(a)}</span><span>${bells(b)}</span></span>`)
          .join('')}</div>
        <p class="muted">Vakta skriver: «Mellom de to slaggruppene i hvert par var det en kort pause. Mellom parene var det en lang pause.»</p>
        ${
          solved
            ? ''
            : `<div class="bell-box"><span class="big-bell" aria-hidden="true">🔔</span>
          <div><button type="button" class="btn ghost" data-ring>▶ Ring beskjeden</button>
          <p class="status-line" data-bell-status aria-live="polite"></p></div></div>`
        }
        <p><strong>Hvilket ord ringer klokkene?</strong></p>`;
      if (!solved) activateBells(el);
    },
  },
  sudoku: {
    label: 'Ordet i seglrutene',
    render(el) {
      el.innerHTML = `
        <p>Øverst i tårnet står arkivarens skrivepult. Lokket er låst, men på bordplata er det skåret inn et rutenett
        med bokstaver. Seks av rutene er merket med et rødt lakksegl.</p>
        ${sudokuHtml()}
        <p class="muted">Bokstavene ${letterSudoku.symbols.join(', ')} skal stå nøyaktig én gang i hver rad, hver kolonne
        og hver boks (${letterSudoku.boxRows}×${letterSudoku.boxCols}).</p>
        <p><strong>Hvilket ord står i seglrutene, lest ovenfra og ned?</strong></p>`;
      el.querySelectorAll('.lsudoku input').forEach((i) =>
        i.addEventListener('input', () => {
          i.value = i.value.toUpperCase().replace(/[^AEGLNR]/g, '');
        }),
      );
    },
  },
  dagboka: {
    label: 'Det hemmelige ordet',
    render(el) {
      el.innerHTML = `
        <p>I pulten ligger nissens dagbok fra 1923 og en lapp med arkivarens håndskrift: <em>«Hovednøkkelen åpnes
        med ordet som er gjemt i nissens egne ord.»</em> Under står en rekke koder.</p>
        <div class="diary">
          <p class="date">${escapeHtml(diaryDate)}</p>
          <ol>${diary.map((l) => `<li>${escapeHtml(l)}</li>`).join('')}</ol>
        </div>
        <div class="codes">${diaryCode.map((c) => `<code>${c}</code>`).join('')}</div>
        <p><strong>Hvilket ord gir kodene?</strong></p>`;
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>Arkivet er åpent! 📜</h2>
      <p>Den tunge døra knirker opp. Hyllemeter på hyllemeter med ønskelister – fra 1823 og fram til i dag –
      står trygt bevart. Nissen kan sjekke listene to ganger igjen, akkurat som han pleier.</p>`;
  },
});
