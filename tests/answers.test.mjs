// Validerer at fasiten åpner alle låsene, og at svarsjekken er robust.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { hashAnswer, normalize } from '../site/js/crypto.js';
import { rooms } from '../site/js/gm.js';
import { fasit } from './fasit.mjs';

const [rom1, rom2, rom3, rom4, rom5, rom6, rom7, rom8, , , rom11, , rom13, rom14, rom15, , rom17, , , , rom21, , rom23] = rooms;
const SITE = fileURLToPath(new URL('../site/', import.meta.url));

for (const room of rooms) {
  for (const lock of room.locks) {
    test(`${room.id}/${lock.id}: fasiten «${fasit[room.id][lock.id]}» låser opp`, async () => {
      const hash = await hashAnswer(room.id, lock.id, fasit[room.id][lock.id], lock.mode);
      assert.equal(hash, lock.hash, 'Kjør «npm run hash» for å oppdatere hashene');
    });
  }
}

test('alle rom er med, og alle låser har fasit, unike id-er og minst to hint', () => {
  assert.deepEqual(
    rooms.map((r) => r.id),
    Object.keys(fasit),
    'spillmester-menyen (js/gm.js) og fasiten må ha de samme rommene',
  );
  for (const room of rooms) {
    assert.equal(room.path, `${room.id}/`);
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
  // Fellene i de nye rommene
  const traps = [
    [rom4, 'oppskrift', ['66']], // regnet fra venstre mot høyre
    [rom6, 'kodelas', ['1413', '3142']],
    [rom7, 'broen', ['37']], // den raskeste følger alle
    [rom7, 'glogg', ['10']], // startet med 3-literen
    [rom5, 'sortering', ['ISBJØNN', 'ISBJRRN']], // grensetilfellene 500 g / 10 år / 5000
    [rom11, 'nissen', ['MEJKBA', 'BKJEM']], // med Anne til slutt / feil retning
    [rom14, 'hash', ['lutefisk']],
    [rom15, 'privat', ['2668', '2773']], // φ og n i stedet for d
    [rom17, 'en', ['13+6=26']], // urørt
    [rom17, 'kvadrater', ['30', '14']],
    [rom21, 'isflak', ['14', '10']],
    [rom23, 'sql', ['Dukkehus', 'Teleskop']], // glemte OFFSET / brukte <=
  ];
  for (const [room, lockId, wrong] of traps) {
    const lock = room.locks.find((l) => l.id === lockId);
    for (const w of wrong) assert.notEqual(await hashAnswer(room.id, lockId, w, lock.mode), lock.hash, `${lockId}: ${w}`);
  }
});

test('mengde-svar i de nye rommene tåler rekkefølge og skilletegn', async () => {
  const cases = [
    [rom5, 'postruten', ['Brannstasjonen og Kirka', 'kirka, brannstasjonen']],
    [rom7, 'nim', ['30 28 23 21', '21,23,28,30', '21 og 23 og 28 og 30']],
    [rom8, 'lysbrett', ['E4 D5 D2 C3 B5 B1 A3', 'a3, b1, b5, c3, d2, d5, e4']],
    [rom17, 'to', ['9 - 4 = 5', '9–4=5']],
    [rom13, 'strekkode', ['7 5 2', '2, 5 og 7', '2 og 5 og 7']],
  ];
  for (const [room, lockId, variants] of cases) {
    const lock = room.locks.find((l) => l.id === lockId);
    for (const v of variants) assert.equal(await hashAnswer(room.id, lockId, v, lock.mode), lock.hash, v);
  }
  const nim = rom7.locks.find((l) => l.id === 'nim');
  assert.notEqual(await hashAnswer('rom7', 'nim', '21 23 28', 'set'), nim.hash, 'alle fire må med');
  const ean = rom13.locks.find((l) => l.id === 'strekkode');
  assert.notEqual(await hashAnswer('rom13', 'strekkode', '2 5', 'set'), ean.hash, 'alle tre må med');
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
  const forbidden = [
    /\bMANDELGAVE\b/i, /\bPOLARLYS\b/i, /\bLKBSTD\b/i, /\bMAGNET\b/i, /\bKALENDER\b/i, /\bPEPPERKAKE\b/i,
    /\bMOIP\b/i, /\bLUSEKOFT/i, /\bISBJØRN/i, /\bSUKKERSPINN/i, /\bILSNHJ\b/i, /\b17440\b/, /\bGLITTER\b/i,
    /\bBLINK\b/, /\b10110\b/, /\bBLEKKSPRUT/i, /\bFYRVERKERI/i, /\bENGLER\b/i, /\bSNØKRYSTALL/i,
    /\bKRUMKAKE/i, /\bKANELSTANG/i, /\bSNØFNUGG/i, /\bGAVEKORT/i, /\bMEJKB\b/i, /\bPINNEKJØTT/i, /\bSKIBRILLER/i,
    /\bKAKAOMELK/i, /\bTROLLSKOG/i, /\bTOMTE\b/i, /\bPALLELØFTER/i, /\bPEPPERMYNTE/i, /\bHONNINGKAKE/i,
    /\bKLEMENTIN/i, /\blutefisk13\b/i, /\b821\b/, /\bSLEDETUR/i, /\bMARSIPANGRIS/i, /\bJULESTJERNE\b/i,
    // Rom 16–24. (MISTEL, MANDARIN, KJELKE og GULROT finnes naturlig andre steder, og ISTAP, lurenissen og Sparkesykkel
    // må stå på siden som en del av gåten.)
    /\b75333487\b/, /\bSKIHOPP/i, /19\+6=25/, /\b9-4=5\b/, /\bJULEBUKK/i, /\bHERMELIN/i,
    /\bJULEKLOKKE/i, /\bGULLKANT/i, /\bSPEILBLANK/i, /\bISBRYTER/i, /\bHØVELBENK/i, /\bMØRKETIDA/i,
    /\bBERLINERKRANSER/i, /\bPEISKOS/i, /\bJULEROSE/i, /\bJULEFRED/i,
  ];
  for await (const file of walk(SITE)) {
    const src = await readFile(file, 'utf8');
    for (const re of forbidden) assert.doesNotMatch(src, re, `${file} avslører ${re}`);
  }
});
