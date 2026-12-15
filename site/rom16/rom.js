import { startRoom } from '../js/engine.js';
import { activateCopy, codeBox } from '../js/ui.js';
import { hotlineWord, keyboardRows, keypad, mittenText, room, smsDigits } from './data.js';

const phone = (screen) => `
  <div class="phone">
    <div class="screen">${screen}</div>
    <div class="keys">${keypad
      .map(([k, l]) => `<span><b>${k}</b><small>${l || '&nbsp;'}</small></span>`)
      .join('')}</div>
  </div>`;

const renderers = {
  sms: {
    label: 'Koden i SMS-en',
    render(el) {
      el.innerHTML = `
        <p>Nissen skriver SMS slik han alltid har gjort: ved å trykke flere ganger på samme tast. Men mobilen viser bare
        tastetrykkene!</p>
        ${phone(`<small>1 ny melding · Fra: NISSEN</small><p>${smsDigits}</p>`)}
        ${codeBox(smsDigits)}
        <p><strong>Hva er koden?</strong></p>`;
      activateCopy(el);
    },
  },
  nummer: {
    label: 'Telefonnummeret',
    placeholder: '8 sifre',
    render(el) {
      el.innerHTML = `
        <p>På baksiden av mobilen står det med tusj:</p>
        <div class="sticker">☎️ Nissens hotline: <b>${hotlineWord}</b></div>
        <p>Firmaer har lenge laget telefonnumre av ord, fordi ord er lettere å huske. Bokstavene står på tastene.</p>
        ${phone('<small>Tast nummer …</small><p class="cursor">_</p>')}
        <p><strong>Hvilket nummer må dere ringe?</strong></p>`;
    },
  },
  tastatur: {
    label: 'Koden fra nissen',
    render(el) {
      el.innerHTML = `
        <p>Nissen har gått over til PC. Men han skrev denne e-posten med de nye, tjukke vottene sine på –
        og hver gang han skulle trykke på en tast, traff han tasten <em>rett til høyre</em>.</p>
        ${codeBox(mittenText)}
        <div class="kb" aria-label="Norsk tastatur">${keyboardRows
          .map((r, i) => `<div style="margin-left:calc(var(--k) * ${i * 0.55})">${[...r].map((c) => `<span>${c}</span>`).join('')}</div>`)
          .join('')}</div>
        <p><strong>Hva er koden?</strong></p>`;
      activateCopy(el);
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>Melding mottatt! 📱</h2>
      <p>Nissen er imponert: dere kan multitap, telefonord og vottetastatur. Han har bestemt seg for å beholde
      knappemobilen ett år til – batteriet varer jo i tre uker.</p>`;
  },
});
