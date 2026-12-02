// Re-created Inventory screens (Saffron Table UAT demo data) — shared parts + the Stock tab.
// Other tabs live in screens-*.jsx. Everything is a pure function of the state passed in.
import { useLayoutEffect, useRef, useState } from 'react';
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { Btn, C, Checkbox, F, Table, Tag, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { L, fill } from './labels.js';

export const INV_TABS = [
  { id: 'stock', label: L.tabStock },
  { id: 'purchases', label: L.tabPurchases },
  { id: 'adjustments', label: L.tabAdjustments },
  { id: 'stocktake', label: L.tabStocktake },
  { id: 'transfers', label: L.tabTransfers },
  { id: 'ingredients', label: L.tabIngredients },
  { id: 'recipes', label: L.tabRecipes },
  { id: 'production', label: L.tabProduction },
  { id: 'vendors', label: L.tabVendors },
  { id: 'storage', label: L.tabStorage },
  { id: 'packaging', label: L.tabPackaging },
];

const num = { fontFamily: F.ui, fontWeight: 600 };
export const NUM = num;

/**
 * Scroll that follows a plan of targets: [[step, frame, targetId | px, dur]].
 * Each entry glides the container so the target's top sits at `top` px from the screen top.
 * Positions are measured (like the finger), so it works for phone / desktop / Arabic alike.
 */
export function useScroll(plan, top) {
  const s = useStage();
  const [ys, setYs] = useState({});
  const applied = useRef(0);
  let v = 0;
  for (const [st, f, id, dur = 16, at] of plan) {
    const p = s.prog(st, f, dur);
    if (p <= 0) break;
    const goal = typeof id === 'number' ? id : ys[id] != null ? Math.max(0, ys[id] - (at ?? top)) : null;
    if (goal == null) continue;
    v += (goal - v) * p;
  }
  applied.current = v;
  useLayoutEffect(() => {
    const root = s.rootRef.current;
    if (!root) return;
    const rr = root.getBoundingClientRect();
    const scale = rr.width / root.offsetWidth || 1;
    const next = { ...ys };
    let changed = false;
    for (const [, , id] of plan) {
      if (typeof id !== 'string') continue;
      const el = s.targets.current.get(id);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (!r.width && !r.height) continue;
      const y = (r.top - rr.top) / scale + applied.current;
      if (next[id] == null || Math.abs(next[id] - y) > 0.5) { next[id] = y; changed = true; }
    }
    if (changed) setYs(next);
  });
  return v;
}

/** The Inventory page: title, the 11 tabs (wrapping pills on desktop, 3-column grid on phone). */
export function InventoryPage({ tab, children, scroll = 0, glow }) {
  const s = useStage();
  return (
    <AdminShell active="inventory" title={s.tx(L.inventory)} scroll={scroll}>
      <div style={s.phone ? { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 7, marginBottom: 18 } : { display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 20 }}>
        {INV_TABS.map((t) => {
          const on = t.id === tab || t.id === glow;
          return (
            <Btn
              key={t.id}
              kind="tab"
              active={on}
              tid={`tab-${t.id}`}
              style={s.phone ? { height: 44, padding: '0 4px', fontSize: s.ar ? 12 : 10.5 } : undefined}
            >
              {s.tx(t.label)}
            </Btn>
          );
        })}
      </div>
      <div style={{ height: 1, background: C.border, margin: '-4px 0 20px' }} />
      {children}
    </AdminShell>
  );
}

/** Standard scroll for a phone topic: after the tab tap, bring the tab's own heading up. */
export function useTabScroll(extra = [], top) {
  const s = useStage();
  const plan = s.phone ? [[0, 40, 'sec-head', 16], ...extra] : extra;
  return useScroll(plan, top ?? (s.phone ? 120 : 110));
}

/** Black primary button used at the top-right of every tab (wraps to 2 lines on phone). */
export function PrimaryBtn({ tid, children, pressed }) {
  const s = useStage();
  return (
    <span
      ref={tid ? s.target(tid) : undefined}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
        minHeight: s.phone ? 60 : 48, width: s.phone ? 132 : undefined, padding: s.phone ? '8px 10px' : '0 22px',
        background: C.ink, color: C.base, borderRadius: 2, ...caps(s.ar), letterSpacing: s.ar ? 0 : '0.12em',
        lineHeight: 1.5, whiteSpace: s.phone ? 'normal' : 'nowrap', flex: 'none', transform: pressed ? 'scale(0.97)' : undefined,
      }}
    >
      {children}
    </span>
  );
}

