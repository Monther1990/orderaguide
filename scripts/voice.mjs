#!/usr/bin/env node
// Generates the narration for every step of every topic, in every help language, with ElevenLabs.
// Runs at BUILD time only. The key comes from the environment and is never written anywhere:
//   ELEVENLABS_API_KEY=… node scripts/voice.mjs            generate missing / changed clips
//   node scripts/voice.mjs --dry-run                       count characters, generate nothing
//   node scripts/voice.mjs --sample                        3-step sample per language → audio-samples/
//   node scripts/voice.mjs --lang=bn --topic=admin.inventory   filters (comma lists allowed)
//
// Output: audio/{lang}/{topic-id}/{step}.mp3 (mono, 64 kbps), audio/manifest.json (hash of
// text + voice + model + settings per clip, size, duration), help/audio-durations/{lang}.json
// (seconds per step, bundled so steps last "voice + 0.6 s").
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = Object.fromEntries(process.argv.slice(2).map((a) => {
  const [k, v] = a.replace(/^--/, '').split('=');
  return [k, v ?? true];
}));
const DRY = !!args['dry-run'];
const SAMPLE = !!args.sample;
const OUT = join(ROOT, SAMPLE ? 'audio-samples' : 'audio');
const MANIFEST = join(OUT, 'manifest.json');
const FORMAT = 'mp3_44100_64';

const { topics } = await import(pathToFileURL(join(ROOT, 'help/topics/source.js')).href);
const { LANGS } = await import(pathToFileURL(join(ROOT, 'help/i18n.js')).href);
const { stepText, voiceScreenLang } = await import(pathToFileURL(join(ROOT, 'help/runtime-text.js')).href);
const voices = JSON.parse(readFileSync(join(ROOT, 'voices.json'), 'utf8'));

const wantLangs = args.lang ? String(args.lang).split(',') : LANGS.map((l) => l.code);
const wantTopics = args.topic ? String(args.topic).split(',') : null;
const KEY = process.env.ELEVENLABS_API_KEY;
if (!KEY && !DRY) {
  console.error('ELEVENLABS_API_KEY is not set. Set it in your environment (never in a file in this repo), or use --dry-run.');
  process.exit(1);
}

const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {};

