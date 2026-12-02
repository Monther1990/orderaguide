// Re-created ORDERA POS (the till) at 1280 × 800 — measured from the live app at 1366 px
// (research/pos/NOTES.md) and scaled to the desktop frame. Shared by every POS area.
// Everything is a pure function of the state passed in (no React state), so seeking always works.
import { Money, C, F, caps, display } from '../../ui/kit.jsx';
import { useStage } from '../../ui/stage.jsx';
import { S } from '../../ui/strings.js';
import { L } from './labels.js';

const NUM = { fontFamily: F.ui, fontWeight: 600, fontVariantNumeric: 'tabular-nums' };
const f3 = (v) => Number(v).toFixed(3);
export const HEADER_H = 56;
export const PANEL_W = 500;

/** Soft 0→1→0 pulse used to draw the eye to something. */
export function pulse(s, step, f, dur = 40) {
  const p = s.prog(step, f, dur);
  return p > 0 && p < 1 ? Math.sin(p * Math.PI) : 0;
}
const glowRing = (g) => (g > 0 ? `0 0 0 ${2 + g * 3}px rgba(139,26,26,${0.12 + g * 0.18})` : undefined);

function Num({ v, size = 13, color, weight = 600 }) {
  return (
    <span dir="ltr" style={{ ...NUM, fontSize: size, fontWeight: weight, color, unicodeBidi: 'isolate', whiteSpace: 'nowrap' }}>
      {typeof v === 'number' ? f3(v) : v}
    </span>
  );
}

/** Small caps caption (11px uppercase muted). */
export function Cap({ children, color = C.muted, size = 11, style }) {
  const s = useStage();
  return <span style={{ ...caps(s.ar, size), color, ...style }}>{children}</span>;
}

/** POS button (h34, radius 2, 11px uppercase). kind: ghost | primary | accent | tab | pill | danger | text */
export function PBtn({ kind = 'ghost', active, tid, children, style, pressed, h = 34, disabled }) {
  const s = useStage();
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6, height: h, padding: '0 12px',
    borderRadius: 2, border: `1px solid ${C.strong}`, background: 'transparent', color: C.ink2, whiteSpace: 'nowrap',
    ...caps(s.ar), transform: pressed ? 'scale(0.96)' : undefined, flex: 'none',
  };
  const kinds = {
    ghost: { color: C.ink },
    primary: { background: disabled ? C.muted : C.ink, borderColor: disabled ? C.muted : C.ink, color: C.base, letterSpacing: s.ar ? 0 : '0.1em' },
    accent: { color: C.accent, borderColor: C.accent },
    tab: active ? { color: C.accentSoft, background: C.tint, borderColor: C.accentBorder } : {},
    pill: { borderRadius: 8, ...(active ? { color: C.accentSoft, background: C.tint, borderColor: C.accentBorder } : {}) },
    text: { border: 'none', padding: 0, height: 'auto', color: C.muted },
  };
  return (
    <span ref={tid ? s.target(tid) : undefined} style={{ ...base, ...kinds[kind], ...style }}>
      {children}
    </span>
  );
}

function Dot({ color, size = 8 }) {
  return <span style={{ width: size, height: size, borderRadius: '50%', background: color, flex: 'none', display: 'inline-block' }} />;
}

function Crest({ size = 28 }) {
  return (
    <span style={{ width: size, height: size, borderRadius: 2, display: 'grid', placeItems: 'center', flex: 'none' }}>
      <svg width={size * 0.8} height={size * 0.8} viewBox="0 0 24 24" fill="none" stroke={C.ink2} strokeWidth="1.2">
        <path d="M4 17h16M6 17l-1-8 4 3 3-6 3 6 4-3-1 8" />
      </svg>
    </span>
  );
}

function PrinterIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9V3h12v6" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <rect x="6" y="14" width="12" height="8" />
    </svg>
  );
}

// ======================================================================================
// Header
// ======================================================================================
export function PosHeader({ h = {} }) {
  const s = useStage();
  const g = (id) => (h.glow === id ? 1 : 0);
  const pr = (id) => h.pressed === id;
  return (
    <header style={{ position: 'absolute', top: 0, left: 0, right: 0, height: HEADER_H, display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px', background: C.surface, borderBottom: `1px solid ${C.border}`, overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 'none' }}>
        <Crest />
        <span style={{ ...display(s.ar, 22, 300), whiteSpace: 'nowrap' }}>{s.tx(S.brand)}</span>
        <Cap>{s.tx(L.pos)}</Cap>
        {h.shift && (
          <span ref={s.target('h-shift')} style={{ display: 'inline-flex', gap: 5 }}>
            <Cap>{s.tx(L.shiftWord)}</Cap>
            <Num v={h.shift} size={11} color={C.muted} />
          </span>
        )}
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 'none', minWidth: 0 }}>
        <PBtn style={{ width: 34, padding: 0, fontFamily: s.ar ? F.ui : F.ar, fontSize: s.ar ? 11 : 18, fontWeight: 600, color: C.ink2, textTransform: 'none' }}>{s.tx(L.langBtn)}</PBtn>
        <PBtn style={{ width: 34, padding: 0, color: C.ink2 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
        </PBtn>
        <PBtn tid="h-orders" pressed={pr('h-orders')} style={{ color: C.ink2, boxShadow: glowRing(g('h-orders')) }}><Dot color={C.success} />{s.tx(L.ordersBtn)}</PBtn>
        <PBtn tid="h-printer" pressed={pr('h-printer')} style={{ color: h.printerBadge ? C.accent : C.ink2, borderColor: h.printerBadge ? C.accent : C.strong, boxShadow: glowRing(g('h-printer')) }}>
          <Dot color={h.printerBadge ? C.accent : C.success} />{s.tx(L.printer)}
          {h.printerBadge ? <span style={{ minWidth: 17, height: 17, borderRadius: 8, background: C.accent, color: '#fff', fontFamily: F.ui, fontSize: 10, fontWeight: 600, display: 'grid', placeItems: 'center' }}>{h.printerBadge}</span> : null}
        </PBtn>
        <PBtn tid="h-rush" pressed={pr('h-rush')} style={{ color: h.rush ? C.warning : C.ink2, borderColor: h.rush ? C.warning : C.strong, background: h.rush ? C.warningTint : 'transparent', boxShadow: glowRing(g('h-rush')) }}>
          {s.tx(h.rush ? L.rushOn : L.rush)}
        </PBtn>
        <PBtn tid="h-calls" pressed={pr('h-calls')} style={{ position: 'relative', color: C.ink2, overflow: 'visible', boxShadow: glowRing(g('h-calls')) }}>
          {s.tx(L.calls)}
          {h.calls ? <span style={{ position: 'absolute', top: -7, insetInlineEnd: -7, minWidth: 17, height: 17, borderRadius: 9, background: C.accent, color: '#fff', fontFamily: F.ui, fontSize: 10, fontWeight: 600, display: 'grid', placeItems: 'center' }}>{h.calls}</span> : null}
        </PBtn>
        <PBtn tid="h-sound" pressed={pr('h-sound')} style={{ color: h.muted ? C.accent : C.success, borderColor: h.muted ? C.accent : C.success, boxShadow: glowRing(g('h-sound')) }}>
          <Dot color={h.muted ? C.accent : C.success} />{s.tx(h.muted ? L.muted : L.sound)}
        </PBtn>
        <span ref={s.target('h-clock')} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <Num v="07:42 PM" size={14} />
          <Dot color={C.success} size={9} />
        </span>
        {h.shift && <span ref={s.target('h-close-shift')} style={{ ...caps(s.ar), color: pr('h-close-shift') ? C.ink : C.muted, padding: '8px 6px', borderRadius: 2, background: g('h-close-shift') ? C.tint : 'transparent', whiteSpace: 'nowrap' }}>{s.tx(L.closeShift)}</span>}
        <PBtn tid="h-close-day" kind="accent" pressed={pr('h-close-day')} style={{ boxShadow: glowRing(g('h-close-day')) }}>{s.tx(L.closeDay)}</PBtn>
        <span style={{ ...caps(s.ar), color: C.muted, whiteSpace: 'nowrap' }}>{s.tx(S.user)} · {s.tx(L.out)}</span>
      </div>
    </header>
  );
}

// ======================================================================================
// Floor (left)
// ======================================================================================
export const TABLES = [
  { id: 'T-1', state: 'occupied', orders: 1, amount: 14.07, min: 35, pax: 4 },
  { id: 'T-2', state: 'occupied', orders: 1, amount: 8.4, min: 12, pax: 2 },
  { id: 'T-3', state: 'free', seats: 4 },
  { id: 'T-4', state: 'free', seats: 4 },
  { id: 'T-5', state: 'free', seats: 4 },
  { id: 'T-6', state: 'free', seats: 6 },
  { id: 'T-7', state: 'free', seats: 4 },
  { id: 'T-8', state: 'free', seats: 2 },
];

export const FILTERS = [
  { id: 'all', label: L.fAll },
  { id: 'occupied', label: L.fOccupied },
  { id: 'bill', label: L.fBill },
  { id: 'calling', label: L.fCalling },
  { id: 'reserved', label: L.fReserved },
  { id: 'empty', label: L.fEmpty },
];

function TableCard({ t, selected, glow = 0 }) {
  const s = useStage();
  const busy = t.state !== 'free';
  const barColor = t.state === 'calling' ? C.accent : t.state === 'bill' ? C.warning : busy ? C.accent : C.border;
  return (
    <div
      ref={s.target(`tbl-${t.id}`)}
      style={{
        position: 'relative', height: 124, padding: 15, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4,
        borderInlineStart: `3px solid ${barColor}`, display: 'flex', flexDirection: 'column',
        outline: selected ? `2px solid ${C.accent}` : 'none', boxShadow: selected ? '0 0 0 4px rgba(139,26,26,0.08)' : glowRing(glow),
      }}
    >
      <span style={{ fontFamily: F.display, fontSize: 30, fontWeight: 400, lineHeight: 1 }} dir="ltr">{t.id}</span>
      {busy ? (
        <>
          <span style={{ fontSize: 12.5, color: C.ink2, marginTop: 10, display: 'flex', alignItems: 'center', gap: 4 }}>
            {t.orders} {s.tx(t.orders === 1 ? L.order1 : L.ordersN)} · <Money v={t.amount} size={12.5} color={C.ink2} />
          </span>
          <Cap size={10.5} style={{ marginTop: 4 }}><span dir="ltr">⏱ {t.min} min · {t.pax} pax</span></Cap>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 'auto' }}>
            {!t.paid && [0, 1, 2].map((i) => <span key={i} style={{ width: 7, height: 7, borderRadius: '50%', border: `1px solid ${C.strong}` }} />)}
            <Cap size={10.5} style={{ marginInlineStart: t.paid ? 0 : 4, color: t.paid ? C.success : C.muted, whiteSpace: 'nowrap' }}>{s.tx(t.paid ? L.paymentComplete : L.unpaidCard)}</Cap>
          </span>
        </>
      ) : (
        <Cap size={10.5} style={{ marginTop: 'auto' }}>{t.seats} {s.tx(L.seats)}</Cap>
      )}
      {t.calling ? <span style={{ position: 'absolute', top: 12, insetInlineEnd: 12 }}><Cap color={t.calling === 'bill' ? C.warning : C.accent}>{s.tx(t.calling === 'bill' ? L.fBill : L.fCalling)}</Cap></span> : null}
    </div>
  );
}

