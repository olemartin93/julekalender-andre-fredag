// Ende-til-ende: spiller gjennom alle rommene i en ekte nettleser.
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { startServer } from '../scripts/serve.mjs';
import { rooms } from '../site/js/gm.js';
import { fasit, hemmeligheter } from './fasit.mjs';
import { losingPositions } from './lib/solvers.mjs';
import { stampDir } from '../scripts/stamp.mjs';
import { cp, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');

let browser;
let server;
let base;

before(async () => {
  ({ server, url: base } = await startServer(0));
  browser = await chromium.launch();
});
after(async () => {
  await browser?.close();
  server?.close();
});

async function newPage(opts = {}) {
  const context = await browser.newContext(opts);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  return { page, context, errors };
}

async function solveLock(page, lockId, answer) {
  const current = page.locator(`.lock.current[data-lock="${lockId}"]`);
  await current.waitFor();
  await current.locator('input[name="svar"]').fill(answer);
  await current.locator('form.answer button[type="submit"]').click();
  await page.locator(`details.lock.solved[data-lock="${lockId}"]`).waitFor({ timeout: 10_000 });
}

async function playRoom(room) {
  const { page, context, errors } = await newPage();
  await page.goto(new URL(room.path, base).href);
  for (const lock of room.locks) await solveLock(page, lock.id, fasit[room.id][lock.id]);
  await page.locator('.finale').waitFor();
  assert.match(await page.locator('.finale .stats').innerText(), /Sluttid/);
  assert.deepEqual(errors, []);
  return { page, context };
}

describe('gjennomspilling', () => {
  for (const room of rooms) {
    test(`${room.title}: fasiten løser hele rommet`, async () => {
      const { context } = await playRoom(room);
      await context.close();
    });
  }

  test('fremdriften huskes etter omlasting', async () => {
    const { page, context } = await newPage();
    await page.goto(new URL('rom2/', base).href);
    await solveLock(page, 'morse', fasit.rom2.morse);
    await page.reload();
    await page.locator('.lock.current[data-lock="rute"]').waitFor();
    assert.equal(await page.locator('details.lock.solved').count(), 1);
    await context.close();
  });
});

describe('julekalenderen på forsiden', () => {
  /** Åpner forsiden som om det var en gitt dato. */
  async function frontAt(date, opts = {}) {
    const ctx = await newPage(opts);
    await ctx.page.clock.setFixedTime(new Date(date));
    await ctx.page.goto(base);
    await ctx.page.locator('#calendar .door').first().waitFor();
    return ctx;
  }
  const doorsIn = (page, state) => page.locator(`#calendar .door[data-state="${state}"]`);

  test('24 luker, én per rom, og luke 1–15 er åpne 15. desember', async () => {
    const { page, context, errors } = await frontAt('2026-12-15T10:00:00');
    assert.equal(await page.locator('#calendar .door').count(), 24);
    assert.equal(await page.locator('.room-card').count(), rooms.length);
    rooms.forEach((r, i) => assert.ok(r.id === `rom${i + 1}`));
    for (const r of rooms) assert.equal(await page.locator(`.room-card[data-room="${r.id}"]`).count(), 1, r.id);
    assert.equal(await doorsIn(page, 'open').count(), 15);
    assert.equal(await doorsIn(page, 'closed').count(), 9);
    assert.equal(await doorsIn(page, 'closed').locator('canvas').count(), 9);
    for (let d = 1; d <= 15; d++) assert.equal(await page.locator(`.door[data-day="${d}"]`).getAttribute('data-state'), 'open');
    assert.equal(await page.locator('.door.today').getAttribute('data-day'), '15');
    assert.match(await page.locator('#today-line').innerText(), /15\. desember/);
    // Lenka bak folien kan ikke nås før luka er åpnet
    assert.equal(await page.locator('.door[data-day="20"] a').evaluate((a) => a.inert), true);
    assert.deepEqual(errors, []);
    await context.close();
  });

  test('en luke kan åpnes før tiden med knappen eller Enter, og forblir åpen', async () => {
    const { page, context, errors } = await frontAt('2026-12-15T10:00:00');
    const d20 = page.locator('.door[data-day="20"]');
    await d20.locator('[data-open]').click();
    assert.equal(await d20.getAttribute('data-state'), 'scratched');
    await d20.locator('canvas').waitFor({ state: 'detached' });
    assert.equal(await d20.locator('a').evaluate((a) => a.inert), false);
    const d23 = page.locator('.door[data-day="23"]');
    await d23.locator('canvas').focus();
    await page.keyboard.press('Enter');
    assert.equal(await d23.getAttribute('data-state'), 'scratched');
    await page.reload();
    await page.locator('#calendar .door').first().waitFor();
    assert.equal(await doorsIn(page, 'scratched').count(), 2);
    assert.equal(await doorsIn(page, 'closed').count(), 7);
    await page.locator('.door[data-day="20"] a').click();
    await page.waitForURL(/rom20\/$/);
    assert.deepEqual(errors, []);
    await context.close();
  });

  test('en luke kan skrapes opp med musa', async () => {
    const { page, context, errors } = await frontAt('2026-12-15T10:00:00');
    const door = page.locator('.door[data-day="17"]');
    await door.scrollIntoViewIfNeeded();
    const box = await door.locator('canvas').boundingBox();
    await page.mouse.move(box.x + 5, box.y + 5);
    await page.mouse.down();
    // Sikk-sakk over hele luka
    for (let y = 0.05; y <= 1; y += 0.08) {
      await page.mouse.move(box.x + box.width * 0.02, box.y + box.height * y, { steps: 4 });
      await page.mouse.move(box.x + box.width * 0.98, box.y + box.height * y, { steps: 4 });
    }
    await page.mouse.up();
    await page.waitForFunction(() => document.querySelector('.door[data-day="17"]').dataset.state === 'scratched');
    assert.deepEqual(errors, []);
    await context.close();
  });

  test('løste og påbegynte rom vises på luka, også bak en lukket dato', async () => {
    const { page, context } = await newPage();
    await page.clock.setFixedTime(new Date('2026-12-15T10:00:00'));
    await page.goto(new URL('rom4/#spillmester', base).href);
    await page.locator('.gm-overlay [data-room="rom4"][data-solved="3"]').click();
    await page.locator('.finale').waitFor();
    await page.goto(new URL('rom22/#spillmester', base).href);
    await page.locator('.gm-overlay [data-room="rom22"][data-solved="1"]').click();
    await page.locator('.lock.current').waitFor();
    await page.goto(base);
    await page.locator('#calendar .door').first().waitFor();
    assert.match(await page.locator('.door[data-day="4"] .meta').innerText(), /Fullført/);
    const d22 = page.locator('.door[data-day="22"]');
    assert.equal(await d22.getAttribute('data-state'), 'scratched');
    assert.match(await d22.locator('.meta').innerText(), /1\/3/);
    await context.close();
  });

  test('før desember er alt lukket, på julaften er alt åpent', async () => {
    const nov = await frontAt('2026-11-20T10:00:00');
    assert.equal(await doorsIn(nov.page, 'closed').count(), 24);
    assert.match(await nov.page.locator('#today-line').innerText(), /1\. desember/);
    await nov.context.close();
    const eve = await frontAt('2026-12-24T18:00:00');
    assert.equal(await doorsIn(eve.page, 'open').count(), 24);
    assert.equal(await eve.page.locator('#calendar canvas').count(), 0);
    await eve.context.close();
  });

  test('«Nullstill alt» lukker skrapte luker igjen', async () => {
    const { page, context } = await frontAt('2026-12-15T10:00:00');
    await page.locator('.door[data-day="24"] [data-open]').click();
    await page.keyboard.type('hohoho');
    await Promise.all([page.waitForEvent('load'), page.locator('.gm-overlay [data-reset="*"]').click()]);
    await page.locator('#calendar .door').first().waitFor();
    assert.equal(await page.locator('.door[data-day="24"]').getAttribute('data-state'), 'closed');
    await context.close();
  });
});

describe('låsemekanikk', () => {
  test('feil svar avvises med ventetid', async () => {
    const { page, context } = await newPage();
    await page.goto(new URL('rom1/', base).href);
    const lock = page.locator('.lock.current[data-lock="kilde"]');
    await lock.locator('input').fill('JULENISSE');
    await lock.locator('button[type="submit"]').click();
    await lock.locator('.feedback.bad').waitFor();
    assert.ok(await lock.locator('button[type="submit"]').isDisabled(), 'knappen er låst under ventetiden');
    assert.match(await lock.locator('.feedback').innerText(), /Ny sjanse om \d+ s/);
    assert.equal(await page.locator('details.lock.solved').count(), 0);
    await context.close();
  });

  test('hint vises og koster tid', async () => {
    const { page, context } = await newPage();
    await page.goto(new URL('rom3/', base).href);
    page.once('dialog', (d) => d.accept());
    await page.locator('.lock.current .hint-btn').click();
    await page.locator('.lock.current .hint').first().waitFor();
    assert.match(await page.locator('#timer').innerText(), /1 hint/);
    await context.close();
  });
});

describe('gåtespesifikt', () => {
  test('rom 1: fragmentene finnes i DOM-en, men er usynlige', async () => {
    const { page, context } = await newPage();
    await page.goto(new URL('rom1/', base).href);
    const ink = page.locator('.hidden-ink');
    const [color, bg] = await ink.evaluate((el) => [
      getComputedStyle(el).color,
      getComputedStyle(document.body).backgroundColor,
    ]);
    assert.equal(color, bg, 'teksten har samme farge som bakgrunnen');
    assert.equal(await page.locator('meta[name="fragment-3-av-3"]').getAttribute('content'), 'KAKE');
    await context.close();
  });

  test('rom 1: grinch-konsollen dukker opp etter lås 1 og dekrypterer filen', async () => {
    const { page, context } = await newPage();
    const logs = [];
    page.on('console', (m) => logs.push(m.text()));
    await page.goto(new URL('rom1/', base).href);
    assert.equal(await page.evaluate(() => typeof window.grinch), 'undefined', 'skjult før lås 1');
    await solveLock(page, 'kilde', fasit.rom1.kilde);
    await page.waitForFunction(() => typeof window.grinch === 'object');
    await page.evaluate(() => window.grinch.cat('notat.txt'));
    await page.evaluate((k) => window.grinch.decrypt('hemmelig.enc', k), hemmeligheter.rom1.xorNokkel);
    await page.evaluate(() => window.grinch.decrypt('hemmelig.enc', 1234));
    const joined = logs.join('\n');
    assert.match(joined, /SUMMEN av portnumrene/);
    assert.match(joined, new RegExp(`Passordet til lås 2 er: ${fasit.rom1.konsoll}`));
    assert.equal(joined.split(fasit.rom1.konsoll).length - 1, 1, 'feil nøkkel gir ikke passordet');
    await context.close();
  });

  test('rom 1: adventskalenderens luker kan åpnes', async () => {
    const { page, context } = await newPage();
    await page.goto(new URL('rom1/#spillmester', base).href);
    await page.locator('.gm-overlay [data-room="rom1"][data-solved="2"]').click();
    await page.locator('.lock.current[data-lock="vigenere"]').waitFor();
    const door = page.locator('.door[aria-label="Luke 2"]');
    await door.click();
    assert.match(await door.getAttribute('class'), /open/);
    assert.equal((await door.locator('.inside').innerText()).replace(/\s|2/g, ''), 'J');
    await context.close();
  });

  test('rom 2: Rudolfs nese blinker', async () => {
    const { page, context } = await newPage();
    await page.goto(new URL('rom2/', base).href);
    await page.locator('.nose.on').waitFor({ timeout: 8000 });
    await context.close();
  });

  test('rom 2: slede-lista er tilgjengelig i konsollen og summerer', async () => {
    const { page, context } = await newPage();
    await page.goto(new URL('rom2/#spillmester', base).href);
    await page.locator('.gm-overlay [data-room="rom2"][data-solved="3"]').click();
    await page.locator('.lock.current[data-lock="slede"]').waitFor();
    assert.equal(await page.evaluate(() => window.slede.gaver.length), 14);
    await page.locator('input[aria-label="Gyngehest"]').check();
    await page.locator('input[aria-label="Kjelke"]').check();
    assert.equal(await page.locator('[data-v]').innerText(), '64');
    await context.close();
  });

  test('rom 3: dørloggen hentes i bakgrunnen (synlig i Nettverk-fanen)', async () => {
    const { page, context } = await newPage();
    await page.goto(new URL('rom3/#spillmester', base).href);
    const req = page.waitForResponse((r) => r.url().endsWith('data/dorlogg.json') && r.status() === 200);
    await page.locator('.gm-overlay [data-room="rom3"][data-solved="1"]').click();
    const res = await req;
    const json = await res.json();
    assert.ok(json.hendelser.length > 20);
    await page.locator('[data-status]', { hasText: 'Mottok' }).waitFor();
    assert.doesNotMatch(await page.locator('.broken').innerText(), /23:14/, 'loggen vises ikke på skjermen');
    await context.close();
  });

  test('rom 3: dekoderverktøyet oversetter lappen', async () => {
    const { page, context } = await newPage();
    await page.goto(new URL('rom3/#spillmester', base).href);
    await page.locator('.gm-overlay [data-room="rom3"][data-solved="2"]').click();
    await page.locator('.decoder summary').click();
    await page.locator('input[aria-label="Bokstav for 🌟"]').fill('a');
    assert.match(await page.locator('.preview').innerText(), /_AA/);
    await context.close();
  });
});

/** Åpner et rom direkte på en gitt lås via spillmester-menyen. */
async function openAt(roomId, solved) {
  const ctx = await newPage();
  await ctx.page.goto(new URL(`${roomId}/#spillmester`, base).href);
  await ctx.page.locator(`.gm-overlay [data-room="${roomId}"][data-solved="${solved}"]`).click();
  await ctx.page.locator('.lock.current').waitFor();
  return ctx;
}

describe('gåtespesifikt – nye rom', () => {
  test('rom 5: postruten kan gås, og bare en Euler-sti fullfører', async () => {
    const { page, context, errors } = await openAt('rom5', 2);
    const route = ['Kirka', 'Skolen', 'Bakeriet', 'Postkontoret', 'Kirka', 'Biblioteket', 'Postkontoret',
      'Butikken', 'Brannstasjonen', 'Rådhuset', 'Postkontoret', 'Brannstasjonen'];
    // Ugyldig trekk blir avvist
    await page.locator('[data-place="Postkontoret"]').click();
    await page.locator('[data-place="Skolen"]').click();
    assert.match(await page.locator('[data-route-status]').innerText(), /ingen gate/);
    await page.locator('[data-route-reset]').click();
    for (const place of route) await page.locator(`[data-place="${place}"]`).click();
    assert.match(await page.locator('[data-route-status]').innerText(), /Alle gatene er gått/);
    assert.equal(await page.locator('.street.used').count(), 11);
    assert.deepEqual(errors, []);
    await context.close();
  });

  test('rom 6: ordsøket og sudokuen kan fylles ut', async () => {
    const { page, context } = await openAt('rom6', 0);
    const cell = page.locator('.wordgrid .cell').first();
    await cell.click();
    assert.equal(await cell.getAttribute('aria-pressed'), 'true');
    await context.close();
    const s = await openAt('rom6', 1);
    const input = s.page.locator('.sudoku input').first();
    await input.fill('7');
    assert.equal(await input.inputValue(), '', 'bare 1–4 er lov');
    await input.fill('3');
    assert.equal(await input.inputValue(), '3');
    await s.context.close();
  });

  test('rom 7: brosimulatoren regner tid riktig', async () => {
    const { page, context, errors } = await openAt('rom7', 0);
    const cross = async (...names) => {
      for (const n of names) await page.locator('.hiker', { hasText: n }).click();
      await page.locator('[data-go]').click();
    };
    await cross('Pil', 'Fia');
    await cross('Pil');
    await cross('Gubben', 'Bestefar');
    await cross('Fia');
    await cross('Pil', 'Bamse');
    await cross('Pil');
    await cross('Pil', 'Fia');
    const status = await page.locator('.bridge-sim .status-line').innerText();
    assert.match(status, new RegExp(`${fasit.rom7.broen} min`));
    assert.match(status, /alle er over/);
    assert.deepEqual(errors, []);
    await context.close();
  });

  test('rom 7: kannesimulatoren deler gløggen', async () => {
    const { page, context } = await openAt('rom7', 1);
    const pour = async (a, b) => {
      await page.locator(`.jug[data-j="${a}"]`).click();
      await page.locator(`.jug[data-j="${b}"]`).click();
    };
    // 10/7/3 → 5/5/0 på ni trekk
    for (const [a, b] of [[0, 1], [1, 2], [2, 0], [1, 2], [2, 0], [1, 2], [0, 1], [1, 2], [2, 0]]) await pour(a, b);
    const status = await page.locator('.jug-sim .status-line').innerText();
    assert.match(status, new RegExp(`Helletrekk: ${fasit.rom7.glogg}`));
    assert.match(status, /delt likt/);
    await context.close();
  });

  test('rom 7: dere kan slå Grinchen med riktig startantall', async () => {
    const { page, context } = await openAt('rom7', 2);
    const moves = [1, 3, 4];
    const losing = new Set(losingPositions(40, moves));
    await page.locator('.nim-sim').locator('..').locator('summary').click();
    await page.locator('[data-n]').selectOption('21');
    await page.locator('[data-start]').click();
    for (let turn = 0; turn < 20; turn++) {
      const left = Number(await page.locator('.nim-sim .status-line b').innerText());
      if (left === 0) break;
      const m = moves.find((x) => x <= left && losing.has(left - x));
      assert.ok(m, `ingen vinnende trekk fra ${left}`);
      await page.locator(`[data-take="${m}"]`).click();
    }
    await page.locator('.nim-sim', { hasText: 'dere vant' }).waitFor();
    await context.close();
  });

  test('rom 8: kontrollpanelet slukkes med den korteste løsningen', async () => {
    const { page, context, errors } = await openAt('rom8', 3);
    for (const key of fasit.rom8.lysbrett.split(' ')) {
      await page.locator(`.bulb[aria-label^="${key}"]`).click();
    }
    assert.match(await page.locator('.panel-sim .status-line').innerText(), /alle lampene er slukket/);
    assert.equal(await page.locator('.bulb.on').count(), 0);
    assert.deepEqual(errors, []);
    await context.close();
  });

  test('rom 8: nonogram-rutene veksler mellom lys, mørk og tom', async () => {
    const { page, context } = await openAt('rom8', 2);
    const cell = page.locator('.ng-cell').first();
    await cell.click();
    assert.equal(await cell.getAttribute('data-s'), '1');
    await cell.click();
    assert.equal(await cell.getAttribute('data-s'), '2');
    await cell.click();
    assert.equal(await cell.getAttribute('data-s'), '0');
    await context.close();
  });

  test('rom 9: skytale-verktøyet vikler remsa', async () => {
    const { page, context } = await openAt('rom9', 0);
    await page.locator('details.tool summary').click();
    await page.locator('[data-faces]').fill(String(hemmeligheter.rom9.skytaleKanter));
    const text = (await page.locator('[data-wrapped]').innerText()).replace(/\s/g, '');
    assert.equal(text, hemmeligheter.rom9.skytaleKlartekst);
    await context.close();
  });
});

describe('gåtespesifikt – CyberChef- og kryptorom', () => {
  test('rom 10: kopier-knappen legger koden på utklippstavla', async () => {
    const { page, context, errors } = await openAt('rom10', 0);
    await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: base });
    const box = page.locator('.lock.current .codebox').first();
    await box.locator('[data-copy]').click();
    await page.locator('.lock.current [data-copy]', { hasText: 'Kopiert' }).waitFor();
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    assert.equal(copied, await box.locator('pre').innerText());
    assert.match(copied, /^[A-Za-z0-9+/]+=*$/);
    assert.equal(await page.locator('.lock.current a.chef-link[target="_blank"]').count(), 1);
    assert.deepEqual(errors, []);
    await context.close();
  });

  test('rom 13: rutene på lagerkartet kan markeres', async () => {
    const { page, context } = await openAt('rom13', 0);
    const cell = page.locator('.warehouse button').first();
    await cell.click();
    assert.equal(await cell.getAttribute('aria-pressed'), 'true');
    await cell.click();
    assert.equal(await cell.getAttribute('aria-pressed'), 'false');
    assert.equal(await page.locator('.warehouse .dock').count(), 1);
    await context.close();
  });

  test('rom 14: adgangskortet ligger som cookie, og lab-konsollen knekker hashen', async () => {
    const { page, context, errors } = await openAt('rom14', 0);
    const cookie = (await context.cookies()).find((c) => c.name === 'nisse_token');
    assert.ok(cookie, 'cookien finnes');
    const payload = JSON.parse(Buffer.from(cookie.value.split('.')[1], 'base64url').toString('utf8'));
    assert.equal(payload.hemmelig_ord, fasit.rom14.jwt);
    await page.locator('details.reveal summary').click();
    assert.equal(await page.locator('details.reveal pre').innerText(), cookie.value);
    const found = await page.evaluate(async () => {
      const hits = [];
      for (const r of window.lab.retter)
        for (let d = 1; d <= 24; d++) {
          const p = r + String(d).padStart(2, '0');
          if ((await window.lab.sha256(p)) === window.lab.hash) hits.push(p);
        }
      return hits;
    });
    assert.deepEqual(found, [fasit.rom14.hash]);
    assert.deepEqual(errors, []);
    await context.close();
  });

  test('rom 15: hvelvkalkulatoren regner ut d og knekker den lille eksponenten', async () => {
    const { page, context, errors } = await openAt('rom15', 0);
    const calc = page.locator('.lock.current .calc-form');
    await calc.locator('select').selectOption('inv');
    assert.equal(await calc.locator('[data-f="b"]').isHidden(), true);
    await calc.locator('textarea[name="a"]').fill('13');
    await calc.locator('textarea[name="m"]').fill('2668');
    await calc.locator('button').click();
    assert.equal(await calc.locator('.calc-out').innerText(), fasit.rom15.privat);
    await calc.locator('textarea[name="a"]').fill('abc');
    await calc.locator('button').click();
    assert.match(await calc.locator('.calc-out').innerText(), /ikke et heltall/);
    assert.equal(await page.evaluate(() => typeof window.hvelv?.pow), 'function');
    await context.close();

    const s = await openAt('rom15', 2);
    const c3 = s.page.locator('.lock.current .calc-form');
    await c3.locator('select').selectOption('rot');
    await c3.locator('textarea[name="a"]').fill(await s.page.locator('.lock.current .vals pre').nth(2).innerText());
    await c3.locator('textarea[name="b"]').fill('3');
    await c3.locator('button').click();
    const out = await c3.locator('.calc-out').innerText();
    assert.match(out, /eksakt ✓/);
    await c3.locator('select').selectOption('tekst');
    await c3.locator('textarea[name="a"]').fill(out.split(' ')[0]);
    await c3.locator('button').click();
    assert.equal(await c3.locator('.calc-out').innerText(), fasit.rom15.kuberot);
    assert.deepEqual([...errors, ...s.errors], []);
    await s.context.close();
  });
});

