import { startRoom } from '../js/engine.js';
import { activateCopy, codeBox } from '../js/ui.js';
import { lock1, lock2, lock3, lock4, room } from './data.js';
import { big, gcd, inv, isqrt, pow, rot, tilTall, tilTekst } from './hvelv.js';

// ---------- Konsollverktøy ----------
window.hvelv = {
  pow,
  inv,
  gcd,
  isqrt,
  rot,
  tilTekst,
  tilTall,
  n3: big(lock3.n),
  c3: big(lock3.c),
  n4: big(lock4.n),
  c4: big(lock4.c),
};
console.log(
  '%c🗝️ HVELV-VERKTØY%c\n' +
    '  hvelv.pow(a, b, m)  → a^b mod m\n' +
    '  hvelv.inv(a, m)     → a⁻¹ mod m\n' +
    '  hvelv.gcd(a, b)     → største felles divisor\n' +
    '  hvelv.isqrt(n)      → heltallsdelen av √n\n' +
    '  hvelv.rot(n, k)     → heltallsdelen av k-te rot\n' +
    '  hvelv.tilTekst(m)   → tall til tekst\n' +
    '  hvelv.tilTall(t)    → tekst til tall\n' +
    '  hvelv.n3, hvelv.c3, hvelv.n4, hvelv.c4 → tallene fra lås 3 og 4 (BigInt – skriv 1n, ikke 1)',
  'color:#c9a54a;font-weight:bold;font-size:14px',
  'color:#a8a8b8',
);

// ---------- Kalkulator ----------
const OPS = {
  pow: { label: 'a^b mod m', fields: 'abm', run: (a, b, m) => pow(a, b, m) },
  inv: { label: 'a⁻¹ mod m', fields: 'am', run: (a, _b, m) => inv(a, m) },
  mul: { label: 'a × b', fields: 'ab', run: (a, b) => big(a) * big(b) },
  sub: { label: 'a − b', fields: 'ab', run: (a, b) => big(a) - big(b) },
  add: { label: 'a + b', fields: 'ab', run: (a, b) => big(a) + big(b) },
  div: {
    label: 'a ÷ b (heltall og rest)',
    fields: 'ab',
    run: (a, b) => {
      [a, b] = [big(a), big(b)];
      if (b === 0n) throw new Error('Kan ikke dele på 0');
      return `${a / b}  (rest ${a % b})`;
    },
  },
  gcd: { label: 'gcd(a, b)', fields: 'ab', run: (a, b) => gcd(a, b) },
  rot: {
    label: 'b-te rot av a',
    fields: 'ab',
    run: (a, b) => {
      const r = rot(a, b);
      return `${r}  ${r ** big(b) === big(a) ? '(eksakt ✓)' : '(ikke eksakt – avrundet ned)'}`;
    },
  },
  tekst: { label: 'tall → tekst (a)', fields: 'a', run: (a) => tilTekst(a) },
  tall: { label: 'tekst → tall (a)', fields: 'a', run: (a) => tilTall(a) },
};

const calculator = () => `
  <details class="tool calc" open>
    <summary>🧮 Hvelvkalkulatoren (regner med vilkårlig store tall)</summary>
    <form class="calc-form">
      <label>Regneart
        <select name="op">${Object.entries(OPS)
          .map(([k, o]) => `<option value="${k}">${o.label}</option>`)
          .join('')}</select>
      </label>
      <label data-f="a">a <textarea name="a" rows="1" spellcheck="false" autocomplete="off"></textarea></label>
      <label data-f="b">b <textarea name="b" rows="1" spellcheck="false" autocomplete="off"></textarea></label>
      <label data-f="m">m <textarea name="m" rows="1" spellcheck="false" autocomplete="off"></textarea></label>
      <button type="submit" class="btn">Regn ut</button>
      <output class="calc-out" aria-live="polite"></output>
    </form>
  </details>`;

function activateCalculator(el) {
  const form = el.querySelector('.calc-form');
  if (!form) return;
  const sync = () => {
    const f = OPS[form.op.value].fields;
    form.querySelectorAll('[data-f]').forEach((l) => (l.hidden = !f.includes(l.dataset.f)));
  };
  form.op.addEventListener('change', sync);
  sync();
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const out = form.querySelector('.calc-out');
    const op = OPS[form.op.value];
    try {
      const v = (name) => (op.fields.includes(name) ? form[name].value.trim() : '0');
      const raw = form.op.value === 'tall' ? form.a.value : v('a');
      out.textContent = String(op.run(raw, v('b'), v('m')));
      out.classList.remove('err');
    } catch (err) {
      out.textContent = err instanceof Error ? err.message.replace(/^Cannot convert .*/, 'Ugyldig tall') : 'Feil';
      out.classList.add('err');
    }
  });
}

