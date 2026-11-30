// Felles hashing av svar. Brukes både i nettleseren og i Node-testene,
// derfor kun avhengig av Web Crypto (globalThis.crypto.subtle).

export const ITERATIONS = 100_000;

/**
 * Gjør svaret uavhengig av store/små bokstaver, mellomrom og tegnsetting.
 * mode "set": rekkefølgen spiller ingen rolle ("Pepper og Kanel" == "kanel, pepper").
 */
export function normalize(answer, mode = 'text') {
  const upper = String(answer).normalize('NFC').toUpperCase();
  if (mode === 'set') {
    return upper
      .split(/[^A-Z0-9ÆØÅ]+/)
      .filter((w) => w && w !== 'OG')
      .sort()
      .join(',');
  }
  return upper.replace(/[^A-Z0-9ÆØÅ]/g, '');
}

export function saltFor(roomId, lockId) {
  return `julegaate|${roomId}|${lockId}`;
}

/** PBKDF2-SHA256 (100k runder) -> hex. Gjør brute force av korte svar tregt. */
export async function hashAnswer(roomId, lockId, answer, mode = 'text') {
  const enc = new TextEncoder();
  const subtle = globalThis.crypto.subtle;
  const key = await subtle.importKey('raw', enc.encode(normalize(answer, mode)), 'PBKDF2', false, [
    'deriveBits',
  ]);
  const bits = await subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(saltFor(roomId, lockId)), iterations: ITERATIONS },
    key,
    256,
  );
  return [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
