#!/usr/bin/env node
// Legger ?v=<versjon> på alle lokale CSS- og JS-adresser i en ferdig side, før publisering.
// GitHub Pages lar nettlesere mellomlagre filer i 10 minutter. Uten versjon kan en nettleser
// blande ny HTML med gamle moduler rett etter en publisering – og da kan siden knekke.
//
//   node scripts/stamp.mjs site <versjon>
//
// Alle importer må stemples likt: samme modul med og uten ?v= blir to ulike moduler i nettleseren.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HTML_REF = /\b(href|src)="((?![a-z]+:|\/\/|#)[^"?#]+\.(?:css|js))"/g;
const JS_IMPORT = /(\bfrom\s*|\bimport\s*\(\s*|^\s*import\s+)(['"])(\.{1,2}\/[^'"?#]+\.js)\2/gm;

export function stampSource(src, ext, version) {
  const v = encodeURIComponent(version);
  if (ext === '.html') return src.replace(HTML_REF, (_, attr, url) => `${attr}="${url}?v=${v}"`);
  if (ext === '.js') return src.replace(JS_IMPORT, (_, pre, q, url) => `${pre}${q}${url}?v=${v}${q}`);
  return src;
}

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

/** Stempler alle .html- og .js-filer i katalogen. Returnerer antall endrede filer. */
export async function stampDir(dir, version) {
  let changed = 0;
  for await (const file of walk(dir)) {
    const ext = file.slice(file.lastIndexOf('.'));
    if (ext !== '.html' && ext !== '.js') continue;
    const src = await readFile(file, 'utf8');
    const out = stampSource(src, ext, version);
    if (out !== src) {
      await writeFile(file, out);
      changed++;
    }
  }
  return changed;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [dir, version] = process.argv.slice(2);
  if (!dir || !version) {
    console.error('Bruk: node scripts/stamp.mjs <katalog> <versjon>');
    process.exit(1);
  }
  console.log(`Stemplet ${await stampDir(dir, version.slice(0, 12))} filer med ?v=${version.slice(0, 12)}`);
}
