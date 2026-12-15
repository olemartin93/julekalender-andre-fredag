import { startRoom } from '../js/engine.js';
import { activateCopy, chefLink, codeBox } from '../js/ui.js';
import { affineCipher, dishes, onionLines, passwordHash, room, token } from './data.js';

// Adgangskortet ligger som en cookie – akkurat som på ekte nettsider.
document.cookie = `nisse_token=${token}; SameSite=Lax; max-age=2592000`;

// Konsollhjelper for hashlåsen.
async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(text)));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
window.lab = { sha256, retter: [...dishes], hash: passwordHash };
console.log(
  '%c🧪 KRYPTOLAB%c\n  lab.sha256("tekst") → SHA-256 (hex) – husk await\n  lab.retter          → ordlista\n  lab.hash            → hashen dere skal knekke',
  'color:#2df5a3;font-weight:bold;font-size:14px',
  'color:#86c4a9',
);

const renderers = {
  jwt: {
    label: 'Det hemmelige ordet på kortet',
    render(el) {
      el.innerHTML = `
        <div class="scanner">
          <div class="scan-light" aria-hidden="true"></div>
          <p><b>KORTLESER</b><br>Adgangskort funnet: <code>nisse_token</code><br>Status: <span class="red">LÅST – oppgi hemmelig ord</span></p>
        </div>
        <p>Grinchen har lagt igjen sitt eget adgangskort i nettleseren deres. Det er ikke kryptert – bare kodet.
        Finn kortet og les hva som står på det.</p>
        <details class="tool reveal">
          <summary>📱 Jeg finner ikke cookien (f.eks. på mobil)</summary>
          ${codeBox(token)}
        </details>
        <p>${chefLink()}</p>`;
      activateCopy(el);
    },
  },
  lok: {
    label: 'Kodeordet i kjernen',
    render(el) {
      el.innerHTML = `
        <p>Grinchen tror at mer koding er det samme som sikkerhet. Han har pakket inn en beskjed i fem lag, som en løk 🧅.
        Skrell lag for lag til dere finner kjernen.</p>
        ${codeBox(onionLines.join('\n'))}
        <p><strong>Hva er kodeordet?</strong></p>`;
      activateCopy(el);
    },
  },
  affin: {
    label: 'Det nye passordet',
    render(el) {
      el.innerHTML = `
        <p>Et papir i papirkurven. Grinchen har brukt et <em>affint chiffer</em>: hver bokstav x (A=0, B=1, … Z=25)
        blir til <code>(a·x + b) mod 26</code>. Nøklene a og b er ukjente – men Grinchen avslutter <em>alle</em>
        meldinger med «HILSEN GRINCHEN».</p>
        <div class="paper">${codeBox(affineCipher)}</div>
        <details class="tool">
          <summary>📐 Tabell: bokstav → tall</summary>
          <div class="table-scroll"><table class="alpha"><tr>${[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ']
            .map((c) => `<th>${c}</th>`)
            .join('')}</tr><tr>${[...Array(26).keys()].map((i) => `<td>${i}</td>`).join('')}</tr></table></div>
        </details>
        <p><strong>Hvilket passord skal brukes?</strong></p>`;
      activateCopy(el);
    },
  },
  hash: {
    label: 'Passordet',
    placeholder: 'f.eks. ribbe07',
    render(el) {
      el.innerHTML = `
        <p>Til slutt: Grinchens passord til selve labdøra. Vi har bare SHA-256-hashen:</p>
        ${codeBox(passwordHash)}
        <p>Vi vet at Grinchen alltid lager passord slik: <b>en julerett med små bokstaver</b> + <b>en dato i desember
        før julaften, med to sifre</b> (01–24). For eksempel <code>ribbe07</code>. Han spiser bare disse rettene:</p>
        <ul class="dishes">${dishes.map((d) => `<li>${d}</li>`).join('')}</ul>
        <p>Dere kan sjekke enkeltpassord med «SHA2» (256) i CyberChef – men å prøve alle for hånd tar en evighet.
        Kryptolaben har et verktøy i nettleserkonsollen (F12 → Console): <code>lab.sha256("ribbe07")</code>.</p>
        <p><strong>Hva er passordet?</strong></p>`;
      activateCopy(el);
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>Laben er deres! 🧪</h2>
      <p>JWT, lag på lag med koding, et chiffer fra antikken og en hash knekt med rå kraft. Nissens IT-sjef vil ansette
      dere på flekken – og Grinchen må finne seg en ny hobby.</p>`;
  },
});
