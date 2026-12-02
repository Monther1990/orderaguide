#!/usr/bin/env node
// Lists every string still missing a translation, every {token} without a label, every sentence
// over 90 characters, and every help language still waiting for native review.
//   node scripts/check-i18n.mjs            (exit code 1 if anything is missing)
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const imp = (p) => import(pathToFileURL(join(ROOT, p)).href);
const { topics, AREAS } = await imp('help/topics/source.js');
const { LANGS, ALL_STRINGS, STRING_KEYS } = await imp('help/i18n.js');

const problems = [];
const warn = [];

// Panel chrome
for (const l of LANGS) for (const k of STRING_KEYS) if (!ALL_STRINGS[l.code]?.[k]) problems.push(`chrome: ${l.code}.${k} missing`);

// Screen labels: every {en} needs an {ar}
function walkLabels(obj, where) {
  for (const [k, v] of Object.entries(obj || {})) {
    if (v && typeof v === 'object' && 'en' in v) { if (!v.ar) warn.push(`screen AR missing: ${where}.${k} (“${v.en}”)`); }
  }
}
const areaDirs = readdirSync(join(ROOT, 'help/topics/admin'), { withFileTypes: true }).filter((d) => d.isDirectory());
for (const d of areaDirs) {
  try { const m = await imp(`help/topics/admin/${d.name}/labels.js`); walkLabels(m.L, `admin/${d.name}`); } catch { /* no labels file */ }
}
walkLabels((await imp('help/ui/strings.js')).S, 'ui/strings');

// Topics
const locales = {};
for (const l of LANGS) if (l.code !== 'en' && l.code !== 'ar') locales[l.code] = (await imp(`help/locales/${l.code}.js`)).default;
for (const t of topics) {
  for (const f of ['title', 'subtitle', 'about']) for (const c of ['en', 'ar']) if (!t[f]?.[c]) problems.push(`${t.id}: ${f}.${c} missing`);
  t.steps.forEach((s, i) => {
    for (const c of ['en', 'ar']) {
      if (!s[c]) problems.push(`${t.id} step ${i + 1}: ${c} missing`);
      for (const [, tok] of String(s[c] || '').matchAll(/\{(\w+)\}/g)) if (!t.labels?.[tok]) problems.push(`${t.id} step ${i + 1}: {${tok}} has no label`);
    }
    const plain = String(s.en).replace(/\{(\w+)\}/g, (m, k) => `“${t.labels?.[k]?.en ?? k}”`);
    if (plain.length > 90) warn.push(`${t.id} step ${i + 1}: ${plain.length} chars (max 90)`);
  });
  if (t.steps.length < 4 || t.steps.length > 8) warn.push(`${t.id}: ${t.steps.length} steps (want 4–8)`);
  for (const [code, loc] of Object.entries(locales)) {
    const lt = loc.topics?.[t.id];
    if (!lt) { problems.push(`${t.id}: no ${code} translation`); continue; }
    for (const f of ['title', 'subtitle', 'about']) if (!lt[f]) problems.push(`${t.id}: ${code}.${f} missing`);
    if ((lt.steps || []).length !== t.steps.length) problems.push(`${t.id}: ${code} has ${(lt.steps || []).length}/${t.steps.length} steps`);
  }
}
for (const [id, a] of Object.entries(AREAS)) for (const [code, loc] of Object.entries(locales)) if (!loc.areas?.[a.id]) problems.push(`area ${id}: no ${code} translation`);

const review = LANGS.filter((l) => l.review || locales[l.code]?.review).map((l) => `${l.code} (${l.name})`);
console.log(`${topics.length} topics · ${topics.reduce((a, t) => a + t.steps.length, 0)} steps`);
console.log(`Awaiting native review: ${review.join(', ') || 'none'}`);
if (warn.length) console.log(`\nWarnings (${warn.length}):\n  ${warn.join('\n  ')}`);
if (problems.length) { console.log(`\nMissing (${problems.length}):\n  ${problems.join('\n  ')}`); process.exit(1); }
console.log('\nAll strings present.');
