// Validerer at fasiten åpner alle låsene, og at svarsjekken er robust.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { hashAnswer, normalize } from '../site/js/crypto.js';
import { room as rom1 } from '../site/rom1/data.js';
import { room as rom2 } from '../site/rom2/data.js';
import { room as rom3 } from '../site/rom3/data.js';
import { fasit } from './fasit.mjs';

const rooms = [rom1, rom2, rom3];
const SITE = fileURLToPath(new URL('../site/', import.meta.url));

for (const room of rooms) {
  for (const lock of room.locks) {
    test(`${room.id}/${lock.id}: fasiten «${fasit[room.id][lock.id]}» låser opp`, async () => {
      const hash = await hashAnswer(room.id, lock.id, fasit[room.id][lock.id], lock.mode);
      assert.equal(hash, lock.hash, 'Kjør «npm run hash» for å oppdatere hashene');
    });
  }
}

test('alle låser har fasit, unike id-er og minst to hint', () => {
  for (const room of rooms) {
    const ids = room.locks.map((l) => l.id);
    assert.equal(new Set(ids).size, ids.length, `dupliserte låse-id-er i ${room.id}`);
    assert.deepEqual(Object.keys(fasit[room.id]).sort(), [...ids].sort());
    for (const lock of room.locks) {
      assert.ok(lock.hints.length >= 2, `${room.id}/${lock.id} mangler hint`);
      assert.match(lock.hash, /^[0-9a-f]{64}$/);
    }
  }
});

test('svar tåler små bokstaver, mellomrom og tegnsetting', async () => {
  const variants = ['pepperkake', '  Pepperkake ', 'PEPPER-KAKE', 'pepper kake!'];
  for (const v of variants) {
    assert.equal(await hashAnswer('rom1', 'kilde', v), rom1.locks[0].hash, v);
  }
  const time = rom3.locks.find((l) => l.id === 'dorlogg');
  for (const v of ['23:14', '23.14', '2314', ' 23 14 ']) {
    assert.equal(await hashAnswer('rom3', 'dorlogg', v), time.hash, v);
  }
});

test('mengde-svar er uavhengige av rekkefølge og «og»', async () => {
  const lock = rom3.locks.find((l) => l.id === 'vitner');
  for (const v of ['Kanel og Pepper', 'pepper, kanel', 'PEPPER KANEL', 'Kanel/Pepper']) {
    assert.equal(await hashAnswer('rom3', 'vitner', v, lock.mode), lock.hash, v);
  }
  assert.notEqual(await hashAnswer('rom3', 'vitner', 'Kanel', lock.mode), lock.hash);
  assert.notEqual(await hashAnswer('rom3', 'vitner', 'Kanel Pepper Snø', lock.mode), lock.hash);
});

test('feil svar og svar fra feil lås avvises', async () => {
  assert.notEqual(await hashAnswer('rom1', 'kilde', 'PEPPERKAKER'), rom1.locks[0].hash);
  assert.notEqual(await hashAnswer('rom1', 'kilde', 'PEPPER'), rom1.locks[0].hash);
  // Samme svar på en annen lås gir en annen hash (saltet med rom og lås).
  assert.notEqual(await hashAnswer('rom1', 'konsoll', 'PEPPERKAKE'), rom1.locks[0].hash);
  // Nesten-riktige svar på talloppgavene
  const rute = rom2.locks.find((l) => l.id === 'rute');
  for (const near of ['61', '63', '67']) assert.notEqual(await hashAnswer('rom2', 'rute', near), rute.hash);
  const slede = rom2.locks.find((l) => l.id === 'slede');
  assert.notEqual(await hashAnswer('rom2', 'slede', '136'), slede.hash);
});

test('normalize', () => {
  assert.equal(normalize(' Hei på deg! '), 'HEIPÅDEG');
  assert.equal(normalize('snø, kanel og Bjelle', 'set'), 'BJELLE,KANEL,SNØ');
});

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else yield p;
  }
}

test('ingen fasitsvar ligger i klartekst på nettsiden', async () => {
  const forbidden = [/\bMANDELGAVE\b/i, /\bPOLARLYS\b/i, /\bLKBSTD\b/i, /\bMAGNET\b/i, /\bKALENDER\b/i, /\bPEPPERKAKE\b/i];
  for await (const file of walk(SITE)) {
    const src = await readFile(file, 'utf8');
    for (const re of forbidden) assert.doesNotMatch(src, re, `${file} avslører ${re}`);
  }
});