/** Takeaway / curbside / delivery ticket card in the strip above the tables. */
function TicketCard({ k, glow = 0 }) {
  const s = useStage();
  return (
    <div ref={s.target(`tkt-${k.id}`)} style={{ flex: 'none', width: 150, padding: '10px 12px', background: C.surface, border: `1px solid ${k.selected ? C.accent : C.border}`, borderRadius: 4, borderInlineStart: `3px solid ${C.accent}`, boxShadow: k.selected ? '0 0 0 4px rgba(139,26,26,0.08)' : glowRing(glow) }}>
      <div style={{ fontFamily: F.display, fontSize: 22, lineHeight: 1 }} dir="ltr">{k.id}</div>
      <Cap size={10} style={{ display: 'block', marginTop: 6 }}>{s.tx(k.kind)} · <Num v={k.amount ?? 0} size={10} color={C.muted} /></Cap>
    </div>
  );
}

export function Floor({ st = {} }) {
  const s = useStage();
  const view = st.view || 'grid';
  const filter = st.filter || 'all';
  const tables = (st.tables || TABLES).filter((t) => {
    if (filter === 'all') return true;
    if (filter === 'occupied') return t.state === 'occupied';
    if (filter === 'empty') return t.state === 'free';
    if (filter === 'bill') return t.calling === 'bill';
    if (filter === 'calling') return t.calling === 'waiter';
    return false;
  });
  const g = st.glow || {};
  return (
    <section style={{ position: 'absolute', top: HEADER_H, bottom: 0, insetInlineStart: 0, insetInlineEnd: PANEL_W, padding: 15, background: C.base, overflow: 'hidden' }}>
      <div ref={s.target('types-row')} style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 12 }}>
        <Cap>{s.tx(L.ticketsCaption)}{st.strip?.length ? ` · ${st.strip.length}` : ''}</Cap>
        <span style={{ flex: 1 }} />
        <PBtn h={30} tid="add-takeaway" pressed={st.pressed === 'add-takeaway'} style={{ color: C.ink2, boxShadow: glowRing(g.types) }}>{s.tx(L.addTakeaway)}</PBtn>
        <PBtn h={30} tid="add-walkin" pressed={st.pressed === 'add-walkin'} style={{ color: C.ink2, boxShadow: glowRing(g.types) }}>{s.tx(L.addWalkin)}</PBtn>
        <PBtn h={30} tid="add-curbside" pressed={st.pressed === 'add-curbside'} style={{ color: C.ink2, boxShadow: glowRing(g.types) }}>{s.tx(L.addCurbside)}</PBtn>
        <PBtn h={30} tid="add-delivery" pressed={st.pressed === 'add-delivery'} style={{ color: C.ink2, boxShadow: glowRing(g.types) }}>{s.tx(L.addDelivery)}</PBtn>
      </div>
      {st.strip?.length ? (
        <div style={{ display: 'flex', gap: 10, marginBottom: 12, opacity: st.stripOpacity ?? 1 }}>
          {st.strip.map((k) => <TicketCard key={k.id} k={k} glow={g[`tkt-${k.id}`] || 0} />)}
        </div>
      ) : null}
      <div ref={s.target('filters-row')} style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 14, borderRadius: 4, boxShadow: glowRing(g.filters) }}>
        <span style={{ display: 'flex', border: `1px solid ${C.strong}`, borderRadius: 2, overflow: 'hidden', flex: 'none' }}>
          {[['grid', L.grid], ['map', L.map]].map(([id, lb]) => (
            <span key={id} ref={s.target(`view-${id}`)} style={{ height: 30, padding: '0 12px', display: 'grid', placeItems: 'center', fontFamily: F.ui, fontSize: 11, fontWeight: 500, color: view === id ? C.accentSoft : C.ink2, background: view === id ? C.tint : 'transparent' }}>{s.tx(lb)}</span>
          ))}
        </span>
        {view === 'grid' &&
          FILTERS.map((f) => (
            <PBtn key={f.id} kind="pill" h={30} active={filter === f.id} tid={`f-${f.id}`} pressed={st.pressed === `f-${f.id}`} style={filter === f.id ? {} : { color: C.ink2 }}>{s.tx(f.label)}</PBtn>
          ))}
      </div>
      {view === 'grid' ? (
        tables.length ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
            {tables.map((t) => <TableCard key={t.id} t={t} selected={st.selected === t.id} glow={g[`tbl-${t.id}`] || 0} />)}
          </div>
        ) : (
          <p style={{ fontFamily: F.display, fontStyle: 'italic', color: C.muted, fontSize: 19, textAlign: 'center', marginTop: 80 }}>{s.tx(L.noMatch)}</p>
        )
      ) : st.mapDrawn ? (
        <FloorMap st={st} />
      ) : (
        <div ref={s.target('map-empty')} style={{ textAlign: 'center', padding: '60px 40px' }}>
          <p style={{ fontFamily: s.ar ? F.ar : F.display, fontStyle: 'italic', color: C.muted, fontSize: s.ar ? 16 : 19, margin: '0 0 10px' }}>{s.tx(L.noFloorMap)}</p>
          <Cap style={{ display: 'block', maxWidth: 340, margin: '0 auto', lineHeight: 1.6 }}>
            {s.tx(L.mapHintA)}<b>{s.tx(L.mapHint)}</b>{s.tx(L.mapHintB)}
          </Cap>
        </div>
      )}
    </section>
  );
}

/** Example floor map: tables at their places, coloured by status. */
function FloorMap({ st }) {
  const s = useStage();
  const spots = [
    { id: 'T-1', x: 40, y: 30, w: 120, h: 80, c: C.accent },
    { id: 'T-2', x: 200, y: 30, w: 120, h: 80, c: C.warning },
    { id: 'T-3', x: 360, y: 30, w: 90, h: 90, round: true, c: C.strong },
    { id: 'T-4', x: 500, y: 30, w: 90, h: 90, round: true, c: C.strong },
    { id: 'T-5', x: 40, y: 190, w: 120, h: 80, c: C.strong },
    { id: 'T-6', x: 200, y: 190, w: 160, h: 80, c: C.strong },
    { id: 'T-7', x: 400, y: 190, w: 90, h: 90, round: true, c: C.strong },
    { id: 'T-8', x: 530, y: 190, w: 90, h: 90, round: true, c: C.strong },
  ];
  return (
    <div style={{ position: 'relative', height: 420, border: `1px solid ${C.border}`, borderRadius: 4, background: C.surface, backgroundImage: `linear-gradient(${C.border} 1px, transparent 1px), linear-gradient(90deg, ${C.border} 1px, transparent 1px)`, backgroundSize: '40px 40px' }} dir="ltr">
      {spots.map((p) => (
        <div key={p.id} ref={s.target(`map-${p.id}`)} style={{ position: 'absolute', left: p.x, top: p.y, width: p.w, height: p.h, borderRadius: p.round ? '50%' : 4, border: `2px solid ${p.c}`, background: C.elevated, display: 'grid', placeItems: 'center', fontFamily: F.display, fontSize: 22, outline: st.selected === p.id ? `2px solid ${C.accent}` : 'none', outlineOffset: 3 }}>
          {p.id}
        </div>
      ))}
    </div>
  );
}

// ======================================================================================
// Bill panel (right)
// ======================================================================================
export const T1_LINES = [
  { name: 'Slow-Cooked Lamb Shuwa', qty: 1, price: 6.9 },
  { name: 'Roasted Garlic Hummus', qty: 1, price: 1.8 },
  { name: 'Saffron Karak', qty: 1, price: 0.7 },
  { name: 'Saffron Milk Cake', qty: 1, price: 2.4 },
  { name: 'Spanish Latte', qty: 1, price: 1.6 },
];
export const TAX = 0.05;
export const r3 = (v) => Math.round(v * 1000) / 1000;

function Check({ on, tid, size = 18 }) {
  const s = useStage();
  return (
    <span ref={tid ? s.target(tid) : undefined} style={{ width: size, height: size, flex: 'none', borderRadius: 5, border: `1.5px solid ${on ? C.accent : C.strong}`, background: on ? C.accent : C.elevated, display: 'grid', placeItems: 'center' }}>
      {on && <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M1.5 5.2l2.2 2.2L8.5 2.6" /></svg>}
    </span>
  );
}

function Underline({ ph, value, tid, focus, flex = 1, ltr, style }) {
  const s = useStage();
  const blink = focus && Math.floor(s.frame / 15) % 2 === 0;
  return (
    <span ref={tid ? s.target(tid) : undefined} style={{ flex, minWidth: 0, height: 36, display: 'flex', alignItems: 'center', borderBottom: `1px solid ${focus ? C.accentSoft : C.strong}`, fontSize: 14, color: value ? C.ink : C.muted, ...style }}>
      <span dir={ltr ? 'ltr' : undefined} style={{ whiteSpace: 'nowrap', overflow: 'hidden', fontWeight: ltr && value ? 600 : 400 }}>{value || ph}</span>
      {focus && <span style={{ width: 1.5, height: 17, marginInlineStart: 1, background: blink ? C.ink : 'transparent' }} />}
    </span>
  );
}

function Row({ label, value, strong, big, color, tid, tick }) {
  const s = useStage();
  return (
    <div ref={tid ? s.target(tid) : undefined} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: big ? '4px 0' : '2px 0' }}>
      <Cap>{label}</Cap>
      {strong ? <span style={{ color, fontWeight: 600 }}><Money v={value} size={big ? 19 : 14} color={color} />{tick ? ' ✓' : ''}</span> : <Num v={value} size={11} color={C.muted} />}
    </div>
  );
}

