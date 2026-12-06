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
