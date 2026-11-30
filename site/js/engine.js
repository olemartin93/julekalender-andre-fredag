// Felles motor for alle rommene: låser, svarsjekk, hint, tidtaker og finale.
import { hashAnswer } from './crypto.js';
import { initGm } from './gm.js';
import { loadProgress, saveProgress } from './storage.js';

export const HINT_PENALTY_MS = 2 * 60 * 1000;

const WRONG_MESSAGES = [
  'Feil! Grinchen humrer i skjegget.',
  'Nei. Langt ifra. (Eller veldig nært? Hvem vet.)',
  'Tilgang nektet. Prøv igjen.',
  'Feil svar – nissen rister på hodet.',
  'Hmm, det stemmer ikke helt.',
];

export const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function formatDuration(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

function hintsUsed(progress) {
  return Object.values(progress.hints).reduce((a, b) => a + b, 0);
}

export function stats(progress) {
  const end = progress.end ?? Date.now();
  const raw = progress.start ? end - progress.start : 0;
  const hints = hintsUsed(progress);
  return { raw, hints, penalty: hints * HINT_PENALTY_MS, total: raw + hints * HINT_PENALTY_MS, wrong: progress.wrong };
}

/** Liten snøfnugg-eksplosjon når en lås åpnes. */
function celebrate(el) {
  const rect = el.getBoundingClientRect();
  for (let i = 0; i < 24; i++) {
    const flake = document.createElement('span');
    flake.className = 'burst';
    flake.textContent = ['❄', '✦', '★', '❅'][i % 4];
    flake.style.left = `${rect.left + rect.width / 2}px`;
    flake.style.top = `${rect.top + 40}px`;
    flake.style.setProperty('--dx', `${(Math.random() - 0.5) * 360}px`);
    flake.style.setProperty('--dy', `${(Math.random() - 0.8) * 260}px`);
    document.body.append(flake);
    setTimeout(() => flake.remove(), 1200);
  }
}

/**
 * Starter et rom.
 * @param {object} opts
 * @param {object} opts.room       – fra romX/data.js
 * @param {Record<string, {render: (el: HTMLElement, ctx: object) => void, activate?: () => void, label?: string, placeholder?: string}>} opts.renderers
 * @param {(el: HTMLElement, s: ReturnType<typeof stats>) => void} opts.finale
 */
export function startRoom({ room, renderers, finale }) {
  initGm();
  let progress = loadProgress(room.id);
  if (!progress.start) {
    progress.start = Date.now();
    saveProgress(room.id, progress);
  }
  const consecutiveWrong = {};

  const root = document.getElementById('locks');
  const timerEl = document.getElementById('timer');

  function tick() {
    if (!timerEl) return;
    const s = stats(progress);
    timerEl.textContent = `⏱ ${formatDuration(s.total)}${s.hints ? ` · ${s.hints} hint` : ''}`;
    timerEl.classList.toggle('done', Boolean(progress.end));
  }
  setInterval(tick, 1000);

  function renderHints(lock, box) {
    const used = progress.hints[lock.id] ?? 0;
    box.innerHTML = `
      ${lock.hints
        .slice(0, used)
        .map((h, i) => `<p class="hint"><strong>Hint ${i + 1}:</strong> ${h}</p>`)
        .join('')}
      ${
        used < lock.hints.length
          ? `<button type="button" class="btn ghost hint-btn">💡 Vis hint ${used + 1}/${lock.hints.length} <small>(+2 min)</small></button>`
          : ''
      }`;
    box.querySelector('.hint-btn')?.addEventListener('click', () => {
      if (!confirm('Et hint legger 2 minutter til tiden deres. Vil dere ha det?')) return;
      progress.hints[lock.id] = used + 1;
      saveProgress(room.id, progress);
      renderHints(lock, box);
      tick();
    });
  }

  function renderForm(lock, index, section) {
    const r = renderers[lock.id] ?? {};
    const form = document.createElement('form');
    form.className = 'answer';
    form.autocomplete = 'off';
    form.innerHTML = `
      <label for="svar-${lock.id}">${r.label ?? 'Svar'}</label>
      <div class="answer-row">
        <input id="svar-${lock.id}" name="svar" type="text" spellcheck="false" autocapitalize="characters" placeholder="${escapeHtml(r.placeholder ?? 'Skriv svaret her …')}" required />
        <button class="btn" type="submit">Lås opp 🔓</button>
      </div>
      <p class="feedback" role="status" aria-live="polite"></p>`;
    const input = form.querySelector('input');
    const button = form.querySelector('button');
    const feedback = form.querySelector('.feedback');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const value = input.value.trim();
      if (!value || button.disabled) return;
      button.disabled = true;
      feedback.className = 'feedback';
      feedback.textContent = 'Sjekker …';
      const hash = await hashAnswer(room.id, lock.id, value, lock.mode);
      if (hash === lock.hash) {
        feedback.className = 'feedback ok';
        feedback.textContent = 'Riktig! 🎉';
        progress.answers[lock.id] = value;
        progress.solved = Math.max(progress.solved, index + 1);
        if (progress.solved >= room.locks.length && !progress.end) progress.end = Date.now();
        saveProgress(room.id, progress);
        celebrate(section);
        setTimeout(() => {
          render();
          document.querySelector('.lock.current, .finale')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 700);
        return;
      }
      progress.wrong++;
      saveProgress(room.id, progress);
      consecutiveWrong[lock.id] = (consecutiveWrong[lock.id] ?? 0) + 1;
      let wait = Math.min(3 * consecutiveWrong[lock.id], 30);
      feedback.className = 'feedback bad';
      section.classList.remove('shake');
      void section.offsetWidth;
      section.classList.add('shake');
      const msg = WRONG_MESSAGES[Math.floor(Math.random() * WRONG_MESSAGES.length)];
      const countdown = () => {
        feedback.textContent = `${msg} Ny sjanse om ${wait} s.`;
        if (wait-- <= 0) {
          feedback.textContent = msg;
          button.disabled = false;
          input.select();
          return;
        }
        setTimeout(countdown, 1000);
      };
      countdown();
    });
    return form;
  }

  function render() {
    progress = loadProgress(room.id);
    root.innerHTML = '';
    room.locks.forEach((lock, i) => {
      const r = renderers[lock.id] ?? { render: () => {} };
      if (i < progress.solved) {
        const d = document.createElement('details');
        d.className = 'lock solved';
        d.dataset.lock = lock.id;
        d.innerHTML = `<summary><span class="lock-title">✅ ${lock.title}</span><span class="solved-answer">${escapeHtml(progress.answers[lock.id] ?? '')}</span></summary><div class="lock-body"></div>`;
        r.render(d.querySelector('.lock-body'), { solved: true, progress });
        r.activate?.({ progress });
        root.append(d);
      } else if (i === progress.solved) {
        const s = document.createElement('section');
        s.className = 'lock current';
        s.dataset.lock = lock.id;
        s.innerHTML = `<h2 class="lock-title">🔒 ${lock.title}</h2><div class="lock-body"></div><div class="hints"></div>`;
        r.render(s.querySelector('.lock-body'), { solved: false, progress });
        r.activate?.({ progress });
        s.querySelector('.lock-body').after(renderForm(lock, i, s));
        renderHints(lock, s.querySelector('.hints'));
        root.append(s);
      } else {
        const s = document.createElement('section');
        s.className = 'lock locked';
        s.innerHTML = `<h2 class="lock-title">🔒 ${lock.title}</h2>`;
        root.append(s);
      }
    });
    if (progress.solved >= room.locks.length) {
      const f = document.createElement('section');
      f.className = 'finale';
      finale(f, stats(progress));
      const st = stats(progress);
      f.insertAdjacentHTML(
        'beforeend',
        `<dl class="stats">
          <div><dt>Tid</dt><dd>${formatDuration(st.raw)}</dd></div>
          <div><dt>Hint</dt><dd>${st.hints} (+${formatDuration(st.penalty)})</dd></div>
          <div><dt>Feil svar</dt><dd>${st.wrong}</dd></div>
          <div class="total"><dt>Sluttid</dt><dd>${formatDuration(st.total)}</dd></div>
        </dl>
        <p class="center"><a class="btn" href="../">Til forsiden</a></p>`,
      );
      root.append(f);
    }
    tick();
  }

  render();
}
