// Små BigInt-verktøy for RSA-hvelvet. Ingen DOM – brukes av kalkulatoren og av konsollen.

export const big = (x) => {
  if (typeof x === 'bigint') return x;
  const s = String(x).replace(/[\s_]/g, '').replace(/n$/, '');
  if (!/^-?\d+$/.test(s)) throw new Error(`«${x}» er ikke et heltall`);
  return BigInt(s);
};

const mod = (a, m) => ((a % m) + m) % m;

export function pow(b, e, m) {
  [b, e, m] = [big(b), big(e), big(m)];
  if (e < 0n) throw new Error('Eksponenten må være positiv');
  let r = 1n;
  b = mod(b, m);
  while (e > 0n) {
    if (e & 1n) r = (r * b) % m;
    b = (b * b) % m;
    e >>= 1n;
  }
  return r;
}

export function gcd(a, b) {
  [a, b] = [big(a), big(b)];
  if (a < 0n) a = -a;
  if (b < 0n) b = -b;
  while (b) [a, b] = [b, a % b];
  return a;
}

export function inv(a, m) {
  [a, m] = [big(a), big(m)];
  let [r0, r1, s0, s1] = [mod(a, m), m, 1n, 0n];
  while (r1) {
    const q = r0 / r1;
    [r0, r1] = [r1, r0 - q * r1];
    [s0, s1] = [s1, s0 - q * s1];
  }
  if (r0 !== 1n) throw new Error(`${a} har ingen invers mod ${m} (gcd = ${r0})`);
  return mod(s0, m);
}

/** Heltallsdel av k-te rot. */
export function rot(n, k = 2) {
  [n, k] = [big(n), big(k)];
  if (n < 0n || k < 1n) throw new Error('Trenger n ≥ 0 og k ≥ 1');
  if (n < 2n) return n;
  let lo = 0n;
  let hi = 1n << (BigInt(n.toString(2).length) / k + 1n);
  while (lo < hi) {
    const mid = (lo + hi + 1n) / 2n;
    if (mid ** k <= n) lo = mid;
    else hi = mid - 1n;
  }
  return lo;
}

export const isqrt = (n) => rot(n, 2);

/** Tall → tekst (bytes i UTF-8, stortallet lest som heksadesimalt). */
export function tilTekst(m) {
  let hex = big(m).toString(16);
  if (hex.length % 2) hex = '0' + hex;
  const bytes = new Uint8Array(hex.match(/../g).map((h) => parseInt(h, 16)));
  return new TextDecoder().decode(bytes);
}

/** Tekst → tall. */
export function tilTall(tekst) {
  const hex = [...new TextEncoder().encode(String(tekst))].map((b) => b.toString(16).padStart(2, '0')).join('');
  return hex ? BigInt('0x' + hex) : 0n;
}