describe('gåtespesifikt – julekalenderens nye rom', () => {
  test('rom 17: fyrstikker kan flyttes og legges tilbake', async () => {
    const { page, context, errors } = await openAt('rom17', 0);
    const hand = page.locator('[data-hand]');
    // 13+6=26 → 19+6=25: ta e fra sekseren i svaret og legg den som f i treeren
    await page.locator('[data-slot="6e"]').click();
    assert.match(await hand.innerText(), /1 fyrstikk$/);
    await page.locator('[data-slot="1f"]').click();
    assert.match(await hand.innerText(), /0 fyrstikker/);
    assert.equal(await page.locator('[data-slot="1f"]').getAttribute('data-on'), 'true');
    assert.equal(await page.locator('[data-slot="6e"]').getAttribute('data-on'), 'false');
    // Et tomt spor kan ikke fylles uten fyrstikk i hånda
    await page.locator('[data-slot="0a"]').click();
    assert.equal(await page.locator('[data-slot="0a"]').getAttribute('data-on'), 'false');
    await page.locator('.lock.current [data-reset]').click();
    assert.equal(await page.locator('[data-slot="6e"]').getAttribute('data-on'), 'true');
    assert.deepEqual(errors, []);
    await context.close();
  });

  test('rom 21: reinsdyret kommer fram til høyet på færrest mulig trekk', async () => {
    const { ice } = await import('../site/rom21/data.js');
    const n = ice.length;
    const dirs = { up: [-1, 0], left: [0, -1], down: [1, 0], right: [0, 1] };
    const slide = ([r, c], [dr, dc]) => {
      while (r + dr >= 0 && c + dc >= 0 && r + dr < n && c + dc < n && ice[r + dr][c + dc] !== '#') [r, c] = [r + dr, c + dc];
      return [r, c];
    };
    const start = [ice.findIndex((row) => row.includes('S')), 0];
    start[1] = ice[start[0]].indexOf('S');
    const prev = { [start.join()]: null };
    const q = [start];
    let goal;
    while (q.length && !goal) {
      const cur = q.shift();
      for (const [name, d] of Object.entries(dirs)) {
        const nx = slide(cur, d);
        if (nx.join() in prev) continue;
        prev[nx.join()] = [cur, name];
        if (ice[nx[0]][nx[1]] === 'H') goal = nx;
        q.push(nx);
      }
    }
    const route = [];
    for (let k = goal.join(); prev[k]; k = prev[k][0].join()) route.unshift(prev[k][1]);
    assert.equal(String(route.length), fasit.rom21.isflak);

    const { page, context, errors } = await openAt('rom21', 2);
    for (const d of route) await page.locator(`[data-dir="${d}"]`).click();
    assert.match(await page.locator('[data-ice-status]').innerText(), new RegExp(`fram etter ${route.length} trekk`));
    await page.locator('[data-ice-reset]').click();
    assert.match(await page.locator('[data-ice-status]').innerText(), /Trekk: 0/);
    assert.deepEqual(errors, []);
    await context.close();
  });

  test('rom 22: hyllerutene veksler mellom kasse, tom og umerket', async () => {
    const { page, context } = await openAt('rom22', 2);
    const cell = page.locator('.shelf button').first();
    for (const s of ['1', '2', '0']) {
      await cell.click();
      assert.equal(await cell.getAttribute('data-s'), s);
    }
    await context.close();
  });

  test('rom 23: regex-kryssordet sier fra når alt matcher', async () => {
    const { page, context, errors } = await openAt('rom23', 0);
    const inputs = page.locator('.rx input');
    const letters = [...'MØRKETIDB'];
    for (let i = 0; i < 9; i++) await inputs.nth(i).fill(letters[i].toLowerCase());
    assert.match(await page.locator('[data-rx]').innerText(), /Matcher ikke: rad 3, kolonne 3/);
    await inputs.nth(8).fill('A');
    assert.match(await page.locator('[data-rx]').innerText(), /Alle seks/);
    assert.deepEqual(errors, []);
    await context.close();
  });
});