/** Section heading inside a tab: Cormorant title + muted uppercase line + action on the right. */
export function SectionHead({ title, sub, action, subCase }) {
  const s = useStage();
  return (
    <div ref={s.target('sec-head')} style={{ display: 'flex', alignItems: s.phone ? 'flex-start' : 'center', gap: 12, marginBottom: 18 }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ ...display(s.ar, 24, 300) }}>{title}</div>
        {sub && (
          <div style={{ ...caps(s.ar), color: C.muted, marginTop: 4, lineHeight: 1.6, ...(subCase ? { textTransform: 'none', letterSpacing: 0, fontSize: 11 } : {}) }}>
            {sub}
          </div>
        )}
      </div>
      {action}
    </div>
  );
}

/** Italic Cormorant empty-state line. */
export function Empty({ children, style }) {
  const s = useStage();
  return (
    <div style={{ textAlign: 'center', fontFamily: s.ar ? F.ar : F.display, fontStyle: s.ar ? 'normal' : 'italic', fontSize: s.ar ? 13 : 17, color: C.muted, padding: '40px 0', ...style }}>
      {children}
    </div>
  );
}

/** Hairline card (#fdfbf8). */
export function Card({ children, style, tid, glow }) {
  const s = useStage();
  return (
    <div ref={tid ? s.target(tid) : undefined} style={{ background: C.surface, border: `1px solid ${glow ? C.accentBorder : C.border}`, boxShadow: glow ? `0 0 0 3px ${C.tint}` : 'none', borderRadius: 4, ...style }}>
      {children}
    </div>
  );
}

/** Small uppercase label for inside cards / forms. */
export function Cap({ children, style, size = 11 }) {
  const s = useStage();
  return <div style={{ ...caps(s.ar, size), color: C.muted, ...style }}>{children}</div>;
}

/** Plain help line (11px muted, sentence case). */
export function Help({ children, style, upper }) {
  const s = useStage();
  return (
    <div style={{ ...(upper ? caps(s.ar) : { fontFamily: s.ar ? F.ar : F.ui, fontSize: 11, fontWeight: 500 }), color: C.muted, lineHeight: 1.55, ...style }}>
      {children}
    </div>
  );
}

/** Crimson-outline small button (+ ADD LINE, + ADD INGREDIENT…). */
export function AddBtn({ tid, children, style }) {
  return <Btn kind="accent" size="sm" tid={tid} style={{ borderColor: C.accentBorder, ...style }}>{children}</Btn>;
}

/** Underline input as used in tables and lines. */
export function UInput({ value, ph, focus, tid, width = 64, size = 14, style, strong = true, color }) {
  const s = useStage();
  const blink = focus && Math.floor(s.frame / 15) % 2 === 0;
  return (
    <span
      ref={tid ? s.target(tid) : undefined}
      dir="ltr"
      style={{
        display: 'inline-flex', alignItems: 'center', width, height: 32, padding: '0 6px', boxSizing: 'border-box',
        borderBottom: `1px solid ${focus ? C.accentSoft : C.strong}`, boxShadow: focus ? `0 1px 0 ${C.accentSoft}` : 'none',
        fontFamily: F.ui, fontSize: size, fontWeight: value && strong ? 600 : 400, color: value ? color || C.ink : C.muted, whiteSpace: 'nowrap', overflow: 'hidden', ...style,
      }}
    >
      {value || ph}
      {focus && <span style={{ display: 'inline-block', width: 1.5, height: 16, marginInlineStart: 1, background: blink ? C.ink : 'transparent' }} />}
    </span>
  );
}

export function XIcon({ size = 12, color = C.muted }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" stroke={color} strokeWidth="1.3" style={{ flex: 'none' }}>
      <path d="M2 2l8 8M10 2l-8 8" />
    </svg>
  );
}
export function CameraIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 8h3l2-2.5h6L17 8h3v11H4zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" /></svg>
  );
}
export function ClipIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 11.5l-7.8 7.8a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4L15 6.9" /></svg>
  );
}
export function Check({ color = C.accentSoft }) {
  return <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke={color} strokeWidth="1.6"><path d="M2 6.5l2.5 2.5L10 3" /></svg>;
}

/**
 * Boxed dropdown (34px) with an optional searchable list (TYPE TO SEARCH… on top, ✓ on the chosen row).
 * options: strings. open: 0→1.
 */
