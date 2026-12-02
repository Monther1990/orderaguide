#!/usr/bin/env node
// Pulls ORDERA's own EN/AR UI strings out of a built app bundle, so the re-created screens use
// the app's exact Arabic wording.
//   node scripts/extract-ordera-i18n.mjs <path-to-downloaded-bundle.js> <out.json>
// Output: { "<key>": { "en": "…", "ar": "…" } } for every key that has both languages.
import { readFileSync, writeFileSync } from 'node:fs';

const [, , src, out] = process.argv;
if (!src || !out) { console.error('usage: extract-ordera-i18n.mjs <bundle.js> <out.json>'); process.exit(1); }
const code = readFileSync(src, 'utf8');
const AR = /[؀-ۿ]/;
const seen = new Map();
const re = /([A-Za-z_$][\w$]*):(?:`((?:[^`\\]|\\.)*)`|"((?:[^"\\]|\\.)*)")/g;
for (const m of code.matchAll(re)) {
  const key = m[1];
  const val = (m[2] ?? m[3] ?? '').replace(/\\n/g, '\n').replace(/\\"/g, '"');
  if (!val || val.length > 400) continue;
  if (!seen.has(key)) seen.set(key, { en: new Set(), ar: new Set() });
  seen.get(key)[AR.test(val) ? 'ar' : 'en'].add(val);
}
const pairs = {};
for (const [key, v] of seen) {
  if (v.en.size === 1 && v.ar.size === 1) pairs[key] = { en: [...v.en][0], ar: [...v.ar][0] };
}
writeFileSync(out, JSON.stringify(pairs, null, 1));
console.log(`${Object.keys(pairs).length} EN/AR pairs → ${out}`);
