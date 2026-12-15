// Skjult spillmester-meny.
// Åpnes ved å skrive «hohoho» et sted på siden (ikke i et tekstfelt),
// eller ved å legge til #spillmester i adressen.
import { room as rom1 } from '../rom1/data.js';
import { room as rom2 } from '../rom2/data.js';
import { room as rom3 } from '../rom3/data.js';
import { room as rom4 } from '../rom4/data.js';
import { room as rom5 } from '../rom5/data.js';
import { room as rom6 } from '../rom6/data.js';
import { room as rom7 } from '../rom7/data.js';
import { room as rom8 } from '../rom8/data.js';
import { room as rom9 } from '../rom9/data.js';
import { room as rom10 } from '../rom10/data.js';
import { room as rom11 } from '../rom11/data.js';
import { room as rom12 } from '../rom12/data.js';
import { room as rom13 } from '../rom13/data.js';
import { room as rom14 } from '../rom14/data.js';
import { room as rom15 } from '../rom15/data.js';
import { room as rom16 } from '../rom16/data.js';
import { room as rom17 } from '../rom17/data.js';
import { room as rom18 } from '../rom18/data.js';
import { room as rom19 } from '../rom19/data.js';
import { room as rom20 } from '../rom20/data.js';
import { room as rom21 } from '../rom21/data.js';
import { room as rom22 } from '../rom22/data.js';
import { room as rom23 } from '../rom23/data.js';
import { room as rom24 } from '../rom24/data.js';
import { emptyProgress, loadProgress, resetProgress, resetScratched, saveProgress } from './storage.js';

export const rooms = [rom1, rom2, rom3, rom4, rom5, rom6, rom7, rom8, rom9, rom10, rom11, rom12, rom13, rom14, rom15, rom16, rom17, rom18, rom19, rom20, rom21, rom22, rom23, rom24];
const SECRET = 'hohoho';
const base = new URL('../', import.meta.url);

let typed = '';
let overlay = null;

function jump(room, solved) {
  const prev = loadProgress(room.id);
  const progress = { ...emptyProgress(), start: prev.start ?? Date.now(), solved };
  for (const lock of room.locks.slice(0, solved)) progress.answers[lock.id] = prev.answers[lock.id] ?? '(hoppet over)';
  if (solved >= room.locks.length) progress.end = Date.now();
  saveProgress(room.id, progress);
  close(); // fjerner også #spillmester, så menyen ikke åpner seg igjen etter omlasting
  const target = new URL(room.path, base);
  if (location.href.split('#')[0] === target.href) location.reload();
  else location.href = target.href;
}

function close() {
  overlay?.remove();
  overlay = null;
  if (location.hash === '#spillmester') history.replaceState(null, '', location.pathname + location.search);
}

export function openGm() {
  if (overlay) return;
  overlay = document.createElement('div');
  overlay.className = 'gm-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-label', 'Spillmester-meny');
  overlay.innerHTML = `
    <div class="gm-panel">
      <header class="gm-head">
        <h2>🎅 Spillmester-meny</h2>
        <button class="gm-close" type="button" aria-label="Lukk">✕</button>
      </header>
      <p class="gm-note">Hopp direkte til en oppgave. Tidligere låser markeres som løst.</p>
      ${rooms
        .map((r) => {
          const p = loadProgress(r.id);
          return `
        <section class="gm-room">
          <h3>${r.title} <small>${p.solved}/${r.locks.length} løst</small></h3>
          <ol>
            ${r.locks
              .map(
                (l, i) =>
                  `<li><button type="button" data-room="${r.id}" data-solved="${i}">${l.title}</button></li>`,
              )
              .join('')}
            <li><button type="button" data-room="${r.id}" data-solved="${r.locks.length}">🏁 Finale</button></li>
          </ol>
          <button type="button" class="gm-reset" data-reset="${r.id}">Nullstill dette rommet</button>
        </section>`;
        })
        .join('')}
      <footer class="gm-foot">
        <a href="${base.href}">← Til forsiden</a>
        <button type="button" class="gm-reset" data-reset="*">Nullstill alt (og lukk skrapte luker)</button>
      </footer>
    </div>`;
  overlay.addEventListener('click', (e) => {
    const t = e.target;
    if (!(t instanceof HTMLElement)) return;
    if (t === overlay || t.closest('.gm-close')) return close();
    const jumpBtn = t.closest('[data-solved]');
    if (jumpBtn) {
      const r = rooms.find((x) => x.id === jumpBtn.dataset.room);
      return jump(r, Number(jumpBtn.dataset.solved));
    }
    const reset = t.closest('[data-reset]');
    if (reset) {
      const ids = reset.dataset.reset === '*' ? rooms.map((r) => r.id) : [reset.dataset.reset];
      ids.forEach(resetProgress);
      if (reset.dataset.reset === '*') resetScratched();
      close();
      location.reload();
    }
  });
  document.body.append(overlay);
  overlay.querySelector('.gm-close').focus();
}

export function initGm() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') return close();
    const t = e.target;
    if (t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (e.key.length !== 1) return;
    typed = (typed + e.key.toLowerCase()).slice(-SECRET.length);
    if (typed === SECRET) {
      typed = '';
      openGm();
    }
  });
  const fromHash = () => location.hash === '#spillmester' && openGm();
  window.addEventListener('hashchange', fromHash);
  fromHash();
}
