# ORDERA — in-app "How to use" guide

A self-contained help package for the ORDERA apps. A small **"?"** button opens a **How to use**
panel. It lists topic cards by area, and each topic plays as a short animated walkthrough inside a
device frame: an iPhone under 768 px, a desktop monitor above that. The screens inside the frame
are re-creations of the real ORDERA screens, built with React and played live by Remotion. Every
step has a sentence and a voice-over in the viewer's help language (7 languages).

```
help/        the package — copy to frontend/shared/help/
demo/        standalone Vite page that mounts <HelpButton> for each app (npm run dev)
research/    screenshots + notes of the live screens each walkthrough re-creates
audio/       generated narration: audio/{lang}/{topic-id}/{step}.mp3 + manifest.json
scripts/     voice.mjs (ElevenLabs, build time only), gen-locales.mjs, check-i18n.mjs
voices.json  the voice and model used for each help language
```

## Install in an ORDERA app (Vite 8 · React 19)

1. Copy `help/` to `frontend/shared/help/`.
2. Add the peer dependencies to the app (exact versions):
   ```
   npm i remotion@4.0.548 @remotion/player@4.0.548
   ```
3. Put the "?" in the top bar, beside the brand (it sits top-right in English and top-left in
   Arabic, following the app's `dir`):
   ```jsx
   import { HelpButton } from '@shared/help';
   <HelpButton app="admin" lang={lang} route={location.pathname} />
   ```
4. Host the narration: serve the contents of `audio/` at `/help-audio/` with long cache headers
   (`Cache-Control: public, max-age=31536000, immutable`; the files are content-hashed in
   `audio/manifest.json`, and changed clips get regenerated). Only the opened topic's clips in the
   chosen language are ever downloaded. A different path can be passed as `audioBase="/cdn/help-audio/"`.

### API

| Export | Props |
|---|---|
| `HelpButton` | `app` (`admin` · `pos` · `waiter` · `kds` · `qr` · `special-room`), `lang` (`en` · `ar`, the app's language), `route` (current path: opens "Help for this page" first), optional `role` (hides topics whose `roles` don't include it), `audioBase`, `initialTopic`, `className` |
| `HelpPanel` | `app`, `lang`, `onClose`, optional `initialTopic`, `route`, `role`, `audioBase` (the panel without the button) |
| `topics` | the registry (see `help/topics/`); `areas`; `LANGS` |

The button costs almost nothing. The panel, Remotion and each topic load lazily, only when
someone opens them. Everything is scoped under `.ordera-help`. The package makes no network
calls of its own (only the narration files), sends no analytics and fetches no fonts at runtime.

### Behaviour
- Light "day" look always (ORDERA day tokens), whatever theme the app is in.
- The screen inside the device follows the **app language** (EN/AR). The sentence and the voice
  follow the **help language** picked at the top of the panel (remembered per device in
  `localStorage.ordera_help_lang`; default = app language). Sentences quote button names exactly
  as the screen shows them.
- Controls: "3 of 7", the sentence (`aria-live`), segmented progress bar, Back · Replay ·
  Pause/Play · Next · mute (remembered: `ordera_help_muted`). Steps auto-advance and stop at the end.
- No sound before the first tap: a topic only auto-plays when opened by a tap.
- `prefers-reduced-motion: reduce` → no auto-play, no motion: each step's final frame as a still,
  with Next/Back.
- Dialog: focus trap, Esc closes, focus returns to "?"; all controls ≥ 44 px.
- Bengali, Malayalam and Burmese use bundled Noto Sans subsets (woff2, loaded only when chosen);
  Arabic and Persian use Readex Pro and right-to-left layout.

## Remotion licence — owner must confirm before release

Remotion is free for individuals and for companies with **up to 3 people**. Larger companies need
a **Remotion company licence** (https://remotion.dev/license). The player is created with
`acknowledgeRemotionLicense` only to silence the console notice; it does not replace the licence.

## Adding a topic

See [`help/AUTHORING.md`](help/AUTHORING.md). In short: re-create the screen from `research/`,
write 4–8 plain sentences (≤ 90 characters, buttons as `{tokens}`), add the registry entry and the
translations, then run `npm run check:i18n`, `npm run voice` and `npm run build`.

## Narration (ElevenLabs, build time only)

```
ELEVENLABS_API_KEY=…  npm run voice:sample   # 3 steps per language → audio-samples/ (listen first)
ELEVENLABS_API_KEY=…  npm run voice          # everything missing or changed
npm run voice -- --dry-run                   # character count, nothing sent
```
The key is read from the environment only. It is never written to a file, committed or shipped.
Each clip is mono MP3 at 64 kbps. A step lasts **its clip + 0.6 s**, so voice and animation stay
in sync in every language. Re-running only regenerates clips whose text, voice or model changed
(hash in `audio/manifest.json`).

Narration is recorded for the screen language usually paired with each help language (Arabic
screen for `ar`/`fa`, English screen for the others). The sentence shown on screen always uses the
real labels. If someone pairs, say, Bengali help with the Arabic app, the voice says the English
button name while the text shows the Arabic one.

## Status

<!-- STATUS:START -->
| App | Walkthroughs |
|---|---|
| Admin | 128 topics · 745 steps |
| POS | 18 topics · 104 steps |
| Kitchen display | 6 topics · 36 steps |
| Waiter | 10 topics · 65 steps |
| Guest QR menu | 11 topics · 55 steps |
| Special room | 5 topics · 36 steps |
| **Total** | **178 topics · 1041 steps** |

| | |
|---|---|
| Help languages (text) | 8: en, ar, bn, ml, my, sw, fa, tl — every topic, every step |
| Narration generated | en: 1041 clips · ar: 1041 clips (2082 clips) |
| Characters sent to ElevenLabs | 112,855 (plus 1,426 for the 3-sentence voice samples) |
| Audio size | 69.2 MB (mono MP3, 64 kbps) |
| Narration still to record | bn, ml, my, sw, fa, tl — in the coming months (ElevenLabs Creator plan, 121,096 characters/month; ~55k characters per language). Until then those languages play with the sentence on screen. |
| Awaiting native-speaker review | bn (বাংলা), ml (മലയാളം), my (မြန်မာ), sw (Kiswahili), fa (فارسی), tl (Filipino) — all marked `review: true` |

Notes:
- Some on-screen labels show in English on the Arabic screens because the live apps themselves show them only in English (hard-coded strings, not in their translations). Names of dishes, ingredients, vendors and people are the restaurant's own data and stay as typed.
- Parts that had no live data in the demo tenant (e.g. new KDS tickets, the POS shift sheet, Talabat orders, online card payment, refund approval, the punch card, the floor map) are rebuilt from each app's own code and text; research/<app>/NOTES.md marks them.
- Issues seen in the live apps: Inventory → Stock "Low stock" / "Out of stock" filters don't filter correctly (the walkthrough explains the LOW tag instead); the KDS "Printer" panel opens under the header and can't be seen; a few waiter/POS labels stay English in Arabic mode.
<!-- STATUS:END -->

## Research and privacy

`research/<app>/<area>/` holds the notes and screenshots each walkthrough was built from, taken
from the demo restaurant "Saffron Table UAT" in day mode, EN, at 1366 px and 390 px. Screenshots
showing customer or owner contact details, or part of an API key, are **kept out of the
repository** (see `.gitignore`); their NOTES.md describe them with fake values. The walkthroughs use
invented guests, members and numbers only.
