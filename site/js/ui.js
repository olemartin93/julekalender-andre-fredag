// Små, felles byggeklosser for gåtesidene (rom 4–9).
import { escapeHtml } from './engine.js';

/** Nummerert liste med ledetråder. */
export const clueList = (clues) => `<ol class="clues">${clues.map((c) => `<li>${c}</li>`).join('')}</ol>`;

/**
 * Kladdetabell for logikkgåter: én rad per egenskap, én kolonne per plass,
 * med nedtrekkslister. Lagres ikke – kun til hjelp.
 */
export function scratchTable(attributes, columns, summary = '📝 Kladdetabell (valgfri – lagres ikke)') {
  const rows = Object.entries(attributes);
  return `
    <details class="tool">
      <summary>${summary}</summary>
      <div class="table-scroll">
        <table class="scratch">
          <thead><tr><th></th>${columns.map((c) => `<th>${escapeHtml(c)}</th>`).join('')}</tr></thead>
          <tbody>
            ${rows
              .map(
                ([k, values]) => `<tr><th>${escapeHtml(k)}</th>${columns
                  .map(
                    (c) =>
                      `<td><select aria-label="${escapeHtml(`${k} – ${c}`)}"><option></option>${values
                        .map((v) => `<option>${escapeHtml(v)}</option>`)
                        .join('')}</select></td>`,
                  )
                  .join('')}</tr>`,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </details>`;
}

export const CYBERCHEF = 'https://gchq.github.io/CyberChef/';

/** Kodeblokk med «Kopier»-knapp. Teksten escapes. */
export function codeBox(text, label = 'Kopier') {
  return `<div class="codebox"><pre>${escapeHtml(text)}</pre><button type="button" class="copy" data-copy>${label}</button></div>`;
}

/** Kobler «Kopier»-knappene i et element til utklippstavla. */
export function activateCopy(el) {
  el.querySelectorAll('[data-copy]').forEach((b) =>
    b.addEventListener('click', async () => {
      const text = b.previousElementSibling.textContent;
      try {
        await navigator.clipboard.writeText(text);
        b.textContent = 'Kopiert ✓';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(b.previousElementSibling);
        getSelection().removeAllRanges();
        getSelection().addRange(range);
        b.textContent = 'Markert – trykk Ctrl+C';
      }
      setTimeout(() => (b.textContent = 'Kopier'), 2000);
    }),
  );
}

/** Lenke til CyberChef som åpnes i ny fane. */
export const chefLink = (text = 'Åpne CyberChef') =>
  `<a class="chef-link" href="${CYBERCHEF}" target="_blank" rel="noopener">🧑‍🍳 ${text} ↗</a>`;
