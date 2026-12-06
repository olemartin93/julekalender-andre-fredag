import { startRoom } from '../js/engine.js';
import { clueList, scratchTable } from '../js/ui.js';
import { codeClues, codeLength, recipe, room, town } from './data.js';

const FEEDBACK = {
  '1,0': 'Ett siffer er riktig og står på riktig plass.',
  '0,1': 'Ett siffer er riktig, men står på feil plass.',
  '0,2': 'To sifre er riktige, men begge står på feil plass.',
  '0,0': 'Ingen av sifrene er riktige.',
};

const HOUSE_COUNT = town.attributes.Baker.length;

const renderers = {
  kakeboks: {
    label: 'Koden til kakeboksen',
    placeholder: `${codeLength} sifre`,
    render(el) {
      el.innerHTML = `
        <p>Den store kakeboksen med alle ferdigbakte pepperkaker har en kodelås med <strong>${codeLength} ulike sifre</strong>.
        Tobias prøvde seg selv før han dro, og låsen viste et lite lys for hvert forsøk. Han skrev ned alt på en lapp:</p>
        <div class="tries">
          ${codeClues
            .map(
              (c) => `
            <div class="try">
              <span class="digits">${[...c.guess].map((d) => `<b>${d}</b>`).join('')}</span>
              <span>${FEEDBACK[`${c.exact},${c.near}`]}</span>
            </div>`,
            )
            .join('')}
        </div>
        <p><strong>Hva er koden?</strong></p>`;
    },
  },
  oppskrift: {
    label: 'Tallet som mangler',
    placeholder: 'Et tall',
    render(el) {
      el.innerHTML = `
        <p>Inne i kakeboksen lå oppskriftsboka. Men Tobias har «kryptert» den viktigste siden med kaker og godteri.
        Hver figur står for et tall, og samme figur betyr alltid samme tall.</p>
        <div class="recipe-card">
          ${recipe
            .map(
              ([left, right]) =>
                `<div class="eq"><span>${left}</span><span>=</span><span class="${right === '?' ? 'q' : ''}">${right}</span></div>`,
            )
            .join('')}
        </div>
        <p><strong>Hvilket tall skal stå der spørsmålstegnet er?</strong></p>`;
    },
  },
  pepperkakebyen: {
    label: 'Forbokstavene til bakerne, fra venstre mot høyre',
    placeholder: 'F.eks. ABCD',
    render(el) {
      el.innerHTML = `
        <p>Fire nisser har bakt hvert sitt pepperkakehus til vinduet i bakeriet. Husene står på rad, nummerert
        1–4 fra venstre. Hvert hus har sin egen glasurfarge på taket og sin egen pynt. Men hvem bakte hva?</p>
        <div class="houses" aria-hidden="true">
          ${Array.from({ length: HOUSE_COUNT }, (_, i) => `<div class="house"><span>🏠</span><small>Hus ${i + 1}</small></div>`).join('')}
        </div>
        <p class="muted">${Object.entries(town.attributes)
          .map(([k, v]) => `<strong>${k}:</strong> ${v.join(', ')}`)
          .join('<br>')}</p>
        ${clueList(town.clues)}
        <p><strong>Skriv forbokstavene til bakerne i rekkefølge fra hus 1 til hus 4.</strong></p>
        ${scratchTable(town.attributes, Array.from({ length: HOUSE_COUNT }, (_, i) => `Hus ${i + 1}`))}`;
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>Bakeriet er åpent! 🍪</h2>
      <p>Kakeboksen er åpen, oppskriften er reddet og pepperkakebyen står klar i vinduet.
      Julemarkedet kan åpne – og dere har fortjent en nystekt kake hver (eller tre).</p>`;
  },
});