/** Speech text: drop the quote marks around button names (the voice reads them naturally). */
const speakable = (s) => s.replace(/[“”«»"]/g, '').replace(/\s+/g, ' ').trim();

/** Exact MP3 duration by walking the frames (CBR or VBR). */
function mp3Duration(buf) {
  let i = 0;
  if (buf.slice(0, 3).toString() === 'ID3') i = 10 + ((buf[6] & 0x7f) << 21 | (buf[7] & 0x7f) << 14 | (buf[8] & 0x7f) << 7 | (buf[9] & 0x7f));
  const BR = { 1: [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], 2: [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160] };
  const SR = { 3: [44100, 48000, 32000], 2: [22050, 24000, 16000], 0: [11025, 12000, 8000] };
  let samples = 0;
  let rate = 44100;
  while (i + 4 <= buf.length) {
    if (buf[i] !== 0xff || (buf[i + 1] & 0xe0) !== 0xe0) { i++; continue; }
    const ver = (buf[i + 1] >> 3) & 3; // 3 = MPEG1, 2 = MPEG2, 0 = MPEG2.5
    const br = BR[ver === 3 ? 1 : 2][(buf[i + 2] >> 4) & 15];
    const sr = SR[ver]?.[(buf[i + 2] >> 2) & 3];
    if (!br || !sr) { i++; continue; }
    const pad = (buf[i + 2] >> 1) & 1;
    const spf = ver === 3 ? 1152 : 576;
    const len = Math.floor((spf / 8) * br * 1000 / sr) + pad;
    samples += spf;
    rate = sr;
    i += len;
  }
  return Math.round((samples / rate) * 1000) / 1000;
}

async function tts(text, v, lang) {
  const body = { text, model_id: v.model_id, voice_settings: v.voice_settings ?? { stability: 0.6, similarity_boost: 0.75, style: 0, use_speaker_boost: true } };
  if (v.language_code) body.language_code = v.language_code;
  for (let attempt = 1; attempt <= 5; attempt++) {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${v.voice_id}?output_format=${FORMAT}`, {
      method: 'POST',
      headers: { 'xi-api-key': KEY, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
      body: JSON.stringify(body),
    });
    if (res.ok) return Buffer.from(await res.arrayBuffer());
    const msg = await res.text();
    if (res.status === 429 || res.status >= 500) {
      await new Promise((r) => setTimeout(r, 1500 * attempt));
      continue;
    }
    if (res.status === 400 && body.language_code && /language/i.test(msg)) {
      delete body.language_code; // model does not take a language code: let it detect
      continue;
    }
    throw new Error(`ElevenLabs ${res.status} for ${lang}: ${msg.slice(0, 300)}`);
  }
  throw new Error(`ElevenLabs kept failing for ${lang}`);
}

/** Name of the voice, from the account's voices or the shared library (library voices work directly). */
async function checkVoice(lang, v) {
  const own = await fetch(`https://api.elevenlabs.io/v1/voices/${v.voice_id}`, { headers: { 'xi-api-key': KEY } });
  if (own.ok) return (await own.json()).name;
  const lib = await fetch(`https://api.elevenlabs.io/v1/shared-voices?search=${v.voice_id}&page_size=1`, { headers: { 'xi-api-key': KEY } });
  const name = lib.ok ? (await lib.json()).voices?.[0]?.name : null;
  if (!name) console.warn(`! ${lang}: voice ${v.voice_id} not found in the account or the library — trying anyway`);
  return name || v.voice_id;
}

let chars = 0, made = 0, kept = 0, bytes = 0;
const durations = {};

if (SAMPLE) {
  // 3 fixed sentences per language (scripts/voice-samples.json) → audio-samples/{lang}/{n}.mp3
  const samples = JSON.parse(readFileSync(join(ROOT, 'scripts/voice-samples.json'), 'utf8'));
  for (const lang of wantLangs) {
    const v = voices[lang];
    if (!v?.voice_id) { console.warn(`! ${lang}: no voice in voices.json — skipped`); continue; }
    const name = DRY ? '' : await checkVoice(lang, v);
    for (const [i, text] of (samples[lang] || []).entries()) {
      chars += text.length;
      if (DRY) { console.log(`[dry] ${lang}/${i + 1}  ${text}`); continue; }
      const mp3 = await tts(text, v, lang);
      const file = join(OUT, lang, `${i + 1}.mp3`);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, mp3);
      bytes += mp3.length;
      made++;
      console.log(`✓ ${lang}/${i + 1}  ${name}  ${mp3Duration(mp3).toFixed(2)} s  ${text}`);
    }
  }
  console.log(`\nSamples: ${made} clips · ${chars} characters · ${(bytes / 1024).toFixed(0)} KB → ${OUT}`);
  process.exit(0);
}

for (const lang of wantLangs) {
  const v = voices[lang];
  if (v?.voice_id && !DRY) await checkVoice(lang, v);
}
for (const lang of wantLangs) {
  const v = voices[lang];
  if (!v?.voice_id) { console.warn(`! no voice set for ${lang} in voices.json — skipped`); continue; }
  const locale = lang === 'en' || lang === 'ar' ? null : (await import(pathToFileURL(join(ROOT, `help/locales/${lang}.js`)).href)).default;
  const screen = voiceScreenLang(lang);
  durations[lang] = existsSync(join(ROOT, `help/audio-durations/${lang}.json`)) && !SAMPLE
    ? JSON.parse(readFileSync(join(ROOT, `help/audio-durations/${lang}.json`), 'utf8')) : {};
  let list = topics.filter((t) => !wantTopics || wantTopics.some((p) => t.id.startsWith(p)));
  if (SAMPLE) list = list.slice(0, 1);
  for (const topic of list) {
    const n = SAMPLE ? Math.min(3, topic.steps.length) : topic.steps.length;
    const d = durations[lang][topic.id] = (durations[lang][topic.id] || []).slice(0, topic.steps.length);
    for (let i = 0; i < n; i++) {
      const text = speakable(stepText(topic, i, lang, locale, screen));
      const key = `${lang}/${topic.id}/${i + 1}`;
      const file = join(OUT, lang, topic.id, `${i + 1}.mp3`);
      const hash = createHash('sha256').update(JSON.stringify([text, v.voice_id, v.model_id, v.voice_settings ?? null, FORMAT])).digest('hex').slice(0, 16);
      if (manifest[key]?.hash === hash && existsSync(file)) {
        kept++;
        d[i] = manifest[key].duration;
        bytes += statSync(file).size;
        continue;
      }
      chars += text.length;
      if (DRY) { console.log(`[dry] ${key}  (${text.length} chars)  ${text}`); continue; }
      const mp3 = await tts(text, v, lang);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, mp3);
      const duration = mp3Duration(mp3);
      manifest[key] = { hash, chars: text.length, bytes: mp3.length, duration, voice: v.voice_id, model: v.model_id };
      d[i] = duration;
      bytes += mp3.length;
      made++;
      console.log(`✓ ${key}  ${duration.toFixed(2)} s  ${text}`);
      writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1));
    }
  }
  if (!DRY && !SAMPLE) {
    mkdirSync(join(ROOT, 'help/audio-durations'), { recursive: true });
    writeFileSync(join(ROOT, `help/audio-durations/${lang}.json`), JSON.stringify(durations[lang]));
  }
}

const totalChars = Object.values(manifest).reduce((a, m) => a + (m.chars || 0), 0);
console.log(`\n${DRY ? 'Would send' : 'Sent'} ${chars} characters now · ${made} new clips · ${kept} unchanged · ${(bytes / 1048576).toFixed(1)} MB audio`);
if (!DRY) console.log(`Manifest total: ${Object.keys(manifest).length} clips, ${totalChars} characters sent to ElevenLabs overall.`);