const cheatSheet = (open = false) => `
  <details class="tool cheat"${open ? ' open' : ''}>
    <summary>📜 RSA-jukselapp</summary>
    <ol>
      <li>Velg to primtall <b>p</b> og <b>q</b>. Da er <b>n = p · q</b>.</li>
      <li>Regn ut <b>φ = (p − 1) · (q − 1)</b>.</li>
      <li>Den offentlige eksponenten <b>e</b> er gitt. Den private er <b>d = e⁻¹ mod φ</b>, altså tallet der e · d gir rest 1 delt på φ.</li>
      <li>Kryptering: <b>c = m<sup>e</sup> mod n</b>. Dekryptering: <b>m = c<sup>d</sup> mod n</b>.</li>
      <li>Den offentlige nøkkelen er (n, e). Alt annet er hemmelig – hvis noen finner p og q, er alt avslørt.</li>
    </ol>
  </details>`;

const vals = (pairs) =>
  `<dl class="vals">${pairs
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${codeBox(String(v))}</dd></div>`)
    .join('')}</dl>`;

const tools = (solved, open = false) => (solved ? '' : cheatSheet(open) + calculator());

const renderers = {
  privat: {
    label: 'Den private eksponenten d',
    placeholder: 'Et tall',
    render(el, { solved }) {
      el.innerHTML = `
        <p>Den første låsen er en øvelse Grinchen lagde for seg selv – med bitte små primtall. Klarer dere å lage
        den private nøkkelen?</p>
        ${vals([
          ['p', lock1.p],
          ['q', lock1.q],
          ['e', lock1.e],
        ])}
        ${tools(solved, true)}
        <p><strong>Hva er d?</strong></p>`;
      activateCopy(el);
      activateCalculator(el);
    },
  },
  bokstaver: {
    label: 'Det dekrypterte ordet',
    render(el, { solved }) {
      el.innerHTML = `
        <p>Lappen på lås 2 er kryptert én bokstav om gangen (A = 1, B = 2, … Z = 26). Denne gangen får dere bare den
        offentlige nøkkelen – men n er farlig liten.</p>
        ${vals([
          ['n', lock2.n],
          ['e', lock2.e],
          ['c (8 bokstaver)', lock2.c.join('  ')],
        ])}
        ${tools(solved)}
        <p><strong>Hvilket ord står på lappen?</strong></p>`;
      activateCopy(el);
      activateCalculator(el);
    },
  },
  kuberot: {
    label: 'Den hemmelige meldingen',
    render(el, { solved }) {
      el.innerHTML = `
        <p>Lærdom fra lås 2: Grinchen bruker nå et ordentlig stort n med 512 bit. Men for å spare strøm har han valgt den
        minste mulige eksponenten, e = 3, og ingen <em>padding</em>. Meldingen er gjort om til et tall og kryptert direkte.</p>
        ${vals([
          ['n', lock3.n],
          ['e', lock3.e],
          ['c', lock3.c],
        ])}
        ${tools(solved)}
        <p><strong>Hva er meldingen?</strong></p>`;
      activateCopy(el);
      activateCalculator(el);
    },
  },
  fermat: {
    label: 'Den siste meldingen',
    render(el, { solved }) {
      el.innerHTML = `
        <p>Den siste låsen bruker e = 65537 som proffene. Men Grinchen var lat da han valgte primtallene: han fant ett
        stort primtall p, og lette bare et lite stykke videre etter q. Med tall på 20 sifre er en avstand på
        omtrent en million <em>ingenting</em>.</p>
        ${vals([
          ['n', lock4.n],
          ['e', lock4.e],
          ['c', lock4.c],
        ])}
        ${tools(solved)}
        <p><strong>Hva er meldingen?</strong></p>`;
      activateCopy(el);
      activateCalculator(el);
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>Hvelvet er åpent! 🎁</h2>
      <p>Små primtall, liten eksponent og naboprimtall – Grinchen gjorde alle de klassiske feilene, og dere fant dem.
      Alle de stjålne gavene er tilbake under treet. Ekte RSA bruker primtall med hundrevis av sifre, tilfeldig avstand
      og padding – nå vet dere hvorfor.</p>`;
  },
});
