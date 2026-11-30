#!/usr/bin/env node
// Regner ut PBKDF2-hashene for fasiten og skriver dem inn i site/romX/data.js.
// Bruk:  node scripts/hash.mjs          (oppdater filene)
//        node scripts/hash.mjs --check  (feiler hvis noe er utdatert)
//        node scripts/hash.mjs rom1 kilde "NYTT SVAR"   (skriv ut én hash)
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { hashAnswer } from '../site/js/crypto.js';
import { fasit } from '../tests/fasit.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);

if (args.length === 3 || args.length === 4) {
  const [roomId, lockId, answer, mode] = args;
  console.log(await hashAnswer(roomId, lockId, answer, mode));
  process.exit(0);
}

const check = args.includes('--check');
let stale = 0;

for (const roomId of Object.keys(fasit)) {
  const file = `${root}site/${roomId}/data.js`;
  let src = await readFile(file, 'utf8');
  const { room } = await import(`../site/${roomId}/data.js`);
  for (const lock of room.locks) {
    const answer = fasit[roomId][lock.id];
    if (answer === undefined) throw new Error(`Mangler fasit for ${roomId}/${lock.id}`);
    const hash = await hashAnswer(roomId, lock.id, answer, lock.mode);
    if (hash !== lock.hash) {
      stale++;
      console.log(`${check ? 'UTDATERT' : 'Oppdaterer'} ${roomId}/${lock.id}`);
      const re = new RegExp(`(id: '${lock.id}',[\\s\\S]*?hash: ')[0-9a-f]{64}(')`);
      src = src.replace(re, `$1${hash}$2`);
    }
  }
  if (!check) await writeFile(file, src);
}

if (check && stale) process.exit(1);
console.log(stale ? `${stale} hash(er) oppdatert.` : 'Alle hasher er oppdatert.');
