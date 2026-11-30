// Ende-til-ende: spiller gjennom alle tre rommene i en ekte nettleser.
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { startServer } from '../scripts/serve.mjs';
import { room as rom1 } from '../site/rom1/data.js';
import { room as rom2 } from '../site/rom2/data.js';
import { room as rom3 } from '../site/rom3/data.js';
import { fasit, hemmeligheter } from './fasit.mjs';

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
  await current.locator('button[type="submit"]').click();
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
  test('forsiden viser tre rom', async () => {
    const { page, context, errors } = await newPage();
    await page.goto(base);
    assert.equal(await page.locator('.room-card').count(), 3);
    assert.deepEqual(errors, []);
    await context.close();
  });

  for (const room of [rom1, rom2, rom3]) {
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

describe('responsivt design', () => {
  for (const path of ['', 'rom1/', 'rom2/', 'rom3/']) {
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