export function Picker({ value, tid, open = 0, options = [], chosen = -1, optionTid, search, searchText, style, width, muted, h = 34 }) {
  const s = useStage();
  return (
    <div style={{ position: 'relative', width, ...style }}>
      <div
        ref={tid ? s.target(tid) : undefined}
        style={{
          display: 'flex', alignItems: 'center', height: h, padding: '0 10px', gap: 8, background: C.elevated, boxSizing: 'border-box',
          border: `1px solid ${open > 0.5 ? C.accentSoft : C.strong}`, borderRadius: 2, ...caps(s.ar), color: muted ? C.muted : C.ink,
        }}
      >
        <span dir="auto" style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', textAlign: s.ar ? 'right' : 'left' }}>{value}</span>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke={C.muted} strokeWidth="1.3"><path d="M2 3.5l3 3 3-3" /></svg>
      </div>
      {open > 0 && (
        <div
          style={{
            position: 'absolute', zIndex: 25, insetInlineStart: 0, minWidth: '100%', top: '100%', marginTop: 2, background: C.elevated,
            border: `1px solid ${C.strong}`, borderRadius: 2, boxShadow: '0 10px 24px -12px rgba(10,8,5,.35)',
            opacity: open, transform: `translateY(${(1 - open) * -6}px)`,
          }}
        >
          {search && (
            <div style={{ margin: '6px 10px 4px', padding: '7px 2px', borderBottom: `1px solid ${C.accentSoft}`, ...caps(s.ar), color: searchText ? C.ink : C.muted }}>
              {searchText || s.tx(L.typeToSearch)}
            </div>
          )}
          {options.map((o, i) => (
            <div
              key={i}
              ref={optionTid ? s.target(`${optionTid}-${i}`) : undefined}
              style={{ display: 'flex', alignItems: 'center', gap: 8, height: 34, padding: '0 12px', ...caps(s.ar), whiteSpace: 'nowrap', color: i === chosen ? C.accentSoft : C.ink2, background: i === chosen ? C.tint : 'transparent' }}
            >
              <span dir="auto" style={{ flex: 1, textAlign: s.ar ? 'right' : 'left' }}>{o}</span>
              {i === chosen && <Check />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/** ORDERA switch (44×26, crimson when on). */
export function Switch({ on, tid }) {
  const s = useStage();
  return (
    <span ref={tid ? s.target(tid) : undefined} style={{ position: 'relative', display: 'inline-block', width: 44, height: 26, borderRadius: 13, flex: 'none', background: on ? C.accent : 'rgba(10,8,5,0.12)', border: `1px solid ${on ? C.accent : C.strong}`, boxSizing: 'border-box' }}>
      <span style={{ position: 'absolute', top: 3, insetInlineStart: on ? 21 : 3, width: 18, height: 18, borderRadius: '50%', background: on ? '#fff' : C.ink2 }} />
    </span>
  );
}

/** Pill chip (order types, quick picks). */
export function Chip({ on, children, tid, h = 29 }) {
  const s = useStage();
  return (
    <span
      ref={tid ? s.target(tid) : undefined}
      style={{
        display: 'inline-flex', alignItems: 'center', height: h, padding: '0 12px', borderRadius: 999, fontSize: 12, fontFamily: s.ar ? F.ar : F.ui,
        border: `1px solid ${on ? C.accentBorder : C.strong}`, background: on ? C.tint : 'transparent', color: on ? C.accentSoft : C.muted, whiteSpace: 'nowrap',
      }}
    >
      {children}
    </span>
  );
}

/** Two 48px attachment buttons: Take photo | Photo or PDF. */
export function AttachButtons({ photoTid, dashed }) {
  const s = useStage();
  const box = { flex: 1, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, border: `1px solid ${C.strong}`, borderRadius: 2, fontSize: 13, color: C.ink2, fontFamily: s.ar ? F.ar : F.ui };
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <span ref={photoTid ? s.target(photoTid) : undefined} style={box}><CameraIcon /> {s.tx(L.takePhoto)}</span>
      <span style={{ ...box, ...(dashed ? { border: `1px dashed ${C.accentSoft}`, color: C.accentSoft } : {}) }}><ClipIcon /> {s.tx(L.photoOrPdf)}</span>
    </div>
  );
}

export function InvoiceThumb({ w = 44, h = 56, rotate = -3 }) {
  return (
    <span style={{ width: w, height: h, flex: 'none', background: '#fff', border: `1px solid ${C.strong}`, borderRadius: 2, padding: '6px 6px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: Math.max(2, h / 16), transform: `rotate(${rotate}deg)` }}>
      {[0.5, 0.7, 0.4, 0.7, 0.6, 0.3].map((p, i) => (
        <span key={i} style={{ height: 2, width: `${p * 100}%`, background: i === 0 ? C.accent : 'rgba(10,8,5,.25)' }} />
      ))}
    </span>
  );
}

/** Photo just taken, shown under the attach buttons. */
export function AttachedPhoto({ show, name }) {
  const s = useStage();
  if (show <= 0) return null;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10, opacity: show, transform: `scale(${0.9 + show * 0.1})` }}>
      <InvoiceThumb />
      <div dir="ltr" style={{ fontSize: 12, color: C.ink2, fontFamily: F.ui }}>
        {name}
        <div style={{ ...caps(s.ar, 10), color: C.muted }}>1 {s.tx(L.page)}</div>
      </div>
    </div>
  );
}

/** Document line: [picker] [qty] [cost?] ✕ */
export function DocLine({ value, muted, tidPrefix, qty, qtyPh, qtyFocus, cost, costPh, costFocus, open = 0, options, chosen, search, searchText, last }) {
  const s = useStage();
  const iw = s.phone ? 58 : 76;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: last ? 10 : 8 }}>
      <Picker value={value} muted={muted} tid={tidPrefix ? `${tidPrefix}-item` : undefined} open={open} options={options} chosen={chosen} optionTid={tidPrefix ? `${tidPrefix}-opt` : undefined} search={search} searchText={searchText} style={{ flex: 1, minWidth: 0 }} />
      <UInput value={qty} ph={qtyPh ?? s.tx(L.qty)} focus={qtyFocus} tid={tidPrefix ? `${tidPrefix}-qty` : undefined} width={iw} />
      {costPh !== null && <UInput value={cost} ph={costPh ?? s.tx(L.cost)} focus={costFocus} tid={tidPrefix ? `${tidPrefix}-cost` : undefined} width={iw} />}
      <XIcon />
    </div>
  );
}

/** Bottom sheet (phone): grab handle, white, rounded top. open 0→1. */
export function BottomSheet({ open, children, footer }) {
  if (open <= 0) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 30 }}>
      <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: open * 0.6 }} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, maxHeight: '86%', background: C.elevated, borderRadius: '14px 14px 0 0', transform: `translateY(${(1 - open) * 100}%)`, display: 'flex', flexDirection: 'column', boxShadow: '0 -10px 40px -12px rgba(10,8,5,.35)' }}>
        <div style={{ width: 40, height: 4, borderRadius: 2, background: 'rgba(10,8,5,.18)', margin: '10px auto 6px' }} />
        <div style={{ padding: '6px 24px 12px', overflow: 'hidden', flex: 1 }}>{children}</div>
        {footer && <div style={{ padding: '12px 24px 22px', display: 'flex', gap: 8 }}>{footer}</div>}
      </div>
    </div>
  );
}