/** Loyalty block of the bill. lo: { email, phone, name, focus, member:{name, phone, pts}, hint, codeSent, code, redeemReady, reward } */
function LoyaltyBlock({ lo = {}, g = 0 }) {
  const s = useStage();
  return (
    <div ref={s.target('loy-block')} style={{ padding: '10px 22px 12px', borderTop: `1px solid ${C.border}`, boxShadow: g ? `inset 0 0 0 2px rgba(139,26,26,${0.15 * g})` : undefined }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
        <Cap>{s.tx(L.loyalty)}</Cap>
        {lo.member && <span style={{ ...caps(s.ar), color: '#a8842c' }}><span dir="ltr">{lo.member.pts} {s.tx(L.pts)}</span></span>}
      </div>
      {lo.reward ? (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '2px 0 8px', padding: '7px 10px', border: '1px solid #a8842c', borderRadius: 4 }}>
          <Cap color="#a8842c">★ {s.tx(L.loyaltyReward)} <span dir="ltr">−{lo.reward}</span></Cap>
        </div>
      ) : null}
      {lo.member ? (
        <>
          <p style={{ margin: 0, fontSize: 13 }}>{lo.member.name} <Cap>· <span dir="ltr">{lo.member.phone}</span></Cap></p>
          {lo.codeStep ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginTop: 8 }}>
              <PBtn h={38} tid="loy-email-code" pressed={lo.pressed === 'email'} style={{ width: '100%' }}>{s.tx(L.emailCode)}</PBtn>
              {lo.codeStep > 1 && (
                <>
                  <Underline tid="loy-code" ph={s.tx(L.guestCodePh)} value={lo.code} focus={lo.codeFocus} ltr style={{ justifyContent: 'center', letterSpacing: '0.3em' }} />
                  <PBtn kind="primary" h={38} tid="loy-redeem" disabled={!lo.redeemReady} pressed={lo.pressed === 'redeem'} style={{ width: '100%' }}>{s.tx(L.redeem)}</PBtn>
                </>
              )}
            </div>
          ) : (
            <Cap style={{ display: 'block', marginTop: 5 }}>{s.tx(lo.hint || L.earnsPoints)}</Cap>
          )}
        </>
      ) : (
        <>
          <div style={{ display: 'flex', gap: 8 }}>
            <Underline ph={s.tx(L.email)} />
            <Underline tid="loy-phone" ph={s.tx(L.phone)} value={lo.phone} focus={lo.focus === 'phone'} ltr />
          </div>
          <div style={{ display: 'flex', gap: 7, marginTop: 6, alignItems: 'center' }}>
            <Underline tid="loy-name" ph={s.tx(L.nameOpt)} value={lo.name} focus={lo.focus === 'name'} />
            <PBtn h={36} tid="loy-scan" pressed={lo.pressed === 'scan'}>{s.tx(L.scan)}</PBtn>
            <PBtn h={36} tid="loy-add" pressed={lo.pressed === 'add'}>{s.tx(L.add)}</PBtn>
          </div>
        </>
      )}
    </div>
  );
}

/**
 * The right-hand panel. st.mode: 'empty' | 'free' | 'session'.
 * session: { table, session, guests, lines, ticked:[i], paidAmount, done, loyalty, discount, glow:{…}, pressed }
 */
export function BillPanel({ st = { mode: 'empty' } }) {
  const s = useStage();
  const frame = {
    position: 'absolute', top: HEADER_H, bottom: 0, insetInlineEnd: 0, width: PANEL_W, background: C.surface,
    borderInlineStart: `1px solid ${C.border}`, display: 'flex', flexDirection: 'column', overflow: 'hidden',
  };
  if (st.mode === 'empty') {
    return (
      <aside style={{ ...frame, alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ fontFamily: s.ar ? F.ar : F.display, fontStyle: 'italic', color: C.muted, fontSize: s.ar ? 16 : 19 }}>{s.tx(L.tapTable)}</p>
      </aside>
    );
  }
  if (st.mode === 'free') {
    return (
      <aside style={frame}>
        <div style={{ padding: '18px 22px', borderBottom: `1px solid ${C.border}` }}>
          <span style={{ fontFamily: F.display, fontSize: 30, fontWeight: 300 }} dir="ltr">{st.table}</span>
        </div>
        <div style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <p style={{ margin: 0, fontFamily: s.ar ? F.ar : F.display, fontStyle: 'italic', color: C.muted, fontSize: s.ar ? 16 : 19 }}>{s.tx(L.tableFree)}</p>
          <PBtn kind="primary" h={46} tid="bill-new-order" pressed={st.pressed === 'new-order'} style={{ width: '100%' }}>{s.tx(L.newOrder)}</PBtn>
        </div>
      </aside>
    );
  }
  const lines = st.lines || T1_LINES;
  const ticked = st.ticked || [];
  const g = st.glow || {};
  const sub = r3(lines.reduce((a, l) => a + l.qty * l.price, 0));
  const disc = st.discount ? st.discount.amount : 0;
  const tax = r3((sub - disc) * TAX);
  const total = r3(sub - disc + tax);
  const paid = st.paidAmount || 0;
  const outstanding = r3(total - paid);
  const tickTotal = r3(ticked.reduce((a, i) => a + lines[i].qty * lines[i].price, 0) * (1 + TAX));
  return (
    <aside style={frame}>
      <div style={{ padding: '16px 22px 12px', borderBottom: `1px solid ${C.border}` }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <span ref={s.target('bill-head')} style={{ fontFamily: F.display, fontSize: 30, fontWeight: 300 }} dir="ltr">{st.table}</span>
          <Cap>{s.tx(L.session)}{st.session || '3356'}</Cap>
        </div>
        <span ref={s.target('bill-guests')} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 2, borderRadius: 2, boxShadow: glowRing(g.guests) }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={C.ink2} strokeWidth="1.8"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>
          <Cap color={C.ink2}>{st.guests ?? 4} {s.tx(L.guests)}</Cap>
        </span>
      </div>
      <div style={{ flex: 1, minHeight: 0, padding: '10px 14px', overflow: 'hidden' }}>
        <div style={{ padding: '8px', borderRadius: 4, background: ticked.length ? C.tint : 'transparent', border: `1px solid ${ticked.length ? C.accentBorder : 'transparent'}` }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 9, marginBottom: 6 }}>
            <Check on={ticked.length === lines.length} tid="tick-order" />
            <div style={{ flex: 1 }}>
              <div style={{ ...NUM, fontSize: 12.5 }} dir="ltr">#261202-4F1A2C · Wed 2 Dec · 07:05 PM</div>
              <Cap size={10}>KOT-TA-0001</Cap>
            </div>
            {st.done ? (
              <span style={{ height: 22, padding: '0 8px', borderRadius: 2, display: 'grid', placeItems: 'center', ...caps(s.ar, 10), fontWeight: 600, color: C.success, background: C.successTint }}>{s.tx(st.doneTag || L.paidTickCash)}</span>
            ) : (
              <span style={{ height: 22, padding: '0 8px', borderRadius: 2, display: 'grid', placeItems: 'center', ...caps(s.ar, 10), fontWeight: 600, color: C.accent, background: C.tint }}>{s.tx(L.unpaid)}</span>
            )}
          </div>
          {lines.map((l, i) => (
            <div key={i} ref={s.target(`line-${i}`)} style={{ display: 'flex', alignItems: 'center', gap: 9, height: 34, borderRadius: 2, boxShadow: glowRing(g[`line-${i}`]), opacity: l.gone ? 0.35 : 1, textDecoration: l.gone ? 'line-through' : 'none' }}>
              <Check on={ticked.includes(i)} tid={`tick-${i}`} size={16} />
              <span style={{ flex: 1, fontSize: 12.5, color: C.ink2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{l.name}</span>
              {!st.done && (
                <>
                  <span style={{ width: 26, height: 26, border: `1px solid ${C.strong}`, borderRadius: 2, display: 'grid', placeItems: 'center', fontSize: 13 }}>−</span>
                  <span style={{ ...NUM, fontSize: 12.5, width: 14, textAlign: 'center' }}>{l.qty}</span>
                  <span style={{ width: 26, height: 26, border: `1px solid ${C.strong}`, borderRadius: 2, display: 'grid', placeItems: 'center', fontSize: 13 }}>+</span>
                  <span ref={s.target(`void-${i}`)} style={{ ...caps(s.ar), color: C.accent, padding: '0 4px', transform: st.pressed === `void-${i}` ? 'scale(0.94)' : undefined }}>{s.tx(L.void)}</span>
                </>
              )}
              <span style={{ width: 52, textAlign: 'end' }}><Num v={l.qty * l.price} size={12.5} /></span>
            </div>
          ))}
        </div>
      </div>
      {!st.done && <LoyaltyBlock lo={st.loyalty} g={g.loyalty || 0} />}
      <div style={{ padding: '12px 22px 10px', background: C.surface, borderTop: `1px solid ${C.border}` }}>
        <Row label={s.tx(L.subtotal)} value={sub} />
        {st.discount ? <Row label={s.tx(st.discount.label)} value={`−${f3(disc)}`} /> : null}
        <Row label={s.tx(L.tax)} value={tax} />
        <div style={{ height: 1, background: C.border, margin: '6px 0' }} />
        <Row label={s.tx(L.sessionTotal)} value={total} strong />
        <Row label={s.tx(L.paid)} value={paid} strong color={C.success} tick />
        <Row label={s.tx(L.outstanding)} value={outstanding} strong big tid="bill-outstanding" />
        {ticked.length > 0 && !st.done ? (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '8px 0 6px' }}>
              <span style={{ width: 22, height: 22, borderRadius: 11, background: C.accent, color: '#fff', ...NUM, fontSize: 12, display: 'grid', placeItems: 'center' }}>{ticked.length}</span>
              <Cap>{s.tx(ticked.length === 1 ? L.itemSelected : L.itemsSelected)}</Cap>
              <span style={{ flex: 1 }} />
              <Cap>{s.tx(L.clear)}</Cap>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <PBtn kind="primary" h={44} tid="bill-collect" pressed={st.pressed === 'collect'} style={{ flex: 2, boxShadow: glowRing(g.collect) }}>{s.tx(L.collect)} <Money v={tickTotal} size={11} /></PBtn>
              <PBtn h={44} tid="bill-split" pressed={st.pressed === 'split'} style={{ flex: 1, boxShadow: glowRing(g.split) }}>{s.tx(L.splitBill)}</PBtn>
            </div>
          </>
        ) : (
          <>
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              {st.done ? (
                <PBtn kind="primary" h={44} tid="bill-free" pressed={st.pressed === 'free'} style={{ flex: 2 }}>{s.tx(L.freeTable)}</PBtn>
              ) : (
                <PBtn kind="primary" h={44} tid="bill-collect" pressed={st.pressed === 'collect'} style={{ flex: 2, boxShadow: glowRing(g.collect) }}>{s.tx(L.collect)} <Money v={outstanding} size={11} /></PBtn>
              )}
              <PBtn h={44} tid="bill-print" pressed={st.pressed === 'print'} style={{ width: 50, padding: 0, flex: 'none', boxShadow: glowRing(g.print) }}><PrinterIcon /></PBtn>
              <PBtn h={44} tid="bill-addorder" pressed={st.pressed === 'addorder'} style={{ flex: 1, boxShadow: glowRing(g.addorder) }}>{s.tx(L.addOrder)}</PBtn>
            </div>
            <Cap style={{ display: 'block', textAlign: 'center', marginTop: 7 }}>{s.tx(st.done ? L.paymentDone : L.tickHint)}</Cap>
          </>
        )}
      </div>
    </aside>
  );
}

