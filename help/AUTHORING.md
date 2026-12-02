# Writing a walkthrough (topic)

Every topic is one Remotion composition: a re-created ORDERA screen that changes step by step
while a soft finger dot taps through it. Study `topics/admin/inventory/` first — it is the
reference: `labels.js` → `screens.jsx` → one file per topic → `index.js` (registry entries).

## Files of an area (`topics/<app>/<area>/`)

| File | What goes in it |
|---|---|
| `labels.js` | `export const L = { key: { en: '…', ar: '…' } }` — EVERY piece of text shown on the re-created screens, copied exactly from the live app (research/…/NOTES.md). Arabic from the Arabic research pass; leave `ar` out if not known yet (falls back to EN and `npm run check:i18n` lists it). |
| `screens.jsx` | Reusable screen parts for this area (page with its tabs, lists, drawers, forms) taking a small state object, e.g. `<GrnDrawer st={{ open, vendor, … }} />`. Use `ui/kit.jsx` pieces (Btn, Field, Select, Checkbox, Table, Tag, Drawer, Toast, Money, Rial, PageTabs, Label) and `ui/AdminShell.jsx`. |
| `<topic>.jsx` | `export default function X() { const s = useStage(); … }` — derives the screen state from the step clock and renders screens + `<Finger moves={…} />`. |
| `index.js` | `export const area = { id, title:{en,ar}, description:{en,ar} }` and `export const topics = [ … ]` (registry entries, see below). Then add the module to `topics/source.js` (`topics/index.js` is generated from it by `scripts/build-registry.mjs`). |

## The step clock — `const s = useStage()`

- `s.step`, `s.local` — current step index and frame inside it (30 fps).
- `s.after(step, f)` — true once frame `f` of `step` has been reached. Use for on/off state.
- `s.prog(step, f, dur)` — eased 0→1 from (step, f) over `dur` frames. Use for drawers, fades.
- `s.typed('text', step, f, cps)` — text typed in from (step, f).
- `s.tx({en, ar})` — screen text in the app language. `s.ar`, `s.phone` — layout switches.
- `s.target('id')` — ref callback; put it on anything the finger moves to
  (`<Btn tid="new-grn">`, `<Field tid=…>`, `<Select tid=… optionTid=…>` already do).

Keep each step's action inside its first ~70 frames: a step lasts *voice length + 0.6 s* (never
less than its `frames` value), and voices differ by language. State must be a pure function of the
frame (no React state, no effects) so seeking, Back and Replay always show the right picture.

## The finger

`<Finger moves={[[step, frame, 'target-id', tap = true], …]} />` — glides to the target in the
14 frames before (step, frame) and taps. Positions are measured from the real elements, so the same
moves work on the desktop (1280×800) and phone (390×844) layouts, and in Arabic (mirrored) too.
Make the screen state change 1–2 frames AFTER the tap frame (e.g. tap at `[1, 16]`, drawer
`s.prog(1, 18, 14)`).

## Registry entry (in the area's `index.js`)

```js
{
  id: 'admin.inventory.purchases-grn',   // app.area.topic — stable, never renamed
  app: 'admin', area: 'inventory', route: '/inventory', icon: 'truck',   // icons.jsx names
  title:    { en: 'Purchases & GRN', ar: '…' },
  subtitle: { en: 'Record a delivery with a photo of the invoice', ar: '…' },   // one line
  about:    { en: 'What this screen is for, in 1–2 plain sentences.', ar: '…' },
  labels:   { newGrn: L.newGrn, record: L.record },      // tokens used in the sentences
  steps: [ { frames: 90, en: 'When a delivery arrives, tap {newGrn}.', ar: 'عند وصول التوريد، اضغط {newGrn}.' }, … ],
  component: lazy(() => import('./purchases-grn.jsx')),
  roles: ['restaurant_owner', 'branch_manager'],
  // device: 'desktop' | 'phone'   ← only for POS/KDS (desktop) and waiter/QR (phone) topics
}
```

### Sentences
- 4–8 steps. Each ≤ 90 characters, plain words a cashier understands, no technical terms.
- Step 1 says what the screen/tab is FOR (the owner wants every part explained).
- Name on-screen buttons ONLY through `{tokens}` defined in `labels` — the panel fills in the label
  exactly as the screen shows it (EN or AR) and puts it in quotes. Never type a button name inline.
- Restaurant words: bill, table, kitchen, delivery, stock, dish. Money: 3 decimals, Latin digits.

## Other help languages (`locales/<lang>.js`)

```js
export default {
  review: true,
  areas:  { inventory: { title: '…', description: '…' } },
  topics: { 'admin.inventory.purchases-grn': { title: '…', subtitle: '…', about: '…', steps: ['…{newGrn}…', …] } },
};
```
Same `{tokens}` as the English sentence. Translate from English; keep it simple.

## Check
`npm run check:i18n` (missing strings, long sentences) · `npm run build` · `npm run dev`
(demo at http://localhost:5199 — open the topic at 1366 px and at 390 px, EN and ع).