describe('spillmester-meny', () => {
  test('åpnes ved å skrive «hohoho» og hopper til valgt oppgave', async () => {
    const { page, context } = await newPage();
    await page.goto(base);
    assert.equal(await page.locator('.gm-overlay').count(), 0);
    await page.keyboard.type('hohoho');
    await page.locator('.gm-overlay').waitFor();
    await page.locator('.gm-overlay [data-room="rom2"][data-solved="2"]').click();
    await page.waitForURL(/rom2\/$/);
    await page.locator('.lock.current[data-lock="gaver"]').waitFor();
    assert.equal(await page.locator('details.lock.solved').count(), 2);
    await context.close();
  });

  test('skriving i svarfeltet åpner ikke menyen', async () => {
    const { page, context } = await newPage();
    await page.goto(new URL('rom1/', base).href);
    await page.locator('.lock.current input').type('hohoho');
    assert.equal(await page.locator('.gm-overlay').count(), 0);
    await context.close();
  });

  test('finale via menyen og nullstilling', async () => {
    const { page, context } = await newPage();
    await page.goto(new URL('rom3/#spillmester', base).href);
    await page.locator('.gm-overlay [data-room="rom3"][data-solved="3"]').click();
    await page.locator('.finale').waitFor();
    await page.keyboard.type('hohoho');
    await page.locator('.gm-overlay [data-reset="rom3"]').click();
    await page.locator('.lock.current[data-lock="vitner"]').waitFor();
    await context.close();
  });
});