// ======================================================================================
// Overlays
// ======================================================================================
export function Dim({ open, z = 40 }) {
  if (open <= 0) return null;
  return <div style={{ position: 'absolute', inset: 0, zIndex: z, background: C.overlay, opacity: open }} />;
}

/** Bottom sheet, centred, max width `w` (full = whole width). `open` 0→1. */
export function Sheet({ open, w = 480, full, children, z = 41, pad = 22 }) {
  if (open <= 0) return null;
  return (
    <>
      <Dim open={open} z={z - 1} />
      <div style={{ position: 'absolute', zIndex: z, bottom: 0, left: 0, right: 0, display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
        <div
          style={{
            width: full ? '100%' : w, maxHeight: 760, background: C.elevated, padding: pad, borderRadius: full ? 0 : '8px 8px 0 0',
            borderTop: full ? `1px solid ${C.strong}` : 'none', transform: `translateY(${(1 - open) * 105}%)`, boxShadow: '0 -10px 40px -12px rgba(10,8,5,.3)',
          }}
        >
          {children}
        </div>
      </div>
    </>
  );
}

/** Centred dialog card (new ticket dialogs). */
export function CenterDialog({ open, w = 340, children }) {
  if (open <= 0) return null;
  return (
    <>
      <Dim open={open} z={40} />
      <div style={{ position: 'absolute', inset: 0, zIndex: 41, display: 'grid', placeItems: 'center' }}>
        <div style={{ width: w, background: C.elevated, border: `1px solid ${C.border}`, borderRadius: 4, padding: 22, opacity: open, transform: `scale(${0.96 + open * 0.04})` }}>{children}</div>
      </div>
    </>
  );
}

export function SheetTitle({ children, right, tid }) {
  const s = useStage();
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 }}>
      <h2 ref={tid ? s.target(tid) : undefined} style={{ margin: 0, ...display(s.ar, 24, 300) }}>{children}</h2>
      {right}
    </div>
  );
}

function FieldU({ label, value, ph, tid, focus, ltr, big }) {
  const s = useStage();
  const blink = focus && Math.floor(s.frame / 15) % 2 === 0;
  return (
    <div style={{ marginBottom: 14 }}>
      <Cap color={C.ink} style={{ display: 'block' }}>{label}</Cap>
      <div ref={tid ? s.target(tid) : undefined} style={{ height: big ? 50 : 42, display: 'flex', alignItems: 'center', borderBottom: `1px solid ${focus ? C.accentSoft : C.strong}`, boxShadow: focus ? `0 1px 0 ${C.accentSoft}` : 'none', fontSize: big ? 22 : 15, color: value ? C.ink : C.muted }}>
        <span dir={ltr ? 'ltr' : undefined} style={{ fontWeight: ltr ? 600 : 400, whiteSpace: 'nowrap', overflow: 'hidden' }}>{value || ph}</span>
        {focus && <span style={{ width: 1.5, height: big ? 24 : 18, marginInlineStart: 1, background: blink ? C.ink : 'transparent' }} />}
      </div>
    </div>
  );
}
export { FieldU as Field };

/** "+ Takeaway / + Walk-in / + Curbside / + Delivery" dialog. v: { kind, name, phone, car, plate, address, focus, ready, pressed } */
export function NewTicketDialog({ open, v = {} }) {
  const s = useStage();
  const k = v.kind || 'takeaway';
  const title = { takeaway: L.newTakeaway, walkin: L.newWalkin, curbside: L.newCurbside, delivery: L.newDelivery }[k];
  const hint = k === 'delivery' ? L.hintDelivery : k === 'curbside' ? L.hintCurbside : L.hintTakeaway;
  return (
    <CenterDialog open={open} w={340}>
      <h2 style={{ margin: '0 0 4px', ...display(s.ar, 24, 300) }}>{s.tx(title)}</h2>
      <Cap style={{ display: 'block', lineHeight: 1.6, marginBottom: 20 }}>{s.tx(hint)}</Cap>
      {k === 'curbside' && (
        <>
          <FieldU label={s.tx(L.carType)} ph="Toyota Land Cruiser · white" value={v.car} tid="nt-car" focus={v.focus === 'car'} />
          <FieldU label={s.tx(L.plate)} ph="12345" value={v.plate} tid="nt-plate" focus={v.focus === 'plate'} ltr />
        </>
      )}
      <FieldU label={s.tx(L.customerName)} value={v.name} tid="nt-name" focus={v.focus === 'name'} />
      <FieldU label={s.tx(L.phone)} value={v.phone} tid="nt-phone" focus={v.focus === 'phone'} ltr />
      {k === 'delivery' && <FieldU label={s.tx(L.deliveryAddress)} value={v.address} tid="nt-address" focus={v.focus === 'address'} />}
      <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
        <PBtn h={58} style={{ flex: 1 }}>{s.tx(L.cancel)}</PBtn>
        <PBtn kind="primary" h={58} tid="nt-create" disabled={!v.ready} pressed={v.pressed} style={{ flex: 1.6, whiteSpace: 'normal', textAlign: 'center', lineHeight: 1.4 }}>{s.tx(L.createAdd)}</PBtn>
      </div>
    </CenterDialog>
  );
}

/** "Seat this table" / "How many guests?" sheet (full width). v: { table, seat, chosen, pressed } */
export function GuestsSheet({ open, v = {} }) {
  const s = useStage();
  return (
    <Sheet open={open} full pad={22}>
      <div style={{ maxWidth: 400, margin: '0 auto' }}>
        <Cap>{s.tx(L.tableWord)} <span dir="ltr">{v.table}</span></Cap>
        <h2 style={{ margin: '2px 0 14px', ...display(s.ar, 24, 300) }}>{s.tx(v.seat ? L.seatThisTable : L.howManyGuests)}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 7 }}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => {
            const on = v.chosen === n;
            return (
              <span key={n} ref={s.target(`pax-${n}`)} style={{ height: 58, display: 'grid', placeItems: 'center', fontFamily: F.display, fontSize: 22, border: `1px solid ${on ? C.ink : C.strong}`, background: on ? C.ink : 'transparent', color: on ? C.base : C.ink, borderRadius: 2 }}>{n}</span>
            );
          })}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10 }}>
          <Cap>{s.tx(L.thirteen)}</Cap>
          <span style={{ width: 80, borderBottom: `1px solid ${C.strong}`, textAlign: 'center', color: C.muted }}>—</span>
          <span style={{ flex: 1 }} />
          {v.chosen ? <Cap>{s.tx(L.clear)}</Cap> : null}
        </div>
        <div style={{ ...caps(s.ar), color: C.accentSoft, padding: '10px 0' }}>{s.tx(L.addGuestDetails)}</div>
        <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
          <PBtn h={44} style={{ flex: 1 }}>{s.tx(v.seat ? L.skip : L.cancel)}</PBtn>
          <PBtn kind="primary" h={44} tid="pax-save" disabled={!v.chosen} pressed={v.pressed} style={{ flex: 2 }}>{s.tx(v.seat ? L.seatTable : L.save)}</PBtn>
        </div>
      </div>
    </Sheet>
  );
}

// ---------------- Order screen (menu + ticket) ----------------
export const CATS = [
  { id: 'mains', label: { en: 'Signature Mains', ar: 'الأطباق الرئيسية' } },
  { id: 'small', label: { en: 'Small Plates', ar: 'المقبلات' } },
  { id: 'desserts', label: { en: 'Desserts', ar: 'الحلويات' } },
  { id: 'drinks', label: { en: 'Beverages', ar: 'المشروبات' } },
];
export const MENU = [
  { id: 'machboos', name: 'Saffron Chicken Machboos', price: 4.5, cat: 'mains', opts: true },
  { id: 'shuwa', name: 'Slow-Cooked Lamb Shuwa', price: 6.9, cat: 'mains' },
  { id: 'mishkak', name: 'Chargrilled Mishkak Platter', price: 4.8, cat: 'mains' },
  { id: 'hammour', name: 'Hammour in Spinach Cream', price: 7.9, cat: 'mains' },
  { id: 'taouk', name: 'Shish Taouk Plate', price: 4.2, cat: 'mains' },
  { id: 'madfoon', name: 'Lamb Madfoon', price: 7.2, cat: 'mains' },
  { id: 'hummus', name: 'Roasted Garlic Hummus', price: 1.8, cat: 'small' },
  { id: 'sambousek', name: 'Lamb Sambousek', price: 2.2, cat: 'small' },
  { id: 'bowl', name: 'Saffron Garden Bowl', price: 2.6, cat: 'small' },
  { id: 'milkcake', name: 'Saffron Milk Cake', price: 2.4, cat: 'desserts' },
  { id: 'brownie', name: 'Warm Chocolate Brownie', price: 2.3, cat: 'desserts' },
  { id: 'karak', name: 'Saffron Karak', price: 0.7, cat: 'drinks' },
  { id: 'latte', name: 'Spanish Latte', price: 1.6, cat: 'drinks' },
  { id: 'cooler', name: 'Strawberry Mint Cooler', price: 1.7, cat: 'drinks' },
];