/** Side panel 400px, no backdrop (Stock History / Log). Phone: bottom sheet. */
export function SidePanel({ open, title, children, closeTid }) {
  const s = useStage();
  if (open <= 0) return null;
  if (s.phone) {
    return (
      <BottomSheet open={open}>
        <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 10 }}>
          <div style={{ flex: 1, ...display(s.ar, 24, 300) }}>{title}</div>
          <span ref={closeTid ? s.target(closeTid) : undefined} style={{ ...caps(s.ar), color: C.muted, paddingTop: 8 }}>{s.tx(L.close)}</span>
        </div>
        {children}
      </BottomSheet>
    );
  }
  return (
    <div style={{ position: 'absolute', top: 0, bottom: 0, insetInlineEnd: 0, width: 400, zIndex: 30, background: C.elevated, borderInlineStart: `1px solid ${C.border}`, boxShadow: '0 12px 40px rgba(10,8,5,.14)', transform: `translateX(${(1 - open) * (s.ar ? -100 : 100)}%)`, padding: '22px 24px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 14 }}>
        <div style={{ flex: 1, ...display(s.ar, 24, 300) }}>{title}</div>
        <span ref={closeTid ? s.target(closeTid) : undefined} style={{ ...caps(s.ar), color: C.muted, paddingTop: 8 }}>{s.tx(L.close)}</span>
      </div>
      {children}
    </div>
  );
}

/** Highlight ring that pulses around something (0→1→0). */
export function pulse(s, step, f, dur = 40) {
  const p = s.prog(step, f, dur);
  return p > 0 && p < 1 ? Math.sin(p * Math.PI) : 0;
}

// ======================================================================================
// Stock
// ======================================================================================
export const STOCK_ROWS = [
  { name: 'Chargrilled Mishkak Platter', own: true, stock: '37', min: '5', max: '—', cost: '1.650' },
  { name: 'Grilled Tiger Prawns', recipe: true, stock: '≈ 17', min: '7', max: '87', cost: '2.336', limit: 'Tiger Prawns' },
  { name: 'Hammour in Spinach Cream', recipe: true, stock: '≈ 13', min: '9', max: '22', cost: '2.331' },
  { name: 'Lamb Madfoon', recipe: true, stock: '≈ 22', min: '8', max: '71', cost: '2.095' },
  { name: 'Lamb Sambousek', recipe: true, stock: '≈ 28', min: '12', max: '153', cost: '0.413' },
  { name: 'Premium Charcoal Service', recipe: true, stock: '≈ 66', min: '10', max: '—', cost: '0.257' },
  { name: 'Roasted Garlic Hummus', recipe: true, low: true, stock: '≈ 19', min: '19', max: '42', cost: '0.356' },
  { name: 'Saffron Chicken Machboos', recipe: true, stock: '≈ 33', min: '4', max: '71', cost: '1.499' },
  { name: 'Saffron Karak', recipe: true, low: true, stock: '≈ 36', min: '36', max: '201', cost: '0.219' },
  { name: 'Saffron Garden Bowl', untracked: true },
];

/** Limiting-ingredient cards for Grilled Tiger Prawns (phone sheet). */
const PRAWN_INGS = [
  { name: 'Tiger Prawns', plates: 17, pct: 0.06, on: '4.3 kg', per: '0.25 kg', limits: true },
  { name: 'Basmati Rice', plates: 87, pct: 0.25, on: '15.78 kg', per: '0.18 kg' },
  { name: 'Olive Oil', plates: 277, pct: 0.8, on: '4.17 l', per: '0.01 l' },
  { name: 'Saffron', plates: 348, pct: 1, on: '27.86 g', per: '0.08 g' },
];

/**
 * Stock tab.
 * st = { restock, restockFocus, added, min, minFocus, autoOn, focusRow, lowPulse, tip, prawnsDrop, bannerGlow }
 */
export function StockView({ st = {} }) {
  const s = useStage();
  const rows = STOCK_ROWS;
  const filters = [
    { id: 'all', label: L.fAll },
    { id: 'low', label: L.fLow },
    { id: 'out', label: L.fOut },
    { id: 'untracked', label: L.fUntracked },
  ];
  const ownStock = st.added ? '57' : '37';
  const ownMin = st.min ?? '5';
  const stockOf = (r) => (r.name === 'Grilled Tiger Prawns' && st.prawnsDrop ? '≈ 16' : r.stock);
  const lowTag = (r) => r.low && (
    <span ref={r.name === 'Roasted Garlic Hummus' ? s.target('low-6') : undefined} style={{ display: 'inline-flex', borderRadius: 2, boxShadow: st.lowPulse ? `0 0 0 ${3 + st.lowPulse * 4}px rgba(181,112,26,${0.25 * st.lowPulse})` : 'none' }}>
      <Tag tone="amber">{s.tx(L.tagLow)}</Tag>
    </span>
  );
  return (
    <>
      <div
        ref={s.target('stock-banner')}
        style={{ padding: '9px 14px', border: `1px solid ${st.bannerGlow ? C.accentBorder : C.strong}`, background: st.bannerGlow ? C.tint : 'transparent', borderRadius: 2, fontFamily: s.ar ? F.ar : F.ui, fontSize: s.phone ? 12 : 11, color: C.ink2, lineHeight: 1.6, marginBottom: 18 }}
      >
        {s.tx(L.stockBanner)}
      </div>
      <div ref={s.target('stock-filters')} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
        {filters.map((f) => (
          <Btn key={f.id} kind="tab" active={f.id === 'all'} tid={`filter-${f.id}`} style={s.phone ? { height: 38 } : undefined}>{s.tx(f.label)}</Btn>
        ))}
      </div>
      {s.phone ? (
        <PhoneStockTable rows={rows} st={st} ownStock={ownStock} ownMin={ownMin} stockOf={stockOf} lowTag={lowTag} />
      ) : (
        <Table
          highlight={st.focusRow ?? -1}
          rowH={50}
          cols={[
            { h: s.tx(L.colItem) }, { h: s.tx(L.colInStock), w: 82 }, { h: s.tx(L.colMin), w: 60 }, { h: s.tx(L.colMax), w: 60 },
            { h: s.tx(L.colAvgCost), w: 76 }, { h: s.tx(L.colAutoDisable), w: 96 }, { h: s.tx(L.colRestock), w: 132 }, { h: '', w: 60 },
          ]}
          rows={rows.map((r, i) => ({
            tid: `row-${i}`,
            cells: r.untracked
              ? [r.name, <Btn kind="ghost" size="sm" key="t" style={{ border: `1px dashed ${C.strong}` }}>{s.tx(L.track)}</Btn>, '', '', '', '',
                  <RestockCell key="r" />, <Btn kind="ghost" size="sm" key="h">{s.tx(L.history)}</Btn>]
              : [
                  <span key="n" style={{ display: 'inline-flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                    {r.name}
                    {r.recipe && <Tag tone="amber">{s.tx(L.tagRecipe)}</Tag>}
                    {lowTag(r)}
                  </span>,
                  r.own ? <Box key="s" tid="own-stock" value={ownStock} /> : (
                    <span key="s" ref={s.target(`instock-${i}`)} style={{ position: 'relative', display: 'inline-block' }}>
                      <b dir="ltr" style={{ ...num, color: r.low ? C.warning : C.ink, unicodeBidi: 'isolate' }}>{stockOf(r)}</b>
                      {r.limit && st.tip > 0 && <Tooltip show={st.tip}>{s.tx(L.limitedByPrawns)}</Tooltip>}
                    </span>
                  ),
                  r.own ? <Box key="m" tid="own-min" value={ownMin} focus={st.minFocus} /> : <span key="m" style={{ ...num, color: C.muted }}>{r.min}</span>,
                  r.own ? <Box key="x" value={r.max} /> : <span key="x" style={{ ...num, color: C.muted }}>{r.max}</span>,
                  <span key="c" style={{ ...num, color: C.muted }}>{r.cost}</span>,
                  r.own ? <Checkbox key="a" checked={st.autoOn} tid="own-auto" /> : <span key="a" style={{ ...caps(s.ar), color: C.muted }}>{s.tx(L.auto)}</span>,
                  r.own ? <RestockCell key="r" own value={st.restock} focus={st.restockFocus} /> : (
                    <Btn kind="accent" size="sm" key="i" tid={`ing-${i}`} style={{ border: `1px dashed ${C.accentBorder}`, padding: '0 8px' }}>{s.tx(L.ingredientsArrow)}</Btn>
                  ),
                  <Btn kind={r.own ? 'ghost' : 'outline'} size="sm" key="l" tid={`log-${i}`} style={r.own ? undefined : { height: 34, padding: '0 9px' }}>{s.tx(r.own ? L.history : L.log)}</Btn>,
                ],
          }))}
        />
      )}
    </>
  );
}

function PhoneStockTable({ rows, st, ownStock, ownMin, stockOf, lowTag }) {
  const s = useStage();
  const cell = { flex: '0 0 62px', textAlign: 'center' };
  return (
    <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, overflow: 'hidden' }}>
      <div style={{ display: 'flex', height: 38, alignItems: 'center', borderBottom: `1px solid ${C.border}`, ...caps(s.ar), color: C.muted }}>
        <span style={{ flex: 1, textAlign: 'center' }}>{s.tx(L.colItem)}</span>
        <span style={{ ...cell, flex: '0 0 78px' }}>{s.tx(L.colInStock)}</span>
        <span style={cell}>{s.tx(L.colMin)}</span>
        <span style={cell}>{s.tx(L.colMax)}</span>
      </div>
      {rows.filter((r) => !r.untracked).map((r, i) => (
        <div key={r.name} ref={s.target(`row-${i}`)} style={{ display: 'flex', alignItems: 'center', minHeight: 64, padding: '10px 0', borderBottom: `1px solid ${C.border}`, background: st.focusRow === i ? C.tint : 'transparent' }}>
          <div style={{ flex: 1, minWidth: 0, padding: '0 12px', fontSize: 14, lineHeight: 1.35 }}>
            {r.name}
            {(r.recipe || r.low) && (
              <div style={{ display: 'flex', gap: 6, marginTop: 4, flexWrap: 'wrap' }}>
                {r.recipe && <Tag tone="amber">{s.tx(L.tagRecipe)}</Tag>}
                {lowTag(r)}
              </div>
            )}
            <div style={{ fontSize: 12, color: C.muted, marginTop: 3 }}>{s.tx(L.colAvgCost)} <span style={{ fontFamily: F.ui }}>{r.cost}</span></div>
          </div>
          <b dir="ltr" style={{ ...cell, flex: '0 0 78px', ...num, fontSize: 14, color: r.low ? C.warning : C.ink }}>{r.own ? ownStock : stockOf(r)}</b>
          <span style={{ ...cell, ...num, fontSize: 14, color: r.own ? C.ink : C.muted }}>{r.own ? ownMin : r.min}</span>
          <span style={{ ...cell, ...num, fontSize: 14, color: C.muted }}>{r.max}</span>
        </div>
      ))}
    </div>
  );
}

function Tooltip({ show, children }) {
  const s = useStage();
  return (
    <span style={{ position: 'absolute', top: '100%', insetInlineStart: -10, marginTop: 8, zIndex: 5, whiteSpace: 'nowrap', padding: '6px 9px', background: C.ink, color: C.base, borderRadius: 3, fontSize: 12, fontFamily: s.ar ? F.ar : F.ui, opacity: show, transform: `translateY(${(1 - show) * 4}px)` }}>
      {children}
    </span>
  );
}

function Box({ value, tid, focus }) {
  const s = useStage();
  return (
    <span ref={tid ? s.target(tid) : undefined} style={{ display: 'inline-block', minWidth: 48, padding: '5px 4px', borderBottom: `1px solid ${focus ? C.accentSoft : C.strong}`, ...num, fontSize: 13 }}>
      {value}
      {focus && Math.floor(s.frame / 15) % 2 === 0 && <span style={{ display: 'inline-block', width: 1.5, height: 14, marginInlineStart: 1, verticalAlign: 'middle', background: C.ink }} />}
    </span>
  );
}

function RestockCell({ value, focus, own }) {
  const s = useStage();
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
      <UInput value={value} ph="+" focus={focus} tid={own ? 'restock-input' : undefined} width={56} size={13} style={{ justifyContent: value ? 'flex-start' : 'center' }} />
      <span ref={own ? s.target('restock-add') : undefined} style={{ ...caps(s.ar), color: C.accentSoft, opacity: own ? 1 : 0.55 }}>{s.tx(L.add)}</span>
    </span>
  );
}

