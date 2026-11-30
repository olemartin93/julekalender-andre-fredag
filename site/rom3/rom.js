import { escapeHtml, startRoom } from '../js/engine.js';
import { cipherWords, lappQuestion, machineReport, room, statements, suspects, tornKey } from './data.js';

const AVATARS = { Bjelle: '🔔', Kanel: '🍂', Mistel: '🌿', Pepper: '🌶️', Snø: '❄️' };

async function loadLog() {
  // Loggen hentes, men vises aldri. Den er synlig i utviklerverktøyenes Nettverk-fane.
  const res = await fetch('data/dorlogg.json', { cache: 'no-store' });
  const data = await res.json();
  return data.hendelser.length;
}

const renderers = {
  vitner: {
    label: 'Hvem lyver? Skriv navnet/navnene',
    placeholder: 'F.eks. «Bjelle og Snø»',
    render(el) {
      el.innerHTML = `
        <p>Fem nisser jobbet i verkstedet den kvelden. Alle ble avhørt. Erfaring viser at verkstednisser er
        sta: <strong>hver nisse snakker enten alltid sant, eller lyver alltid</strong>.</p>
        <div class="statements">
          ${statements
            .map(
              ([who, what]) => `
            <div class="statement"><span class="avatar">${AVATARS[who]}</span>
              <div><strong>${who}</strong><q>${what}</q></div></div>`,
            )
            .join('')}
        </div>
        <p><strong>Hvilke(n) av nissene lyver?</strong> <span class="muted">(${suspects.join(', ')})</span></p>`;
    },
  },
  dorlogg: {
    label: 'Klokkeslett (TT:MM)',
    placeholder: 'TT:MM',
    render(el) {
      el.innerHTML = `
        <div class="paper">${machineReport.map(escapeHtml).join('\n')}</div>
        <p>Teknikerne mener at <strong>sabotøren må være en av løgnerne</strong> fra avhøret. Alle dører
        i verkstedet har kortleser, og dørloggen fra natten ble hentet fra serveren …</p>
        <div class="broken" aria-live="polite">
          <div class="err">⚠ ERROR 0xNISSE</div>
          <div data-status>Kobler til dørlogg-serveren …</div>
        </div>
        <p><button type="button" class="btn ghost" data-retry>🔄 Koble til skjermen igjen</button></p>
        <p><strong>Når gikk sabotøren inn i Pakkesalen for å utføre sabotasjen?</strong></p>`;
      const status = el.querySelector('[data-status]');
      const go = async () => {
        status.textContent = 'Kobler til dørlogg-serveren …';
        try {
          const n = await loadLog();
          status.textContent = `Mottok ${n} hendelser fra dorlogg.json, men skjermdriveren krasjet. Data er lastet ned, men kan ikke vises.`;
        } catch {
          status.textContent = 'Klarte ikke å hente loggen. Last siden på nytt.';
        }
      };
      el.querySelector('[data-retry]').addEventListener('click', go);
      go();
    },
  },
  lapp: {
    label: 'Gjenstanden',
    render(el) {
      const symbols = [...new Set(cipherWords.flatMap((w) => [...w.replace(/\./g, '')]))];
      el.innerHTML = `
        <p>Nå vet dere hvem sabotøren er. I skapet til nissen fant vi en sammenkrøllet lapp skrevet med
        juleemojier – og en avrevet bit av kodenøkkelen.</p>
        <div class="note">${cipherWords.map((w) => `<span class="word">${w}</span>`).join('')}</div>
        <div class="torn">${tornKey.map(([s, l]) => `<span>${s} = ${l}</span>`).join('')}</div>
        <p><strong>${lappQuestion}</strong></p>
        <details class="decoder">
          <summary>🔍 Dekoder-verktøy</summary>
          <p class="muted">Skriv inn bokstaven dere tror hvert symbol står for.</p>
          <div class="decoder-grid">
            ${symbols
              .map(
                (s, i) =>
                  `<label>${s}<input maxlength="1" data-sym="${i}" aria-label="Bokstav for ${s}"></label>`,
              )
              .join('')}
          </div>
          <div class="preview"></div>
        </details>`;
      const preview = el.querySelector('.preview');
      const inputs = [...el.querySelectorAll('[data-sym]')];
      const update = () => {
        const map = new Map(symbols.map((s, i) => [s, inputs[i].value.toUpperCase() || '_']));
        preview.textContent = cipherWords.map((w) => [...w].map((c) => map.get(c) ?? c).join('')).join(' ');
      };
      inputs.forEach((i) => i.addEventListener('input', update));
      update();
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>Saken er løst! 🕵️</h2>
      <p>Pepper har tilstått: Grinchen lovet en livstids forsyning med pepperkaker mot at båndet
      ble stoppet. Magneten er fjernet, båndet går igjen, og Pepper er satt til å vaske opp
      grøtgryter resten av desember.</p>`;
  },
});