/**
 * Big order dialog. o: { title, cat, lines:[{id, name, price, qty, hold, note, mods}], payNow, glow:{}, pressed, review(0..1), noteFocus }
 */
export function OrderScreen({ open, o = {} }) {
  const s = useStage();
  if (open <= 0) return null;
  const lines = o.lines || [];
  const cat = o.cat || 'all';
  const dishes = MENU.filter((d) => cat === 'all' || d.cat === cat);
  const sub = r3(lines.reduce((a, l) => a + l.qty * l.price, 0));
  const tax = r3(sub * TAX);
  const total = r3(sub + tax);
  const count = lines.reduce((a, l) => a + l.qty, 0);
  const g = o.glow || {};
  return (
    <>
      <Dim open={open} z={40} />
      <div style={{ position: 'absolute', inset: 0, zIndex: 41, display: 'grid', placeItems: 'center' }}>
        <div style={{ position: 'relative', width: 1180, height: 740, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8, display: 'flex', flexDirection: 'column', overflow: 'hidden', opacity: open, transform: `translateY(${(1 - open) * 12}px) scale(${0.97 + 0.03 * open})`, boxShadow: '0 24px 60px rgba(10,8,5,.35)' }}>
          <div style={{ padding: '14px 22px', borderBottom: `1px solid ${C.border}` }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <h2 style={{ margin: 0, ...display(s.ar, 24, 300) }}>{s.tx(L.newOrder)} · <span dir="ltr">{o.title}</span></h2>
              <span style={{ width: 40, height: 40, border: `1px solid ${C.strong}`, borderRadius: 4, display: 'grid', placeItems: 'center', color: C.ink2 }}>✕</span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <span style={{ flex: 1, height: 44, display: 'flex', alignItems: 'center', borderBottom: `1px solid ${C.strong}`, color: C.muted, fontSize: 15 }}>{s.tx(L.searchMenu)}</span>
              <span style={{ width: 44, height: 44, border: `1px solid ${C.strong}`, borderRadius: 2, display: 'grid', placeItems: 'center', color: C.ink2 }}>
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="14" height="14" rx="1.5" /><circle cx="7.2" cy="7.4" r="1.4" /><path d="M3 14l4-4 3.2 3.2L13 10l4 4" /></svg>
              </span>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              {[{ id: 'all', label: L.catAll }, ...CATS].map((c) => (
                <span key={c.id} ref={s.target(`cat-${c.id}`)} style={{ height: 36, padding: '0 16px', borderRadius: 999, display: 'grid', placeItems: 'center', ...caps(s.ar), border: `1px solid ${cat === c.id ? C.accentBorder : C.strong}`, background: cat === c.id ? C.tint : 'transparent', color: cat === c.id ? C.accentSoft : C.ink2 }}>{s.tx(c.label)}</span>
              ))}
            </div>
          </div>
          <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
            <div style={{ flex: 3, padding: '14px 22px', borderInlineEnd: `1px solid ${C.border}`, overflow: 'hidden' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                {dishes.map((d) => {
                  const n = lines.filter((l) => l.id === d.id).reduce((a, l) => a + l.qty, 0);
                  const on = n > 0;
                  return (
                    <div key={d.id} ref={s.target(`dish-${d.id}`)} style={{ position: 'relative', minHeight: 70, padding: 12, borderRadius: 2, border: `1px solid ${on ? C.accent : C.border}`, background: on ? C.tint : C.elevated, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 6, transform: o.pressed === `dish-${d.id}` ? 'scale(0.96)' : undefined, boxShadow: glowRing(g[`dish-${d.id}`]) }}>
                      {on && <span style={{ position: 'absolute', top: 6, insetInlineEnd: 6, minWidth: 20, height: 20, padding: '0 5px', borderRadius: 10, background: C.accent, color: '#fff', ...NUM, fontSize: 11, display: 'grid', placeItems: 'center' }}>{n}</span>}
                      <span style={{ fontSize: 13, lineHeight: 1.25, paddingInlineEnd: on ? 22 : 0 }}>{d.name}</span>
                      <Num v={d.price} size={11} color={on ? C.accentSoft : C.muted} />
                    </div>
                  );
                })}
              </div>
            </div>
            <div style={{ flex: 2, minWidth: 340, display: 'flex', flexDirection: 'column', background: C.base }}>
              <div style={{ flex: 1, padding: '8px 22px', overflow: 'hidden' }}>
                {lines.length === 0 ? (
                  <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, textAlign: 'center' }}>
                    <p style={{ margin: 0, fontFamily: s.ar ? F.ar : F.display, fontStyle: 'italic', color: C.muted, fontSize: s.ar ? 15 : 18 }}>{s.tx(L.tapDish)}</p>
                    <Cap>{s.tx(L.pickFromMenu)}</Cap>
                  </div>
                ) : (
                  lines.map((l, i) => (
                    <div key={i} ref={s.target(`tl-${i}`)} style={{ padding: '8px 0', borderBottom: `1px solid ${C.border}` }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ flex: 1, minWidth: 0, fontSize: 13 }}>
                          {l.name}
                          {l.mods ? <Cap style={{ display: 'block', textTransform: 'none', letterSpacing: 0, marginTop: 2 }}>{l.mods}</Cap> : null}
                        </span>
                        <span style={{ width: 30, height: 30, border: `1px solid ${C.strong}`, borderRadius: 2, display: 'grid', placeItems: 'center' }}>−</span>
                        <span style={{ ...NUM, fontSize: 13, minWidth: 20, textAlign: 'center' }}>{l.qty}</span>
                        <span ref={s.target(`tl-plus-${i}`)} style={{ width: 30, height: 30, border: `1px solid ${C.strong}`, borderRadius: 2, display: 'grid', placeItems: 'center' }}>+</span>
                        <span ref={s.target(`tl-hold-${i}`)} style={{ height: 30, minWidth: 50, padding: '0 9px', borderRadius: 2, display: 'grid', placeItems: 'center', ...caps(s.ar, 10), border: `1px solid ${l.hold ? C.warning : C.strong}`, color: l.hold ? C.warning : C.ink2, background: l.hold ? C.warningTint : 'transparent', marginInlineStart: 2 }}>{s.tx(l.hold ? L.held : L.hold)}</span>
                        <span style={{ minWidth: 52, textAlign: 'end' }}><Num v={l.qty * l.price} size={13} /></span>
                      </div>
                      <div ref={s.target(`tl-note-${i}`)} style={{ marginTop: 6, height: 28, display: 'flex', alignItems: 'center', borderBottom: `1px solid ${o.noteFocus === i ? C.accentSoft : C.strong}`, fontSize: 12, color: l.note ? C.ink : C.muted, fontStyle: l.note ? 'normal' : 'normal' }}>
                        {l.note || s.tx(L.kitchenNote)}
                        {o.noteFocus === i && <span style={{ width: 1.5, height: 14, marginInlineStart: 1, background: Math.floor(s.frame / 15) % 2 ? 'transparent' : C.ink }} />}
                      </div>
                    </div>
                  ))
                )}
              </div>
              <div style={{ padding: '12px 22px 14px', borderTop: `1px solid ${C.border}`, background: C.surface }}>
                <div style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'flex-end' }}>
                  <span style={{ flex: 1, height: 38, display: 'flex', alignItems: 'center', borderBottom: `1px solid ${C.strong}`, color: C.muted, fontSize: 13 }}>{s.tx(L.discountCode)}</span>
                  <PBtn h={38}>{s.tx(L.apply)}</PBtn>
                </div>
                <Row label={s.tx(L.subtotal)} value={sub} />
                <Row label={`${s.tx(L.tax)} (5%)`} value={tax} />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 3 }}>
                  <Cap color={C.ink}>{s.tx(L.total)}</Cap>
                  <Money v={total} size={16} />
                </div>
                <Cap style={{ display: 'block', margin: '8px 0 6px' }}>{s.tx(L.collectNow)}</Cap>
                <div style={{ display: 'flex', gap: 8 }}>
                  {[['none', L.notYet], ['cash', L.cash], ['card', L.card]].map(([k, lb]) => {
                    const on = (o.payNow || 'none') === k;
                    return <PBtn key={k} h={38} tid={`paynow-${k}`} style={{ flex: 1, borderColor: on ? C.accent : C.strong, background: on ? C.tint : 'transparent', color: on ? C.accentSoft : C.ink2 }}>{s.tx(lb)}</PBtn>;
                  })}
                </div>
                <PBtn kind="primary" h={46} tid="review-btn" disabled={!lines.length} pressed={o.pressed === 'review'} style={{ width: '100%', marginTop: 8, boxShadow: glowRing(g.review) }}>
                  {s.tx(L.reviewOrderBtn)} {count ? `· ${count} ` : ''}· <Money v={total} size={11} />
                </PBtn>
              </div>
            </div>
          </div>
          <ReviewSheet open={o.review || 0} o={o} lines={lines} count={count} />
        </div>
      </div>
    </>
  );
}

