import { escapeHtml, startRoom } from '../js/engine.js';
import {
  calendarLayout,
  calendarLetters,
  files,
  room,
  superpasswordCode,
  vigenereCiphertext,
  workshop,
  xorDecrypt,
} from './data.js';

// ---------- Grinch-konsollen (lås 2) ----------

const style = {
  title: 'color:#39ff7a;font-weight:bold;font-size:14px',
  text: 'color:#c8f7d2',
  err: 'color:#ff4f5e;font-weight:bold',
  dim: 'color:#74b585',
};

let installed = false;
function installGrinchConsole() {
  if (installed) return;
  installed = true;
  const grinch = {
    help() {
      console.log(
        '%cGRINCH-BAKDØR v0.9%c\n' +
          '  grinch.help()                → denne hjelpen\n' +
          '  grinch.ls()                  → list filer\n' +
          "  grinch.cat('fil')            → vis innholdet i en fil\n" +
          "  grinch.decrypt('fil', nøkkel) → dekrypter en .enc-fil med en numerisk nøkkel",
        style.title,
        style.text,
      );
    },
    ls() {
      console.log('%c' + Object.keys(files).join('    '), style.text);
    },
    cat(name) {
      if (!(name in files)) return console.log(`%cFinner ikke filen «${name}». Prøv grinch.ls()`, style.err);
      if (name.endsWith('.enc'))
        return console.log('%c[binærfil – bruk grinch.decrypt()]%c\n' + files[name], style.err, style.dim);
      console.log('%c' + files[name], style.text);
    },
    decrypt(name, key) {
      if (!(name in files)) return console.log(`%cFinner ikke filen «${name}».`, style.err);
      if (!name.endsWith('.enc')) return console.log('%cDen filen er ikke kryptert.', style.err);
      if (key === undefined || Number.isNaN(Number(key)))
        return console.log("%cBruk: grinch.decrypt('hemmelig.enc', 12345)", style.err);
      console.log('%c' + xorDecrypt(files[name], Number(key)), style.text);
    },
    toString: () => 'Grinchens bakdør – prøv grinch.help()',
  };
  Object.defineProperty(window, 'grinch', { value: Object.freeze(grinch), configurable: false });
  console.log('%c🟢 Grinch-bakdør oppdaget. Skriv grinch.help() for å komme i gang.', style.title);
}

console.log(
  '%cHei, nysgjerrigper! 👀%c Her er det ingenting å finne … ennå.',
  'color:#ff4f5e;font-size:16px;font-weight:bold',
  'color:#c8f7d2',
);

// ---------- Renderere per lås ----------

const renderers = {
  kilde: {
    label: 'Passord',
    placeholder: 'Grinchens passord',
    render(el) {
      el.innerHTML = `
        <div class="screen"><span class="red">██ ACCESS DENIED ██</span>

NISSE-GAVESERVER v24.12
Status:  <span class="red">KOMPROMITTERT</span>
Eier:    Grinchen 😈

Skriv inn administratorpassordet for å fortsette<span class="blink">_</span></div>
        <p>Grinchen er slurvete. Han delte passordet sitt i tre fragmenter og gjemte dem
        <em>rett her på denne siden</em> – men ingen av dem kan sees med det blotte øye.</p>`;
    },
  },
  konsoll: {
    label: 'Passordet fra den dekrypterte filen',
    render(el) {
      el.innerHTML = `
        <div class="screen">root@nisse-server:~$ ./scan --backdoors
[<span class="red">!</span>] Fant ukjent kode lastet inn i nettleseren din
[<span class="red">!</span>] Navn: window.grinch
[<span class="red">!</span>] Inneholder krypterte filer</div>
        <p>Grinchen har plantet en bakdør i nettleseren deres. Åpne utviklerverktøyene
        (<kbd>F12</kbd> eller <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>J</kbd> / <kbd>⌘</kbd>+<kbd>⌥</kbd>+<kbd>J</kbd>),
        gå til fanen <strong>Console</strong> og skriv <code>grinch.help()</code>.</p>
        <p class="muted">På mobil? Da må dere låne en laptop til denne låsen.</p>`;
    },
    activate: installGrinchConsole,
  },
  vigenere: {
    label: 'Kodeordet i den dekrypterte beskjeden',
    render(el) {
      el.innerHTML = `
        <p>I Grinchens filer lå en kryptert melding og et bilde av en adventskalender.
        Klikk på lukene for å åpne dem.</p>
        <pre class="cipher">${vigenereCiphertext}</pre>
        <div class="calendar">
          ${calendarLayout
            .map(
              (n) => `
            <button type="button" class="door" aria-label="Luke ${n}">
              <span class="face">${n}</span>
              <span class="inside"><small>${n}</small>${calendarLetters[n - 1]}</span>
            </button>`,
            )
            .join('')}
        </div>
        <p class="muted">Tips: beskjeden dere dekrypterte i forrige lås forteller hvilke luker som teller.</p>`;
      el.querySelectorAll('.door').forEach((d) => d.addEventListener('click', () => d.classList.toggle('open')));
    },
  },
  verksted: {
    label: 'Navnet på den bestukne nissen',
    render(el) {
      const attrs = Object.entries(workshop.attributes);
      el.innerHTML = `
        <p>${workshop.intro}</p>
        <p class="muted">${attrs.map(([k, v]) => `<strong>${k}:</strong> ${v.join(', ')}`).join('<br>')}</p>
        <ol class="clues">${workshop.clues.map((c) => `<li>${c}</li>`).join('')}</ol>
        <p><strong>${workshop.question}</strong></p>
        <details class="grid-help">
          <summary>📝 Kladdetabell (valgfri – lagres ikke)</summary>
          <table>
            <thead><tr><th></th>${[1, 2, 3, 4, 5].map((n) => `<th>Bod ${n}</th>`).join('')}</tr></thead>
            <tbody>
              ${attrs
                .map(
                  ([k, v]) => `<tr><th>${k}</th>${[1, 2, 3, 4, 5]
                    .map(
                      () =>
                        `<td><select aria-label="${k}"><option></option>${v
                          .map((x) => `<option>${x}</option>`)
                          .join('')}</select></td>`,
                    )
                    .join('')}</tr>`,
                )
                .join('')}
            </tbody>
          </table>
        </details>`;
    },
  },
  superpassord: {
    label: 'Superpassordet',
    render(el, { progress }) {
      const known = room.locks.slice(0, 4).map((l) => progress.answers[l.id] ?? '?');
      el.innerHTML = `
        <p>Siste sperre! I Grinchens kildekode fant vi denne linjen. Variabelen <code>svar</code>
        inneholder svarene dere har gitt på de fire første låsene, i rekkefølge.</p>
        <pre>// Grinchens superpassord – genereres fra de andre passordene
${escapeHtml(superpasswordCode)}</pre>
        <p class="muted">Deres svar så langt: ${known.map((a) => `<code>${escapeHtml(a)}</code>`).join(' · ')}</p>`;
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>Serveren er reddet! 🎄</h2>
      <div class="screen">root@nisse-server:~$ whoami
nissen 🎅
root@nisse-server:~$ grinch --uninstall
Fjerner bakdør … ferdig.
Alle 7 842 113 gaver er tilbake på listen. God jul!</div>`;
  },
});
