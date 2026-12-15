import { startRoom } from '../js/engine.js';
import { anagrams, crossword, guesses, room, wordList } from './data.js';

function crosswordHtml() {
  const keyCol = Math.max(...crossword.map((w) => w.key));
  const width = Math.max(...crossword.map((w) => keyCol - w.key + w.length));
  const rows = crossword
    .map((w, i) => {
      const start = keyCol - w.key;
      const cells = [...Array(width).keys()]
        .map((c) => {
          if (c < start || c >= start + w.length) return '<td class="void"></td>';
          const cls = c === keyCol ? ' class="key"' : '';
          return `<td${cls}><input maxlength="1" aria-label="Ord ${i + 1}, bokstav ${c - start + 1}" autocomplete="off"></td>`;
        })
        .join('');
      return `<tr><th>${i + 1}</th>${cells}</tr>`;
    })
    .join('');
  return `
    <div class="newspaper">
      <div class="table-scroll"><table class="cw">${rows}</table></div>
      <ol class="cw-clues">${crossword.map((w) => `<li>${w.clue} <span class="muted">(${w.length})</span></li>`).join('')}</ol>
    </div>`;
}

const tile = (ch, r) => `<span class="tile t${r === 'G' ? 'g' : r === 'Y' ? 'y' : 'x'}">${ch}</span>`;

const renderers = {
  kryssord: {
    label: 'Løsningsordet',
    render(el) {
      el.innerHTML = `
        <p>Gåtesidas faste kryssord. Når alle ordene er fylt inn, står løsningsordet i den gule kolonnen.</p>
        ${crosswordHtml()}
        <p><strong>Hva er løsningsordet?</strong></p>`;
      el.querySelectorAll('.cw input').forEach((inp) =>
        inp.addEventListener('input', () => (inp.value = inp.value.toUpperCase())),
      );
    },
  },
  ordgaate: {
    label: 'Det hemmelige ordet',
    placeholder: '5 bokstaver',
    render(el) {
      el.innerHTML = `
        <p>Redaksjonen har laget sin egen versjon av et populært ordspill. Det hemmelige ordet står i ordlista under.
        Noen har allerede gjettet to ganger:</p>
        <div class="ordle">${guesses
          .map((g) => `<div>${[...g.word].map((ch, i) => tile(ch, g.result[i])).join('')}</div>`)
          .join('')}</div>
        <p class="muted">🟩 riktig plass · 🟨 med, men feil plass · ⬛ ikke med</p>
        <details class="tool" open><summary>📃 Ordlista (${wordList.length} ord)</summary>
          <ul class="wordlist">${wordList.map((w) => `<li><button type="button" aria-pressed="false">${w}</button></li>`).join('')}</ul>
          <p class="muted">Trykk på et ord for å stryke det.</p>
        </details>
        <p><strong>Hvilket ord er det hemmelige?</strong></p>`;
      el.querySelectorAll('.wordlist button').forEach((b) =>
        b.addEventListener('click', () => b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'))),
      );
    },
  },
  anagram: {
    label: 'Ordet fra forbokstavene',
    render(el) {
      el.innerHTML = `
        <p>Setteren i trykkeriet har mistet bokstavkassen i gulvet, og seks juleord ble satt sammen helt feil.</p>
        <ol class="anagrams">${anagrams
          .map((a) => `<li><b>${a.letters}</b> <span class="muted">– ${a.clue}</span></li>`)
          .join('')}</ol>
        <p><strong>Finn ordene og les forbokstavene ovenfra og ned.</strong></p>`;
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>Gåtesida er løst! 📰</h2>
      <p>Dere sender inn løsningen og vinner hovedpremien i julenummerets konkurranse: et helt års abonnement på
      Nordpolen Tidende. Gratulerer (tror vi)!</p>`;
  },
});
