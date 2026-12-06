import { startRoom } from '../js/engine.js';
import { clueList, scratchTable } from '../js/ui.js';
import { queueClues, queueKids, room, sudoku, sudokuStars, wordGrid, wordList } from './data.js';

const KID_ICONS = { Henrik: '🧒', Ida: '👧', Jakob: '👦', Live: '🧒', Noah: '👦', Sofie: '👧' };

const renderers = {
  ordsok: {
    label: 'Ordet som står igjen',
    render(el) {
      el.innerHTML = `
        <p>På døra til markedskontoret henger en plakat. Markedssjefen har skrevet under:
        <em>«Finn alle ordene. Det som blir til overs, er det beste på hele markedet – og passordet til kontoret.»</em></p>
        <div class="table-scroll">
          <div class="wordgrid" role="grid" aria-label="Ordsøk">
            ${wordGrid
              .map(
                (row, r) =>
                  `<div class="wrow" role="row">${[...row]
                    .map(
                      (ch, c) =>
                        `<button type="button" class="cell" role="gridcell" data-cell="${r}-${c}" aria-pressed="false">${ch}</button>`,
                    )
                    .join('')}</div>`,
              )
              .join('')}
          </div>
        </div>
        <ul class="words">${wordList.map((w) => `<li><label><input type="checkbox"> ${w}</label></li>`).join('')}</ul>
        <p class="muted">Klikk på bokstaver for å krysse dem ut, og huk av ordene dere har funnet.</p>`;
      el.querySelectorAll('.cell').forEach((b) =>
        b.addEventListener('click', () => {
          const on = b.classList.toggle('struck');
          b.setAttribute('aria-pressed', String(on));
        }),
      );
    },
  },
  kodelas: {
    label: 'Koden (sifrene i stjernerutene)',
    placeholder: '4 sifre',
    render(el) {
      const star = (r, c) => sudokuStars.findIndex(([sr, sc]) => sr === r && sc === c);
      el.innerHTML = `
        <p>Plakaten åpnet kontoret. Inne står pengekassa med en firesifret kodelås. Ved siden av ligger
        en halvferdig sudoku – og en lapp: <em>«Koden er tallene i stjernerutene, lest fra toppen og ned.»</em></p>
        <div class="sudoku">
          ${sudoku
            .map((row, r) =>
              [...row]
                .map((v, c) => {
                  const s = star(r, c);
                  const cls = [c === 1 ? 'br' : '', r === 1 ? 'bb' : '', s >= 0 ? 'star' : ''].join(' ');
                  return v === '.'
                    ? `<label class="sq ${cls}"><input inputmode="numeric" maxlength="1" aria-label="Rad ${r + 1}, kolonne ${c + 1}"></label>`
                    : `<span class="sq given ${cls}">${v}</span>`;
                })
                .join(''),
            )
            .join('')}
        </div>
        <p class="muted">Regler: tallene 1–4 skal stå nøyaktig én gang i hver rad, hver kolonne og hver 2×2-boks.</p>`;
      el.querySelectorAll('.sudoku input').forEach((i) =>
        i.addEventListener('input', () => {
          i.value = i.value.replace(/[^1-4]/g, '');
        }),
      );
    },
  },
  koen: {
    label: 'Forbokstavene til barna, fra først til sist i køen',
    placeholder: 'F.eks. ABCDEF',
    render(el) {
      el.innerHTML = `
        <p>Kassa er åpen, og karusellen kan starte! Seks barn har stått i kø hele kvelden, og den som
        står først skal få første tur. Men barna krangler om hvem som sto hvor. Markedssjefen husker dette:</p>
        <div class="kids">${queueKids.map((k) => `<span>${KID_ICONS[k]} ${k}</span>`).join('')}</div>
        ${clueList(queueClues)}
        <p><strong>Skriv forbokstavene til barna i rekkefølge, fra den som står først til den som står sist.</strong></p>
        ${scratchTable({ Barn: queueKids }, ['1.', '2.', '3.', '4.', '5.', '6.'])}`;
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>Karusellen går! 🎠</h2>
      <p>Lysene blinker, musikken spiller og barna får sin tur – i riktig rekkefølge.
      Markedssjefen spanderer gløgg og kanelboller på hele laget.</p>`;
  },
});