function ReviewSheet({ open, o, lines, count }) {
  const s = useStage();
  if (open <= 0) return null;
  const held = lines.some((l) => l.hold);
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: open, zIndex: 70 }} />
      <div style={{ position: 'absolute', insetInline: 0, bottom: 0, zIndex: 71, background: C.surface, borderRadius: '8px 8px 0 0', transform: `translateY(${(1 - open) * 100}%)`, boxShadow: '0 -16px 48px rgba(0,0,0,0.25)' }}>
        <div style={{ padding: '14px 22px', borderBottom: `1px solid ${C.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ margin: 0, ...display(s.ar, 22, 300) }}>{s.tx(L.reviewOrder)} · <span dir="ltr">{o.title}</span></h2>
          <span style={{ width: 40, height: 40, border: `1px solid ${C.strong}`, borderRadius: 4, display: 'grid', placeItems: 'center', color: C.ink2 }}>✕</span>
        </div>
        <div style={{ padding: '4px 22px' }}>
          {lines.map((l, i) => (
            <div key={i} style={{ padding: '9px 0', borderBottom: `1px solid ${C.border}` }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                <span style={{ flex: 1, fontSize: 15 }}>
                  {l.name}
                  {l.hold && <Cap color={C.warning} style={{ marginInlineStart: 8 }}>⏸ {s.tx(L.held)}</Cap>}
                  {l.mods ? <Cap style={{ display: 'block', textTransform: 'none', letterSpacing: 0 }}>{l.mods}</Cap> : null}
                </span>
                <span style={{ minWidth: 60, textAlign: 'end' }}><Num v={l.qty * l.price} size={15} /></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
                <span style={{ width: 30, height: 30, border: `1px solid ${C.strong}`, borderRadius: 2, display: 'grid', placeItems: 'center' }}>−</span>
                <span style={{ ...NUM, fontSize: 16, minWidth: 28, textAlign: 'center' }}>{l.qty}</span>
                <span style={{ width: 30, height: 30, border: `1px solid ${C.strong}`, borderRadius: 2, display: 'grid', placeItems: 'center' }}>+</span>
                {l.note ? <span style={{ flex: 1, fontFamily: F.display, fontStyle: 'italic', fontSize: 13, color: C.ink2, paddingInlineStart: 8 }}>“{l.note}”</span> : <span style={{ flex: 1 }} />}
                <PBtn h={30} style={{ color: C.ink2 }}>{s.tx(L.remove)}</PBtn>
              </div>
            </div>
          ))}
        </div>
        <div style={{ padding: '14px 22px', borderTop: `1px solid ${C.border}`, background: C.elevated, display: 'flex', gap: 8 }}>
          <PBtn h={50} style={{ flex: 1 }}>{s.tx(L.addMore)}</PBtn>
          <PBtn kind="primary" h={50} tid="send-btn" pressed={o.pressed === 'send'} style={{ flex: 2 }}>
            {s.tx(L.sendA)} {count} {s.tx(L.sendB)}{held ? ` ${s.tx(L.holdsWait)}` : ''}
          </PBtn>
        </div>
      </div>
    </>
  );
}

/** Options sheet for "Saffron Chicken Machboos". v: { chosen: null|0|1, qty, warn, pressed } */
export function OptionsSheet({ open, v = {} }) {
  const s = useStage();
  const choices = [{ name: 'Saffron Rice', add: 0 }, { name: 'Brown Rice', add: 0.3 }];
  const price = r3((4.5 + (v.chosen != null ? choices[v.chosen].add : 0)) * (v.qty || 1));
  return (
    <Sheet open={open} w={560} z={81} pad={0}>
      <div style={{ padding: '14px 22px', borderBottom: `1px solid ${C.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0, ...display(s.ar, 22, 300) }}>Saffron Chicken Machboos</h2>
        <span style={{ width: 40, height: 40, border: `1px solid ${C.strong}`, borderRadius: 4, display: 'grid', placeItems: 'center', color: C.ink2 }}>✕</span>
      </div>
      <div style={{ padding: '14px 22px 18px' }}>
        <div ref={s.target('opt-group')} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
          <Cap color={C.ink}>Rice Choice</Cap>
          <span style={{ fontSize: 11, color: v.warn ? C.accent : C.muted }}>{s.tx(L.required)}</span>
        </div>
        {choices.map((c, i) => {
          const on = v.chosen === i;
          return (
            <div key={i} ref={s.target(`opt-${i}`)} style={{ display: 'flex', alignItems: 'center', gap: 12, minHeight: 48, borderBottom: `1px solid ${C.border}` }}>
              <span style={{ width: 20, height: 20, borderRadius: '50%', border: `2px solid ${on ? C.accent : C.strong}`, background: on ? C.accent : 'transparent', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 11 }}>{on ? '✓' : ''}</span>
              <span style={{ flex: 1, fontSize: 15 }}>{c.name}</span>
              {c.add > 0 && <Num v={`+${f3(c.add)}`} size={13} color={C.ink2} />}
            </div>
          );
        })}
      </div>
      <div style={{ padding: '10px 22px 14px', borderTop: `1px solid ${C.border}`, background: C.elevated }}>
        {v.warn ? <p style={{ margin: '0 0 6px', fontSize: 11, color: C.accent }}>{s.tx(L.chooseFirst)}</p> : null}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 42, height: 42, border: `1px solid ${C.strong}`, borderRadius: 4, display: 'grid', placeItems: 'center', fontSize: 18 }}>−</span>
          <span style={{ ...NUM, fontSize: 17, minWidth: 24, textAlign: 'center' }}>{v.qty || 1}</span>
          <span ref={s.target('opt-plus')} style={{ width: 42, height: 42, border: `1px solid ${C.strong}`, borderRadius: 4, display: 'grid', placeItems: 'center', fontSize: 18 }}>+</span>
          <PBtn kind="primary" h={46} tid="opt-add" pressed={v.pressed} style={{ flex: 1 }}>{s.tx(L.optAdd)} · <Money v={price} size={11} /></PBtn>
        </div>
      </div>
    </Sheet>
  );
}

/** Void sheet. v: { reason, code, focus, pressed } */
export function VoidSheet({ open, v = {} }) {
  const s = useStage();
  const blink = Math.floor(s.frame / 15) % 2 === 0;
  return (
    <Sheet open={open} w={480}>
      <SheetTitle>{s.tx(L.voidTitle)}</SheetTitle>
      <p style={{ color: C.ink2, fontSize: 14, lineHeight: 1.5, margin: '8px 0 14px' }}>{s.tx(L.voidBody)}</p>
      <Cap color={C.ink}>{s.tx(L.reason)}</Cap>
      <div ref={s.target('void-reason')} style={{ minHeight: 52, padding: '6px 0', borderBottom: `1px solid ${v.focus === 'reason' ? C.accentSoft : C.strong}`, fontSize: 14, color: v.reason ? C.ink : C.muted, marginBottom: 14 }}>
        {v.reason || s.tx(L.reasonPh)}
        {v.focus === 'reason' && <span style={{ display: 'inline-block', width: 1.5, height: 16, verticalAlign: 'middle', background: blink ? C.ink : 'transparent' }} />}
      </div>
      <Cap color={C.ink}>{s.tx(L.managerPasscode)}</Cap>
      <div ref={s.target('void-code')} style={{ height: 42, display: 'flex', alignItems: 'center', borderBottom: `1px solid ${v.focus === 'code' ? C.accentSoft : C.strong}`, fontSize: 15, letterSpacing: v.code ? '0.3em' : 0, color: v.code ? C.ink : C.muted, marginBottom: 18 }} dir={v.code ? 'ltr' : undefined}>
        {v.code || s.tx(L.managerPh)}
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <PBtn h={46} style={{ flex: 1 }}>{s.tx(L.cancel)}</PBtn>
        <PBtn kind="primary" h={46} tid="void-confirm" disabled={!(v.reason && v.code)} pressed={v.pressed} style={{ flex: 1 }}>{s.tx(L.voidItem)}</PBtn>
      </div>
    </Sheet>
  );
}

export const ACCOUNTS = [
  { name: 'Blue Dhow Trading', owes: 11.55, limit: 300 },
  { name: 'Harbour View Clinic', owes: 56.735, limit: 150 },
  { name: 'Muscat Events Office', owes: 31.185, limit: 800 },
];

/**
 * Collect payment sheet. v: { amount, method, tendered, account, discounts:[label], applied:{label, amount}, pressed, glow }
 */
export function CollectSheet({ open, v = {} }) {
  const s = useStage();
  const amount = v.amount ?? 14.07;
  const method = v.method || 'cash';
  const t = v.tendered || '';
  const tn = Number(t || 0);
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'];
  return (
    <Sheet open={open} w={480}>
      <SheetTitle right={<Money v={amount} size={30} />}>{s.tx(L.collectPayment)}</SheetTitle>
      {v.discounts ? (
        <div style={{ marginTop: 14 }}>
          <Cap style={{ display: 'block', marginBottom: 6 }}>{s.tx(L.discount)}</Cap>
          {v.applied ? (
            <div ref={s.target('qd-applied')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: `1px solid ${C.success}`, borderRadius: 2, padding: '7px 10px', color: C.success }}>
              <span style={{ fontSize: 13 }}>{v.applied.label} · <span dir="ltr">−{f3(v.applied.amount)}</span></span>
              <PBtn h={34} tid="qd-remove" style={{ color: C.ink2 }}>{s.tx(L.qdRemove)}</PBtn>
            </div>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {v.discounts.map((d, i) => (
                <span key={i} ref={s.target(`qd-${i}`)} style={{ height: 42, padding: '0 14px', display: 'grid', placeItems: 'center', fontFamily: s.ar ? F.ar : F.display, fontSize: 16, border: `1px solid ${C.strong}`, borderRadius: 2, transform: v.pressed === `qd-${i}` ? 'scale(0.95)' : undefined, boxShadow: glowRing(v.glow === 'qd' ? 1 : 0) }}>{d}</span>
              ))}
            </div>
          )}
        </div>
      ) : null}
      <div style={{ display: 'flex', gap: 10, margin: '18px 0' }}>
        {[['cash', L.cash], ['card', L.card], ['account', L.onAccount]].map(([k, lb]) => (
          <PBtn key={k} kind="tab" active={method === k} h={52} tid={`pm-${k}`} style={{ flex: 1, ...(method === k ? {} : { color: C.ink2 }) }}>{s.tx(lb)}</PBtn>
        ))}
      </div>
      {method === 'cash' && (
        <>
          <div ref={s.target('pm-tendered')} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 34 }}>
            <Cap>{s.tx(L.tendered)}</Cap>
            <Num v={t === '' ? '—' : f3(tn)} size={22} />
          </div>
          {t !== '' && tn >= amount && (
            <div ref={s.target('pm-change')} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 34, borderRadius: 2, boxShadow: glowRing(v.glow === 'change' ? 1 : 0) }}>
              <Cap>{s.tx(L.change)}</Cap>
              <Num v={f3(tn - amount)} size={22} color={C.success} />
            </div>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 7, margin: '10px 0 16px' }}>
            {keys.map((k) => (
              <span key={k} ref={s.target(`key-${k}`)} style={{ height: 48, display: 'grid', placeItems: 'center', ...NUM, fontSize: 19, background: v.pressed === `key-${k}` ? C.tint : C.surface, border: `1px solid ${C.strong}`, borderRadius: 2 }}>{k}</span>
            ))}
          </div>
          <PBtn kind="primary" h={46} tid="pm-collect" pressed={v.pressed === 'collect'} style={{ width: '100%' }}>{s.tx(L.collect)} <Money v={amount} size={11} /></PBtn>
        </>
      )}
      {method === 'card' && (
        <>
          <p style={{ color: C.ink2, fontSize: 15, lineHeight: 1.5, margin: '0 0 20px' }}>{s.tx(L.runCard)}</p>
          <PBtn kind="primary" h={46} tid="pm-record" pressed={v.pressed === 'record'} style={{ width: '100%' }}>{s.tx(L.recordA)} <Money v={amount} size={11} /> {s.tx(L.recordB)}</PBtn>
        </>
      )}
      {method === 'account' && (
        <>
          <p style={{ color: C.ink2, fontSize: 15, lineHeight: 1.5, margin: '0 0 12px' }}>{s.tx(L.chargeToAccount)}</p>
          <div style={{ display: 'grid', gap: 8, marginBottom: 16 }}>
            {ACCOUNTS.map((a, i) => {
              const on = v.account === i;
              return (
                <div key={i} ref={s.target(`acct-${i}`)} style={{ padding: '9px 14px', border: `1px solid ${on ? C.accentBorder : C.strong}`, background: on ? C.tint : C.surface, borderRadius: 2 }}>
                  <Cap color={C.ink} style={{ display: 'block' }}>{a.name}</Cap>
                  <Cap size={10}>{s.tx(L.owes)} <span dir="ltr">{f3(a.owes)}</span> {s.tx(L.ofLimit)} <span dir="ltr">{f3(a.limit)}</span></Cap>
                </div>
              );
            })}
          </div>
          <PBtn kind="primary" h={46} tid="pm-charge" disabled={v.account == null} pressed={v.pressed === 'charge'} style={{ width: '100%' }}>{s.tx(L.chargeA)} <Money v={amount} size={11} /> {s.tx(L.chargeB)}</PBtn>
        </>
      )}
      <PBtn h={44} style={{ width: '100%', marginTop: 8 }}>{s.tx(L.cancel)}</PBtn>
    </Sheet>
  );
}