/** Phone bottom sheet for a recipe dish (Grilled Tiger Prawns) with the limiting ingredient. */
export function RecipeDishSheet({ open, limitGlow }) {
  const s = useStage();
  return (
    <BottomSheet
      open={open}
      footer={[
        <Btn key="l" size="lg" tid="sheet-log" style={{ flex: 1 }}>{s.tx(L.log)}</Btn>,
        <Btn key="i" kind="primary" size="lg" tid="sheet-ing" style={{ flex: 1.2 }}>{s.tx(L.ingredientsArrow)}</Btn>,
      ]}
    >
      <div style={{ ...display(s.ar, 26, 300) }}>Grilled Tiger Prawns</div>
      <div style={{ margin: '8px 0 14px' }}><Tag tone="amber">{s.tx(L.tagRecipe)}</Tag></div>
      <StatGrid cells={[[L.colInStock, '≈ 17'], [L.colMin, '7'], [L.colMax, '87'], [L.colAvgCost, '2.336']]} />
      <div style={{ ...display(s.ar, 20, 300), margin: '16px 0 10px' }}>{s.tx(L.ingredientsInStock)}</div>
      <div style={{ border: `1px solid ${C.border}`, borderRadius: 4, background: C.surface }}>
        {PRAWN_INGS.slice(0, 3).map((g, i) => (
          <div key={g.name} ref={i === 0 ? s.target('limit-card') : undefined} style={{ padding: '10px 14px', borderBottom: i < 2 ? `1px solid ${C.border}` : 'none', background: g.limits && limitGlow ? C.tint : 'transparent' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ flex: 1, fontSize: 13 }}>{g.name}</span>
              {g.limits && <span style={{ ...caps(s.ar, 10), color: C.accentSoft, border: `1px solid ${C.accentBorder}`, padding: '3px 6px', borderRadius: 2 }}>{s.tx(L.limitsIt)}</span>}
              <b style={{ fontSize: 13, fontFamily: F.ui }}>{fill(s.tx(L.plates), { n: g.plates })}</b>
            </div>
            <div style={{ height: 3, background: 'rgba(10,8,5,.08)', borderRadius: 2, margin: '7px 0' }}>
              <div style={{ width: `${g.pct * 100}%`, height: '100%', background: C.success, borderRadius: 2 }} />
            </div>
            <div style={{ display: 'flex', fontSize: 11, color: C.muted }}>
              <span style={{ flex: 1 }}>{s.tx(L.onHand)} <b dir="ltr" style={{ color: C.ink, fontFamily: F.ui }}>{g.on}</b></span>
              <span>{s.tx(L.perPlate)} <b dir="ltr" style={{ color: C.ink, fontFamily: F.ui }}>{g.per}</b></span>
            </div>
          </div>
        ))}
      </div>
    </BottomSheet>
  );
}

