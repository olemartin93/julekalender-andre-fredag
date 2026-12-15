import { startRoom } from '../js/engine.js';
import { activateCopy, chefLink, clueList, codeBox } from '../js/ui.js';
import { messages, room, rotorClues } from './data.js';

const codebook = (settings) => `
  <table class="codebook">
    <caption>KODEBOK · REFLEKTOR B · 3 ROTORER</caption>
    ${settings.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}
  </table>`;

const lamps = `<div class="lampboard" aria-hidden="true">${['QWERTZUIO', 'ASDFGHJK', 'PYXCVBNML']
  .map((r) => `<div>${[...r].map((c) => `<span>${c}</span>`).join('')}</div>`)
  .join('')}</div>`;

const renderers = {
  maskin: {
    label: 'Dagens kodeord',
    render(el) {
      el.innerHTML = `
        ${lamps}
        <p>Ved siden av maskinen ligger kodeboka med dagens innstillinger – og en kryptert melding.</p>
        ${codebook(messages.maskin.settings)}
        ${codeBox(messages.maskin.ciphertext)}
        <p>${chefLink()} – operasjonen heter «Enigma».</p>
        <p><strong>Hva er dagens kodeord?</strong></p>`;
      activateCopy(el);
    },
  },
  start: {
    label: 'Kodeordet i melding 2',
    render(el) {
      el.innerHTML = `
        <p>Neste melding er sendt med de samme innstillingene – men noen har sølt kakao over kodeboka, og
        startposisjonen til den høyre rotoren kan ikke leses.</p>
        ${codebook(messages.start.settings)}
        ${codeBox(messages.start.ciphertext)}
        <p><strong>Hva er kodeordet?</strong></p>`;
      activateCopy(el);
    },
  },
  stecker: {
    label: 'Kodeordet i melding 3',
    render(el) {
      el.innerHTML = `
        <p>Grinchen ble nervøs og byttet alt. Kablene i plugboardet (steckerbrettet) noterte han som tall, «så ingen
        forstår det».</p>
        ${codebook(messages.stecker.settings)}
        ${codeBox(messages.stecker.ciphertext)}
        <p><strong>Hva er kodeordet?</strong></p>`;
      activateCopy(el);
    },
  },
  rotorer: {
    label: 'Det siste kodeordet',
    render(el) {
      el.innerHTML = `
        <p>Den siste meldingen. Ring, start og kabler står i kodeboka, men rotorene har Grinchen bare beskrevet med en
        lapp i esken:</p>
        ${clueList(rotorClues)}
        ${codebook(messages.rotorer.settings)}
        ${codeBox(messages.rotorer.ciphertext)}
        <p><strong>Hva er det siste kodeordet?</strong></p>`;
      activateCopy(el);
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>Enigma knekt! ⚙️</h2>
      <p>Alan Turing ville vært stolt. Grinchens maskin er pakket ned og sendt til museet på Nordpolen, og alle
      meldingene hans kan nå leses av hvem som helst.</p>`;
  },
});
