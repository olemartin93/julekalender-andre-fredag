import { startRoom } from '../js/engine.js';
import { activateCopy, chefLink, codeBox } from '../js/ui.js';
import { blankLetter, loginLog, paintColors, room } from './data.js';

const renderers = {
  farger: {
    label: 'Koden i fargene',
    render(el) {
      el.innerHTML = `
        <p>Inntrengeren har malt seks spann i det som ser ut som helt tilfeldige gråtoner. Men IT-nisser vet at
        farger på en nettside bare er tall.</p>
        <div class="paint">${paintColors
          .map((c, i) => `<div class="bucket"><div class="can" style="background:${c}"></div><span>Spann ${i + 1}</span></div>`)
          .join('')}</div>
        <p>${chefLink()}</p>
        <p><strong>Hva er koden?</strong></p>`;
    },
  },
  blank: {
    label: 'Koden i brevet',
    render(el) {
      el.innerHTML = `
        <p>I skriveren lå et julebrev fra IT-nissen. Det ser helt vanlig ut, men fila var mye større enn den burde være.
        Noe gjemmer seg i det tomme rommet.</p>
        <div class="letter">${codeBox(blankLetter)}</div>
        <p class="muted">Tips: «Kopier» tar med alt – også det dere ikke ser.</p>
        <p><strong>Hva er koden?</strong></p>`;
      activateCopy(el);
    },
  },
  logg: {
    label: 'Brukernavnet',
    render(el) {
      const lines = loginLog.map(([t, u]) => `${t}  LOGIN  bruker=${u}`).join('\n');
      el.innerHTML = `
        <p>Serveren logger hver innlogging med et tidsstempel. Inntrengeren slo til <strong>natt til julaften</strong>,
        mellom kl. 00:00 og 06:00 (UTC) den 24. desember 2026.</p>
        ${codeBox(lines)}
        <p><strong>Hvilken bruker logget inn da?</strong></p>`;
      activateCopy(el);
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>Inntrengeren er tatt! 🖥️</h2>
      <p>Den skyldige nissen har fått brukeren sin sperret og må nøye seg med papir og blyant resten av desember. IT-avdelingen
      byr på pepperkaker – og nye passord til alle.</p>`;
  },
});