/** 2×2 stat grid used in phone sheets. cells: [[label, value, node?]] */
export function StatGrid({ cells }) {
  const s = useStage();
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', border: `1px solid ${C.strong}`, borderRadius: 2 }}>
      {cells.map(([lab, val, node], i) => (
        <div key={i} style={{ padding: '10px 12px', borderInlineEnd: i % 2 === 0 ? `1px solid ${C.strong}` : 'none', borderTop: i > 1 ? `1px solid ${C.strong}` : 'none' }}>
          <div style={{ ...caps(s.ar), color: C.muted }}>{s.tx(lab)}</div>
          {node || <div dir="ltr" style={{ fontFamily: F.ui, fontSize: 20, fontWeight: 500, marginTop: 6, textAlign: s.ar ? 'right' : 'left' }}>{val}</div>}
        </div>
      ))}
    </div>
  );
}

/** Phone bottom sheet for the own-count dish (Chargrilled Mishkak Platter). */
export function OwnDishSheet({ open, st = {} }) {
  const s = useStage();
  const input = (tid, v, focus) => <UInput tid={tid} value={v} focus={focus} width="100%" size={16} style={{ marginTop: 6 }} />;
  return (
    <BottomSheet
      open={open}
      footer={[
        <Btn key="h" size="lg" tid="sheet-history" style={{ flex: 1 }}>{s.tx(L.history)}</Btn>,
        <Btn key="s" kind={st.dirty ? 'primary' : 'disabled'} size="lg" tid="sheet-save" style={{ flex: 1 }} pressed={st.savePressed}>{s.tx(L.save)}</Btn>,
      ]}
    >
      <div style={{ ...display(s.ar, 26, 300), marginBottom: 14 }}>Chargrilled Mishkak Platter</div>
      <StatGrid
        cells={[
          [L.colInStock, null, input('own-stock', st.added ? '57' : '37')],
          [L.colAvgCost, '1.650'],
          [L.colMin, null, input('own-min', st.min ?? '5', st.minFocus)],
          [L.colMax, null, input(undefined, '—')],
        ]}
      />
      <div style={{ display: 'flex', alignItems: 'center', padding: '14px 0', borderBottom: `1px solid ${C.border}` }}>
        <span style={{ flex: 1, fontSize: 14 }}>{s.tx(L.colAutoDisable)}</span>
        <Switch on={st.autoOn} tid="own-auto" />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 0' }}>
        <span style={{ flex: 1, fontSize: 14 }}>{s.tx(L.colRestock)}</span>
        <UInput tid="restock-input" value={st.restock} ph="+" focus={st.restockFocus} width={88} style={{ justifyContent: 'center' }} />
        <Btn size="lg" tid="restock-add" style={{ height: 44 }}>{s.tx(L.add)}</Btn>
      </div>
    </BottomSheet>
  );
}