/** "Split selected" sheet. v: { items, total, n, paid:[method|null] , pressed } */
export function SplitSheet({ open, v = {} }) {
  const s = useStage();
  const total = v.total ?? 7.245;
  const portions = v.n ? (() => {
    const each = Math.floor((total / v.n) * 1000) / 1000;
    const arr = Array.from({ length: v.n }, () => each);
    arr[v.n - 1] = r3(total - each * (v.n - 1));
    return arr;
  })() : [];
  return (
    <Sheet open={open} w={480}>
      <SheetTitle right={<span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 14 }}><span dir="ltr" style={NUM}>{v.items ?? 1}</span> {s.tx(L.itemsDot)} <Money v={total} size={14} /></span>}>{s.tx(L.splitSelected)}</SheetTitle>
      {v.n ? (
        <div style={{ marginTop: 18 }}>
          {portions.map((p, i) => (
            <div key={i} ref={s.target(`portion-${i}`)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: `1px solid ${C.border}` }}>
              <span style={{ color: C.ink2, fontSize: 15 }}>{s.tx(L.portion)} {i + 1}<span style={{ marginInlineStart: 10 }}><Num v={p} size={15} color={C.ink} /></span></span>
              {v.paid?.[i] ? (
                <span style={{ height: 24, padding: '0 9px', display: 'grid', placeItems: 'center', ...caps(s.ar, 10), fontWeight: 600, color: C.success, background: C.successTint, borderRadius: 2 }}>{s.tx(v.paid[i] === 'cash' ? L.cash : L.card)} ✓</span>
              ) : (
                <span style={{ display: 'flex', gap: 8 }}>
                  <PBtn h={38} tid={`portion-${i}-cash`} pressed={v.pressed === `portion-${i}-cash`}>{s.tx(L.cash)}</PBtn>
                  <PBtn h={38} tid={`portion-${i}-card`} pressed={v.pressed === `portion-${i}-card`}>{s.tx(L.card)}</PBtn>
                </span>
              )}
            </div>
          ))}
          <Cap style={{ display: 'block', marginTop: 14 }}>{s.tx(L.changeSplit)}</Cap>
        </div>
      ) : (
        <>
          <Cap style={{ display: 'block', margin: '18px 0 8px' }}>{s.tx(L.splitHowMany)}</Cap>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 7 }}>
            {[2, 3, 4, 5, 6, 7, 8].map((n) => (
              <span key={n} ref={s.target(`ways-${n}`)} style={{ height: 76, border: `1px solid ${C.strong}`, borderRadius: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, transform: v.pressed === `ways-${n}` ? 'scale(0.96)' : undefined }}>
                <Num v={n} size={28} />
                <Cap size={10}><span dir="ltr">{f3(total / n)}</span> {s.tx(L.each)}</Cap>
              </span>
            ))}
          </div>
        </>
      )}
      <PBtn h={44} style={{ width: '100%', marginTop: 18 }}>{s.tx(L.close)}</PBtn>
    </Sheet>
  );
}

// ---------------- Shift & day ----------------
/** Open-shift sheet. v: { cash, focus, label, pressed } */
export function OpenShiftSheet({ open, v = {} }) {
  const s = useStage();
  return (
    <Sheet open={open} w={440}>
      <SheetTitle>{s.tx(L.openYourShift)}</SheetTitle>
      <p style={{ color: C.ink2, fontSize: 15, margin: '8px 0 18px' }}>{s.tx(L.countDrawer)}</p>
      <Cap color={C.ink}>{s.tx(L.openingCash)} (<RialMini />)</Cap>
      <div ref={s.target('os-cash')} style={{ height: 50, display: 'flex', alignItems: 'center', borderBottom: `1px solid ${v.focus === 'cash' ? C.accentSoft : C.strong}`, marginBottom: 16 }}>
        <Num v={v.cash || ''} size={22} />
        {v.focus === 'cash' && <span style={{ width: 1.5, height: 24, background: Math.floor(s.frame / 15) % 2 ? 'transparent' : C.ink }} />}
      </div>
      <Cap color={C.ink}>{s.tx(L.shiftLabel)}</Cap>
      <div style={{ display: 'flex', gap: 8, margin: '8px 0' }}>
        {[['day', L.shiftDay], ['night', L.shiftNight]].map(([k, lb]) => {
          const on = v.label === k;
          return <PBtn key={k} h={30} tid={`os-${k}`} style={{ borderColor: on ? C.accent : C.strong, background: on ? C.accent : 'transparent', color: on ? '#fff' : C.ink2 }}>{s.tx(lb)}</PBtn>;
        })}
      </div>
      <div style={{ height: 40, display: 'flex', alignItems: 'center', borderBottom: `1px solid ${C.strong}`, fontSize: 15, color: v.label ? C.ink : C.muted, marginBottom: 20 }}>
        {v.label ? s.tx(v.label === 'day' ? L.shiftDay : L.shiftNight) : s.tx(L.shiftLabelPh)}
      </div>
      <PBtn kind="primary" h={46} tid="os-open" disabled={!v.cash} pressed={v.pressed} style={{ width: '100%' }}>{s.tx(L.openShift)}</PBtn>
    </Sheet>
  );
}

function RialMini() {
  return (
    <svg width={16} height={8} viewBox="0 0 60 30" fill="currentColor" style={{ display: 'inline-block', verticalAlign: 'baseline' }}>
      <path d="M21 18C20 13 20 8 22.5 5 25 2 28 1 30.5 1 35 1 39 4 39 8c0 3-1 5-2 7-1-3-4-5-8-5-3 0-5 1-5 3 0 2 1 4 1.5 5z" />
      <path d="M7 18h51l-1 4H6zM3 25h53l-2 4H1zM22 22h10l4 3H26z" />
    </svg>
  );
}

/** Close-shift sheet, then the Z-report. v: { counted, focus, z, pressed } */
export function CloseShiftSheet({ open, v = {} }) {
  const s = useStage();
  if (v.z) {
    const rows = [[L.cashSales, '64.300'], [L.amwalSales, '41.900'], [L.tips, '0.000'], [L.refunds, '−0.000'], [L.ordersLabel, '17']];
    return (
      <Sheet open={open} w={440}>
        <SheetTitle tid="z-title">{s.tx(L.zReport)}</SheetTitle>
        <div style={{ marginTop: 16 }}>
          {rows.map(([lb, val], i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}><Cap>{s.tx(lb)}</Cap><Num v={val} size={13} /></div>
          ))}
          <div style={{ height: 1, background: C.strong, margin: '10px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}><Cap>{s.tx(L.expectedCash)}</Cap><Num v="84.300" size={13} /></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}><Cap>{s.tx(L.counted)}</Cap><Num v="84.300" size={13} /></div>
          <div ref={s.target('z-diff')} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}><Cap color={C.ink}>{s.tx(L.discrepancy)}</Cap><Num v="0.000" size={17} color={C.success} /></div>
        </div>
        <PBtn kind="primary" h={46} tid="z-done" pressed={v.pressed === 'done'} style={{ width: '100%', marginTop: 20 }}>{s.tx(L.done)}</PBtn>
      </Sheet>
    );
  }
  return (
    <Sheet open={open} w={440}>
      <SheetTitle>{s.tx(L.closeShift)}</SheetTitle>
      <Cap style={{ display: 'block', margin: '6px 0 18px' }}><span dir="ltr">{s.tx(L.openedAt)}</span></Cap>
      <Cap color={C.ink}>{s.tx(L.cashCounted)} (<RialMini />)</Cap>
      <div ref={s.target('cs-counted')} style={{ height: 50, display: 'flex', alignItems: 'center', borderBottom: `1px solid ${v.focus ? C.accentSoft : C.strong}`, marginBottom: 20 }}>
        <Num v={v.counted || ''} size={22} />
        {v.focus && <span style={{ width: 1.5, height: 24, background: Math.floor(s.frame / 15) % 2 ? 'transparent' : C.ink }} />}
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <PBtn h={46} style={{ flex: 1 }}>{s.tx(L.notYet)}</PBtn>
        <PBtn kind="primary" h={46} tid="cs-close" disabled={!v.counted} pressed={v.pressed === 'close'} style={{ flex: 1 }}>{s.tx(L.closeShift)}</PBtn>
      </div>
    </Sheet>
  );
}

