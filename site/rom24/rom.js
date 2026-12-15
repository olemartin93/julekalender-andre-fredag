import { escapeHtml, startRoom } from '../js/engine.js';
import { activateCopy, chefLink, codeBox } from '../js/ui.js';
import { atomsHex, poem, railCipher, room, tree, treeBits } from './data.js';

/** Tegner prefikstreet som et juletre (SVG). */
function treeSvg() {
  let leaf = 0;
  const nodes = [];
  const edges = [];
  const walk = (t, depth) => {
    if (typeof t === 'string') {
      const n = { x: leaf++, y: depth, label: t };
      nodes.push(n);
      return n;
    }
    const l = walk(t[0], depth + 1);
    const r = walk(t[1], depth + 1);
    const n = { x: (l.x + r.x) / 2, y: depth };
    nodes.push(n);
    edges.push([n, l, '0'], [n, r, '1']);
    return n;
  };
  walk(tree, 0);
  const DX = 40;
  const DY = 58;
  const px = (n) => 24 + n.x * DX;
  const py = (n) => 34 + n.y * DY;
  const width = 48 + (leaf - 1) * DX;
  const depth = Math.max(...nodes.map((n) => n.y));
  const colors = ['#e8414f', '#ffcf5c', '#4fc3f7', '#c792ea', '#4cd08a'];
  let svg = `<polygon points="${width / 2},10 ${width - 4},${py({ y: depth }) + 26} 4,${py({ y: depth }) + 26}" fill="#1f5e35" opacity="0.55"/>`;
  svg += `<rect x="${width / 2 - 14}" y="${py({ y: depth }) + 26}" width="28" height="22" fill="#6b4423"/>`;
  for (const [a, b, bit] of edges) {
    svg += `<line x1="${px(a)}" y1="${py(a)}" x2="${px(b)}" y2="${py(b)}" stroke="#d9f2c4" stroke-width="2"/>`;
    svg += `<text x="${(px(a) + px(b)) / 2 + (bit === '0' ? -9 : 9)}" y="${(py(a) + py(b)) / 2}" class="bit">${bit}</text>`;
  }
  nodes.forEach((n, i) => {
    if (n.label) {
      svg += `<circle cx="${px(n)}" cy="${py(n)}" r="14" fill="${colors[i % colors.length]}" stroke="#fff8" stroke-width="2"/>`;
      svg += `<text x="${px(n)}" y="${py(n) + 5}" class="ball">${n.label === '_' ? '␣' : escapeHtml(n.label)}</text>`;
    } else if (n.y === 0) {
      svg += `<text x="${px(n)}" y="${py(n) + 9}" class="star">⭐</text>`;
    } else {
      svg += `<circle cx="${px(n)}" cy="${py(n)}" r="4" fill="#ffcf5c"/>`;
    }
  });
  return `<svg class="xmas-tree" viewBox="0 0 ${width} ${py({ y: depth }) + 52}" role="img" aria-label="Binærtre formet som et juletre">${svg}</svg>`;
}

const renderers = {
  bacon: {
    label: 'Det skjulte ordet',
    render(el) {
      el.innerHTML = `
        <p>På veggen i hulen henger et dikt. Grinchen kan tydeligvis ikke bruke Caps Lock.</p>
        <blockquote class="poem">${escapeHtml(poem).replace(/\n/g, '<br>')}</blockquote>
        ${codeBox(poem)}
        <p>${chefLink()}</p>
        <p><strong>Hva sier diktet egentlig? Svar med det siste ordet.</strong></p>`;
      activateCopy(el);
    },
  },
  grunnstoff: {
    label: 'Ordet fra grunnstoffene',
    render(el) {
      el.innerHTML = `
        <p>Grinchen har et lite kjemilaboratorium. På hylla står ti flasker, merket med tall i en merkelig skrivemåte.</p>
        <div class="flasks">${atomsHex
          .split(' ')
          .map((h) => `<div class="flask"><span>${h}</span></div>`)
          .join('')}</div>
        ${codeBox(atomsHex)}
        <p><strong>Hvilket ord danner flaskene?</strong></p>`;
      activateCopy(el);
    },
  },
  skinner: {
    label: 'Kodeordet bak gjerdet',
    render(el) {
      el.innerHTML = `
        <p>Utenfor hulen står et gammelt skigard-gjerde. På en planke har Grinchen risset inn en beskjed – men han skrev den
        i sikksakk over flere skinner.</p>
        <div class="fence" aria-hidden="true"></div>
        ${codeBox(railCipher)}
        <p><strong>Hva er kodeordet?</strong></p>`;
      activateCopy(el);
    },
  },
  juletre: {
    label: 'Det siste ordet',
    render(el) {
      el.innerHTML = `
        <p>Innerst i hulen står Grinchens juletre. Det er ikke pyntet tilfeldig: hver julekule er en bokstav, og veien fra
        stjerna ned til kula er koden for bokstaven. Under treet ligger en lapp med en lang rekke bits.</p>
        ${treeSvg()}
        ${codeBox(treeBits)}
        <p><strong>Hva står det på lappen? Svar med det siste ordet.</strong></p>`;
      activateCopy(el);
    },
  },
};

startRoom({
  room,
  renderers,
  finale(el) {
    el.innerHTML = `
      <h2>God jul! 🎄</h2>
      <p>Alle 24 luker er åpnet. Grinchen sitter i hulen sin og må innrømme at dere er flinkere enn ham. Han setter på
      gløgg, tenner lysene og byr på småkaker. Kanskje er han ikke så ille likevel.</p>
      <p>Takk for at dere var med på julekalenderen!</p>`;
  },
});