/** History / Log panel rows for the own-count dish. */
export const HISTORY_ROWS = [
  ['-1', 'order', '37', '7 Nov, 10:44 pm'], ['-1', 'order', '38', '7 Nov, 10:44 pm'], ['-1', 'order', '39', '7 Nov, 08:49 pm'],
  ['-1', 'order', '40', '7 Nov, 08:36 pm'], ['-1', 'order', '41', '7 Nov, 08:06 pm'], ['-1', 'order', '42', '7 Nov, 05:13 pm'],
  ['-2', 'order', '44', '6 Nov, 09:42 pm'], ['-1', 'order', '81', '5 Nov, 01:10 pm'], ['+80', 'grn', '82', '5 Nov, 09:15 am'],
  ['-1', 'order', '2', '4 Nov, 10:20 pm'],
];

export function HistoryList({ glowOrder, glowGrn, glowAfter, scroll = 0 }) {
  const s = useStage();
  return (
    <div style={{ overflow: 'hidden', maxHeight: s.phone ? 430 : 700 }}>
      <div style={{ transform: `translateY(${-scroll}px)` }}>
        {HISTORY_ROWS.map(([d, t, after, when], i) => {
          const glow = (t === 'order' && i === 0 && glowOrder) || (t === 'grn' && glowGrn);
          return (
            <div key={i} ref={t === 'grn' ? s.target('hist-grn') : i === 0 ? s.target('hist-0') : undefined} style={{ display: 'flex', alignItems: 'center', minHeight: 40, padding: '0 6px', borderBottom: `1px solid ${C.border}`, background: glow ? C.tint : 'transparent' }}>
              <b dir="ltr" style={{ ...num, fontSize: 13, color: d.startsWith('+') ? C.success : C.accent, width: 36 }}>{d}</b>
              <span style={{ ...caps(s.ar), color: C.muted, flex: 1 }}>{s.tx(t === 'grn' ? L.moveGrn : L.moveOrder)}</span>
              <span ref={i === 0 ? s.target('hist-after') : undefined} dir="ltr" style={{ ...caps(s.ar, 10), fontFamily: F.ui, letterSpacing: 0, color: glowAfter && i === 0 ? C.accentSoft : C.muted }}>→ {after} · {when}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