/** Close-the-day sheet. v: { counted, focus, pressed, glow } */
export function CloseDaySheet({ open, v = {} }) {
  const s = useStage();
  const rows = [[L.cash, '64.300'], [L.card, '41.900'], [L.online, '0.000'], [L.tips, '0.000'], [L.refunds, '3.890', C.accent]];
  const g = v.glow;
  return (
    <Sheet open={open} w={460}>
      <Cap><span dir="ltr">2026-12-02</span></Cap>
      <h2 style={{ margin: '2px 0 12px', ...display(s.ar, 24, 300) }}>{s.tx(L.closeTheDay)}</h2>
      <div ref={s.target('cd-collected')} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '4px 0', borderRadius: 2, boxShadow: glowRing(g === 'collected' ? 1 : 0) }}>
        <span style={{ fontSize: 15 }}>{s.tx(L.collectedToday)}</span><Money v={106.2} size={16} />
      </div>
      {rows.map(([lb, val, col], i) => (
        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}><Cap>{s.tx(lb)}</Cap><Num v={val} size={13} color={col} /></div>
      ))}
      <div style={{ height: 1, background: C.border, margin: '6px 0' }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}><Cap>{s.tx(L.openingFloat)}</Cap><Num v="20.000" size={13} /></div>
      <div ref={s.target('cd-expected')} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '4px 0', borderRadius: 2, boxShadow: glowRing(g === 'expected' ? 1 : 0) }}>
        <span style={{ fontSize: 15 }}>{s.tx(L.expectedInDrawer)}</span><Num v="80.410" size={16} />
      </div>
      <p ref={s.target('cd-open-tabs')} style={{ margin: '8px 0 0', ...caps(s.ar), color: C.warning, lineHeight: 1.6, borderRadius: 2, boxShadow: glowRing(g === 'tabs' ? 1 : 0) }}>
        <span dir="ltr">2</span> {s.tx(L.tablesOpenA)} {s.tx(L.tablesOpenB)} (<span dir="ltr">22.470</span>). {s.tx(L.carryTomorrow)}
      </p>
      <Cap color={C.ink} style={{ display: 'block', marginTop: 18 }}>{s.tx(L.countedCash)}</Cap>
      <div ref={s.target('cd-counted')} style={{ height: 50, display: 'flex', alignItems: 'center', borderBottom: `1px solid ${v.focus ? C.accentSoft : C.strong}` }}>
        <Num v={v.counted || '0.000'} size={20} color={v.counted ? C.ink : C.muted} />
        {v.focus && <span style={{ width: 1.5, height: 22, background: Math.floor(s.frame / 15) % 2 ? 'transparent' : C.ink }} />}
      </div>
      {v.counted === '80.410' && <p style={{ margin: '6px 0 0', fontSize: 13, color: C.success }}>{s.tx(L.balances)}</p>}
      <Cap color={C.ink} style={{ display: 'block', marginTop: 14 }}>{s.tx(L.notesOpt)}</Cap>
      <div style={{ height: 40, borderBottom: `1px solid ${C.strong}` }} />
      <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
        <PBtn h={46} style={{ flex: 1 }}>{s.tx(L.notYet)}</PBtn>
        <PBtn kind="primary" h={46} tid="cd-close" disabled={!v.counted} pressed={v.pressed} style={{ flex: 1 }}>{s.tx(L.closeDay)}</PBtn>
      </div>
    </Sheet>
  );
}

// ---------------- Header popovers / drawers ----------------
/** Floor calls drawer. v: { calls:[{table, type:'bill'|'waiter', ago, status, note}], pressed } */
export function CallsDrawer({ open, v = {} }) {
  const s = useStage();
  if (open <= 0) return null;
  const calls = v.calls || [];
  return (
    <>
      <Dim open={open} z={40} />
      <div style={{ position: 'absolute', zIndex: 41, top: 0, bottom: 0, insetInlineEnd: 0, width: 380, background: C.elevated, transform: `translateX(${(1 - open) * 100 * (s.ar ? -1 : 1)}%)`, boxShadow: '0 0 40px -10px rgba(10,8,5,.35)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 22px', borderBottom: `1px solid ${C.border}` }}>
          <h2 style={{ margin: 0, ...display(s.ar, 24, 300) }}>{s.tx(L.floorCalls)}</h2>
          <Cap>{s.tx(L.close)}</Cap>
        </div>
        <div style={{ padding: 18 }}>
          {calls.length === 0 && <p style={{ textAlign: 'center', marginTop: 40, fontFamily: s.ar ? F.ar : F.display, fontStyle: 'italic', fontSize: s.ar ? 15 : 18, color: C.muted }}>{s.tx(L.allQuiet)}</p>}
          {calls.map((c, i) => {
            const bill = c.type === 'bill';
            const tone = bill ? C.warning : C.accent;
            const resolved = c.status === 'resolved';
            return (
              <div key={i} ref={s.target(`call-${i}`)} style={{ marginBottom: 10, borderRadius: 6, border: `1px solid ${C.strong}`, borderInlineStart: `3px solid ${resolved ? C.border : tone}`, background: c.status === 'pending' ? C.surface : C.elevated, padding: 14, opacity: resolved ? 0.45 : 1 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <span style={{ width: 34, height: 34, borderRadius: 2, background: C.tint, color: tone, display: 'grid', placeItems: 'center', flex: 'none' }}>
                    {bill ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 2h12v20l-3-2-3 2-3-2-3 2z" /><path d="M9 7h6M9 11h6" /></svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>
                    )}
                  </span>
                  <div style={{ flex: 1 }}>
                    <span style={{ fontFamily: F.display, fontSize: 28, lineHeight: 1 }} dir="ltr">{c.table}</span>
                    <Cap style={{ marginInlineStart: 8 }}>{s.tx(bill ? L.billRequest : L.waiterCall)} · {s.tx(c.ago || L.now)}</Cap>
                  </div>
                  <span style={{ height: 20, padding: '0 7px', display: 'grid', placeItems: 'center', ...caps(s.ar, 10), fontWeight: 600, borderRadius: 2, color: c.status === 'pending' ? C.accent : c.status === 'acknowledged' ? C.warning : C.success, background: c.status === 'pending' ? C.tint : c.status === 'acknowledged' ? C.warningTint : C.successTint }}>{c.status}</span>
                </div>
                {c.note && <p style={{ margin: '10px 0 0', padding: '7px 12px', borderInlineStart: `2px solid ${tone}`, background: C.base, fontFamily: F.display, fontStyle: 'italic', fontSize: 14 }}>"{c.note}"</p>}
                {!resolved && (
                  <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                    {c.status === 'pending' && <PBtn kind="primary" h={40} tid={`call-${i}-way`} pressed={v.pressed === `call-${i}-way`} style={{ flex: 1 }}>{s.tx(L.onMyWay)}</PBtn>}
                    <PBtn h={40} tid={`call-${i}-resolve`} pressed={v.pressed === `call-${i}-resolve`} style={{ flex: 1 }}>{s.tx(L.resolve)}</PBtn>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

/** Small popover under a header button. anchorEnd = px from the inline end of the screen. */
function Popover({ open, end, w = 300, children }) {
  if (open <= 0) return null;
  return (
    <div style={{ position: 'absolute', zIndex: 45, top: HEADER_H - 4, insetInlineEnd: end, width: w, background: C.elevated, border: `1px solid ${C.border}`, borderRadius: 4, padding: 14, boxShadow: '0 12px 30px -10px rgba(10,8,5,.3)', opacity: open, transform: `translateY(${(1 - open) * -6}px)` }}>
      {children}
    </div>
  );
}

/** Printer popover. v: { offline, jobs:[{kind, table, time}], recent, pressed } */
export function PrinterPopover({ open, v = {} }) {
  const s = useStage();
  const jobs = v.jobs || [];
  return (
    <Popover open={open} end={640} w={300}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <Cap color={v.offline ? C.accent : C.success}>{s.tx(v.offline ? L.printerOffline : L.printerReady)}</Cap>
        {jobs.length > 0 && <PBtn h={30} tid="pr-try-all" pressed={v.pressed === 'try'}>{s.tx(L.tryAll)}</PBtn>}
      </div>
      {v.offline && jobs.length > 0 && <Cap color={C.accent} style={{ display: 'block', lineHeight: 1.5, marginBottom: 6 }}>{s.tx(L.gaveUp)}</Cap>}
      {jobs.length === 0 && <p ref={s.target('pr-status')} style={{ margin: '0 0 6px', fontFamily: s.ar ? F.ar : F.display, fontStyle: 'italic', fontSize: s.ar ? 13 : 15, color: C.muted }}>{s.tx(L.everythingPrinted)}</p>}
      {jobs.map((j, i) => (
        <div key={i} ref={s.target(`pr-job-${i}`)} style={{ padding: '8px 0', borderBottom: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13 }}>{s.tx(j.kind)} <span dir="ltr">{j.table}</span></div>
            <Cap size={10} color={C.accent}><span dir="ltr">{j.time}</span></Cap>
          </div>
          <PBtn h={26} style={{ padding: '0 8px' }}>{s.tx(L.print)}</PBtn>
          <Cap size={10}>{s.tx(L.browser)}</Cap>
          <Cap size={10}>{s.tx(L.discard)}</Cap>
        </div>
      ))}
      {jobs.length > 0 && <PBtn kind="accent" h={32} style={{ width: '100%', marginTop: 8 }}>{s.tx(L.clearWaiting)}</PBtn>}
      {[L.kotOnSend, L.receiptWhenPaid].map((lb, i) => (
        <div key={i} ref={s.target(`pr-opt-${i}`)} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '9px 0', borderBottom: `1px solid ${C.border}` }}>
          <span style={{ width: 15, height: 15, borderRadius: 3, background: C.accent, display: 'grid', placeItems: 'center' }}>
            <svg width="9" height="9" viewBox="0 0 10 10" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M1.5 5.2l2.2 2.2L8.5 2.6" /></svg>
          </span>
          <span style={{ fontSize: 13 }}>{s.tx(lb)}</span>
        </div>
      ))}
      <p style={{ margin: '8px 0 0', fontSize: 11, color: C.muted, lineHeight: 1.5 }}>{s.tx(L.printerSetupElsewhere)}</p>
    </Popover>
  );
}

export function OrdersPopover({ open }) {
  const s = useStage();
  return (
    <Popover open={open} end={760} w={280}>
      <span ref={s.target('orders-pop')}><Cap color={C.success}>{s.tx(L.ordersSynced)}</Cap></span>
      <p style={{ margin: '8px 0 0', ...caps(s.ar), color: C.muted, fontStyle: 'italic' }}>{s.tx(L.everyOrderOnServer)}</p>
    </Popover>
  );
}

/** Full POS screen: header + floor + bill panel. */
export function PosScreen({ h, floor, bill, children }) {
  return (
    <div style={{ position: 'absolute', inset: 0, background: C.base }}>
      <Floor st={floor} />
      <BillPanel st={bill} />
      <PosHeader h={h} />
      {children}
    </div>
  );
}
