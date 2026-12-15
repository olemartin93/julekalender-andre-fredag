// Forsiden: julekalender med 24 luker. Åpne luker viser rommet og fremdriften,
// lukkede luker kan skrapes opp før tiden.
import { doors, layout, LEVEL, openDays, STARS } from './calendar.js';
import { initGm, rooms } from './gm.js';
import { loadProgress, loadScratched, saveScratched } from './storage.js';

const MONTH = 'desember';
const byId = Object.fromEntries(rooms.map((r) => [r.id, r]));
const byDay = Object.fromEntries(doors.map((d) => [d.day, d]));

function status(room) {
  const p = loadProgress(room.id);
  if (p.solved >= room.locks.length) return { text: '✅ Fullført!', cls: 'done' };
  if (p.solved > 0) return { text: `🔓 ${p.solved}/${room.locks.length} låser åpnet`, cls: 'started' };
  return { text: `${room.locks.length} låser`, cls: '' };
}

function doorContent(door) {
  const room = byId[door.room];
  const st = status(room);
  const tags = (door.tags ?? []).map((t) => `<span class="tag">${t}</span>`).join('');
  return `
    <a class="room-card door-inner" href="${room.path}" data-room="${room.id}">
      <span class="num">${door.day}</span>
      <span class="icon" aria-hidden="true">${door.icon}</span>
      <h2>${room.title}</h2>
      <p>${door.text}</p>
      <span class="stars" title="${LEVEL[door.stars]}" aria-label="Vanskelighet: ${LEVEL[door.stars]}">${STARS[door.stars]}</span>
      <span class="tags">${tags}</span>
      <span class="meta ${st.cls}">${st.text}</span>
    </a>`;
}

/** Tegner folien på en lukket luke. Fast oppløsning – CSS strekker den. */
function paintFoil(canvas, day) {
  const ctx = canvas.getContext('2d');
  const { width: w, height: h } = canvas;
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#b3202d');
  g.addColorStop(0.5, '#d63a46');
  g.addColorStop(1, '#8e1622');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  // Glitrende prikker
  let seed = day * 9973;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 70; i++) {
    ctx.fillStyle = `rgba(255, ${210 + rnd() * 45}, ${120 + rnd() * 80}, ${0.25 + rnd() * 0.5})`;
    ctx.beginPath();
    ctx.arc(rnd() * w, rnd() * h, 1 + rnd() * 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#ffd36e';
  ctx.lineWidth = 6;
  ctx.setLineDash([14, 8]);
  ctx.strokeRect(10, 10, w - 20, h - 20);
  ctx.setLineDash([]);
  ctx.fillStyle = '#fff7e0';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 ${Math.round(Math.min(h * 0.4, w * 0.6))}px 'Mountains of Christmas', Georgia, serif`;
  ctx.shadowColor = '#0008';
  ctx.shadowBlur = 8;
  ctx.fillText(String(day), w / 2, h * 0.4);
  ctx.shadowBlur = 0;
  ctx.font = `600 ${Math.round(w * 0.075)}px Inter, system-ui, sans-serif`;
  ctx.fillStyle = '#ffe9b0';
  ctx.fillText(`Åpnes ${day}. ${MONTH}`, w / 2, h * 0.66);
  ctx.fillText('✨ Skrap for å kikke ✨', w / 2, h * 0.76);
}

function clearedFraction(canvas) {
  const ctx = canvas.getContext('2d');
  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  let clear = 0;
  let total = 0;
  for (let i = 3; i < data.length; i += 4 * 16) {
    total++;
    if (data[i] < 40) clear++;
  }
  return clear / total;
}

function setupScratch(el, day, onOpen) {
  const canvas = el.querySelector('canvas');
  // Samme form som luka, så folien ikke blir strukket.
  const box = el.getBoundingClientRect();
  if (box.width > 0 && box.height > 0) {
    canvas.width = 240;
    canvas.height = Math.round((240 * box.height) / box.width);
  }
  paintFoil(canvas, day);
  const ctx = canvas.getContext('2d');
  let last = null;
  let strokes = 0;
  const point = (e) => {
    const r = canvas.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * canvas.width, ((e.clientY - r.top) / r.height) * canvas.height];
  };
  const scratch = (from, to) => {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = canvas.width * 0.16;
    ctx.beginPath();
    ctx.moveTo(...from);
    ctx.lineTo(...to);
    ctx.stroke();
    ctx.globalCompositeOperation = 'source-over';
  };
  const check = () => {
    if (clearedFraction(canvas) > 0.45) onOpen();
  };
  canvas.addEventListener('pointerdown', (e) => {
    last = point(e);
    scratch(last, last);
    el.classList.add('scratching');
    canvas.setPointerCapture?.(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!last) return;
    const p = point(e);
    scratch(last, p);
    last = p;
    if (++strokes % 12 === 0) check();
  });
  const end = () => {
    if (!last) return;
    last = null;
    el.classList.remove('scratching');
    check();
  };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);
  canvas.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen();
    }
  });
  el.querySelector('[data-open]').addEventListener('click', onOpen);
}

function render() {
  const cal = document.getElementById('calendar');
  const today = openDays();
  const scratched = loadScratched();
  const line = document.getElementById('today-line');
  if (today === 0) line.textContent = `🎁 Kalenderen åpner 1. desember. Fram til da kan dere skrape opp luker og kikke.`;
  else if (today >= 24) line.textContent = '🎄 God jul! Alle de 24 lukene er åpne.';
  else line.textContent = `📅 I dag er det ${today}. desember – luke 1–${today} er åpne.`;

  cal.innerHTML = layout
    .map((day) => {
      const door = byDay[day];
      const room = byId[door.room];
      const started = loadProgress(room.id).solved > 0;
      const open = day <= today;
      const peeked = !open && (scratched.has(day) || started);
      const state = open ? 'open' : peeked ? 'scratched' : 'closed';
      const classes = ['door', `d${day}`, day === today ? 'today' : '', day === 24 ? 'eve' : ''].filter(Boolean).join(' ');
      return `
        <div class="${classes}" data-day="${day}" data-state="${state}">
          ${doorContent(door)}
          ${
            state === 'closed'
              ? `<canvas width="240" height="260" tabindex="0" role="button" aria-label="Luke ${day} er lukket til ${day}. ${MONTH}. Skrap av folien, eller trykk Enter for å åpne."></canvas>
                 <button type="button" class="open-early" data-open>Åpne luka</button>`
              : ''
          }
        </div>`;
    })
    .join('');

  cal.querySelectorAll('.door[data-state="closed"]').forEach((el) => {
    const day = Number(el.dataset.day);
    const link = el.querySelector('a');
    // Innholdet bak folien skal ikke kunne nås med tastatur eller skjermleser før luka er åpnet.
    link.inert = true;
    let done = false;
    setupScratch(el, day, () => {
      if (done) return;
      done = true;
      scratched.add(day);
      saveScratched(scratched);
      el.dataset.state = 'scratched';
      el.classList.add('revealing');
      const canvas = el.querySelector('canvas');
      canvas.style.opacity = '0';
      el.querySelector('[data-open]').remove();
      setTimeout(() => canvas.remove(), 450);
      link.inert = false;
      link.focus({ preventScroll: true });
    });
  });
}

initGm();
// Vent litt på skrifttypen til luketallene, men aldri lenge.
const fontReady = document.fonts?.load("700 40px 'Mountains of Christmas'") ?? Promise.resolve();
Promise.race([fontReady, new Promise((r) => setTimeout(r, 800))])
  .catch(() => {})
  .then(render);
