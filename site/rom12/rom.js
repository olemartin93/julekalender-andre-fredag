import { startRoom } from '../js/engine.js';
import { activateCopy, chefLink, codeBox } from '../js/ui.js';
import { attachmentLines, gzipLines, room, xorHex } from './data.js';

const mail = ({ from, to, subject, date, body }) => `
  <article class="mail">
    <header>
      <div><b>Fra:</b> ${from}</div>
      <div><b>Til:</b> ${to}</div>
      <div><b>Emne:</b> ${subject}</div>
      <div class="muted"><b>Dato:</b> ${date}</div>
    </header>
    <div class="mail-body">${body}</div>
  </article>`;

const GRINCH = 'grinchen@fjellhula.no';

const renderers = {
  vedlegg: {
    label: 'Passordet til mappa',
    render(el) {
      el.innerHTML = `
        ${mail({
          from: GRINCH,
          to: 'grinchen@fjellhula.no',
          subject: 'Notat til meg selv',
          date: 'Tir, 1 Des 2026 03:12:44 +0100',
          body: `<p>Ikke glem dette!!!</p>
            <div class="attachment">📎 huskeliste.txt</div>`,
        })}
        <p>Under «Vis original» ser dere hvordan vedlegget faktisk ble sendt:</p>
        ${codeBox(
          `Content-Type: text/plain; charset="utf-8"; name="huskeliste.txt"\nContent-Disposition: attachment; filename="huskeliste.txt"\nContent-Transfer-Encoding: base64\n\n${attachmentLines.join('\n')}`,
        )}
        <p>${chefLink()}</p>
        <p><strong>Hva er passordet til den hemmelige mappa?</strong></p>`;
      activateCopy(el);
    },
  },
  gzip: {
    label: 'Kodeordet for fase 3',
    render(el) {
      el.innerHTML = `
        ${mail({
          from: GRINCH,
          to: 'max.hunden@fjellhula.no',
          subject: 'SV: Planen?',
          date: 'Ons, 9 Des 2026 23:58:01 +0100',
          body: `<p>Max! Her er planen. Den er pakket sammen så ingen nisser forstår den. Voff deg.</p>
            <div class="attachment">📎 plan.txt.gz</div>`,
        })}
        <p>Vedlegget i råformat:</p>
        ${codeBox(gzipLines.join('\n'))}
        <p><strong>Hva er kodeordet for fase 3?</strong></p>`;
      activateCopy(el);
    },
  },
  xor: {
    label: 'Møtestedet',
    render(el) {
      el.innerHTML = `
        ${mail({
          from: GRINCH,
          to: 'alle-troll@fjellhula.no',
          subject: 'TOPP HEMMELIG',
          date: 'Lør, 12 Des 2026 00:00:24 +0100',
          body: `<p>Meldingen under er XOR-kryptert med én enkelt byte. Nøkkelen er <em>dagen for julaften</em> –
            den glemmer ingen, ikke engang et troll. Ikke svar på denne e-posten.</p>`,
        })}
        ${codeBox(xorHex)}
        <p><strong>Hvor skal trollene møtes?</strong></p>`;
      activateCopy(el);
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>Innboksen er tømt! 📭</h2>
      <p>Nissenes sikkerhetsteam vet nå hvor og når Grinchen slår til. Trollene får besøk av et uventet
      velkomstkomité – med varm kakao og et strengt blikk.</p>`;
  },
});
