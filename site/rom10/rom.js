import { startRoom } from '../js/engine.js';
import { activateCopy, chefLink, codeBox } from '../js/ui.js';
import { cardBase64, labelHex, room, stampRot13 } from './data.js';

const renderers = {
  julekort: {
    label: 'Koden til pakkelappen',
    render(el) {
      el.innerHTML = `
        <div class="postcard">
          <div class="pc-front" aria-hidden="true">🎄<span>God jul!</span></div>
          <div class="pc-back">
            <p class="muted">Fra: it-nissene@nordpolen.no<br>Emne: =?utf-8?B?R29kIGp1bCE=?=</p>
            <p>Teksten på kortet så slik ut da den kom fram:</p>
          </div>
        </div>
        ${codeBox(cardBase64)}
        <p>${chefLink()} – lim inn teksten under «Input» og finn den riktige oppskriften.</p>
        <p><strong>Hva er koden til pakkelappen?</strong></p>`;
      activateCopy(el);
    },
  },
  pakkelapp: {
    label: 'Hva ligger i pakken?',
    render(el) {
      el.innerHTML = `
        <p>Pakken som fulgte med kortet har en lapp fra pakkemaskinen. Maskinen skriver bare i sitt eget morsmål:</p>
        <div class="tag-label">
          <span class="hole" aria-hidden="true"></span>
          ${codeBox(labelHex)}
        </div>
        <p><strong>Hvilken gjenstand ligger i pakken? Svar med ett ord.</strong></p>`;
      activateCopy(el);
    },
  },
  gaate: {
    label: 'Svaret på gåten',
    render(el) {
      el.innerHTML = `
        <p>Under frimerket på pakken er det skrevet noe med bitteliten skrift. Det ser nesten norsk ut … men bare nesten.</p>
        <div class="stamp-note">${codeBox(stampRot13)}</div>
        <p><strong>Hva er svaret på gåten?</strong></p>`;
      activateCopy(el);
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>Kortet er lest! 💌</h2>
      <p>Base64, heks og ROT13 – dere har knekt tre klassiske kodinger. IT-nissene sender varme julehilsener
      og lover å bruke vanlig tekst neste år. (Det lover de hvert år.)</p>`;
  },
});