describe('publisert versjon (med ?v= mot gammel cache)', () => {
  test('alle lokale skript og stilark hentes med versjon, og alle sider virker', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'julegaate-'));
    const { server: srv, url } = await (async () => {
      await cp(new URL('../site/', import.meta.url), dir, { recursive: true });
      assert.ok((await stampDir(dir, 'test123')) > 40);
      const { startServer: start } = await import('../scripts/serve.mjs');
      return start(0, dir);
    })();
    try {
      const { page, context, errors } = await newPage({ ...devices['iPhone 13'] });
      const unstamped = [];
      page.on('request', (r) => {
        const u = new URL(r.url());
        if (u.origin === new URL(url).origin && /\.(js|css)$/.test(u.pathname) && u.searchParams.get('v') !== 'test123') unstamped.push(u.pathname + u.search);
      });
      await page.clock.setFixedTime(new Date('2026-12-15T10:00:00'));
      await page.goto(url);
      await page.locator('#calendar .door').nth(23).waitFor();
      assert.equal(await page.locator('#calendar .door[data-state="open"]').count(), 15);
      for (const r of rooms) {
        await page.goto(new URL(r.path, url).href);
        await page.locator('.lock.current').waitFor();
      }
      assert.deepEqual(unstamped, []);
      assert.deepEqual(errors, []);
      await context.close();
    } finally {
      srv.close();
      await rm(dir, { recursive: true, force: true });
    }
  });
});

describe('responsivt design', () => {
  for (const path of ['', ...rooms.map((r) => r.path)]) {
    test(`ingen horisontal scrolling på mobil: /${path}`, async () => {
      const { page, context } = await newPage({ ...devices['iPhone 13'] });
      await page.goto(new URL(path, base).href);
      await page.waitForLoadState('networkidle');
      const [sw, iw] = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
      assert.ok(sw <= iw, `scrollWidth ${sw} > ${iw}`);
      await context.close();
    });
  }
});
