// Re-created Orders page (route "/orders"): Live floor + bill panel, and Day orders.
// Saffron Table UAT demo data; invented names and number plates only (privacy).
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { Btn, C, F, Rial, caps } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { Icon } from '../../../icons.jsx';
import { L } from './labels.js';

const AMBER = { bg: 'rgba(230,126,34,0.10)', border: 'rgba(230,126,34,0.4)', ink: C.warning };
const CALL = { bg: 'rgba(192,57,43,0.10)', border: 'rgba(192,57,43,0.4)', ink: C.accent };
const PLATE = '#F2C200';

// ---------------- Data ----------------
export const FLOOR = [
  { n: 'T-1', st: 'open', orders: 1, total: '14.070' },
  { n: 'T-2', st: 'open', orders: 0, total: '0.000' },
  ...[3, 4, 5, 6, 7, 8].map((i) => ({ n: `T-${i}`, st: 'empty' })),
];
const SORT = { calling: 0, bill: 1, open: 2, empty: 4 };

export const T1_ORDER = {
  ref: '#3915 · 02:15 AM', status: 'preparing', total: '14.070',
  items: [['×1', 'Slow-Cooked Lamb Shuwa', '6.900'], ['×1', 'Roasted Garlic Hummus', '1.800'], ['×1', 'Saffron Karak', '0.700'], ['×1', 'Saffron Milk Cake', '2.400'], ['×1', 'Spanish Latte', '1.600']],
  totals: [[L.subtotal, '13.400'], [L.tax, '0.670']],
};
export const C101_LIVE = {
  ref: '#3922 · 02:31 AM', status: 'ready', total: '6.510',
  items: [['×1', 'Chargrilled Mishkak Platter', '4.800'], ['×2', 'Saffron Karak', '1.400']],
  totals: [[L.subtotal, '6.200'], [L.tax, '0.310']],
};

// Day orders
export const TODAY_CARDS = [
  { n: 'T-101', orders: 1, total: '19.530' },
  { n: 'T-102', orders: 1, total: '1.890' },
  { n: 'T-103', orders: 1, total: '10.080' },
];
const plates = ['12345 AB', '20481 MR', '7316 H', '45120 D', '68753 S', '30962 MR', '51207 H', '19034 B', '84211 D', '27650 S', '60318 MR', '43579 B', '90142 H'];
const cTotals = ['6.510', '12.600', '11.025', '12.600', '7.875', '13.440', '9.975', '7.770', '17.115', '15.435', '19.740', '16.380', '15.120'];
const cNums = [101, 106, 107, 111, 112, 113, 116, 118, 120, 121, 122, 125, 129];
export const NOV5_CARDS = [
  ...cNums.map((n, i) => ({ n: `C-${n}`, plate: plates[i], orders: 1, total: cTotals[i] })),
  { n: 'T-1', orders: 5, total: '63.105' }, { n: 'T-2', orders: 5, total: '122.640' }, { n: 'T-3', orders: 4, total: '133.035' },
  { n: 'T-4', orders: 7, total: '84.525' }, { n: 'T-5', orders: 6, total: '92.140' }, { n: 'T-6', orders: 4, total: '68.515' },
  { n: 'T-7', orders: 8, total: '161.655' }, { n: 'T-8', orders: 7, total: '185.640' },
  ...[102, 103, 104, 105].map((n, i) => ({ n: `T-${n}`, orders: 1, total: ['9.870', '14.385', '6.720', '21.000'][i] })),
];

const STAFF = 'Maha Al Farsi';
const STAFF2 = 'Hamad Al Kindi';
export const BILL_T101 = {
  ref: '#261202-995B67', kot: 'KOT-ON-0030', time: '08:38 AM', status: 'preparing', total: '19.530', by: STAFF,
  items: [['×2', 'Slow-Cooked Lamb Shuwa', '13.800'], ['×1', 'Chargrilled Mishkak Platter', '4.800']],
  totals: [[L.subtotal, '18.600'], [L.tax, '0.930']],
};
export const BILL_C101 = {
  ref: '#261105-69FDEC', kot: 'KOT-CAR-0010', time: '12:27 PM', status: 'served', total: '6.510',
  items: [['×1', 'Chargrilled Mishkak Platter', '4.800'], ['×2', 'Saffron Karak', '1.400']],
  totals: [[L.subtotal, '6.200'], [L.tax, '0.310']],
};
export const BILLS_T7 = [
  { ref: '#261105-888C13', kot: 'KOT-TA-0014', time: '01:08 PM', status: 'served', total: '19.950', by: STAFF2,
    items: [['×1', 'Lamb Madfoon', '7.200'], ['×1', 'Shish Taouk Plate', '4.200'], ['×1', 'Lamb Sambousek', '2.200'], ['×1', 'Spanish Latte', '1.600'], ['×2', 'Saffron Karak', '1.400'], ['×1', 'Saffron Milk Cake', '2.400']],
    totals: [[L.subtotal, '19.000'], [L.tax, '0.950']] },
  { ref: '#261105-52B630', kot: 'KOT-TA-0026', time: '02:46 PM', status: 'served', total: '49.665', by: STAFF2,
    items: [['×2', 'Slow-Cooked Lamb Shuwa', '13.800'], ['×1', 'Lamb Madfoon', '7.200'], ['×1', 'Saffron Chicken Machboos', '4.800'], ['×1', 'Saffron Chicken Machboos', '4.500'], ['×1', 'Spicy Chicken Masala', '4.600'], ['×1', 'Saffron Garden Bowl', '2.600'], ['×1', 'Hammour in Spinach Cream', '8.000'], ['×1', 'Roasted Garlic Hummus', '1.800']],
    totals: [[L.subtotal, '47.300'], [L.tax, '2.365']] },
  { ref: '#261105-A1D7E4', kot: 'KOT-TA-0031', time: '04:12 PM', status: 'served', total: '16.910', by: STAFF,
    items: [['×1', 'Hammour in Spinach Cream', '8.000'], ['×1', 'Lamb Sambousek', '2.200'], ['×1', 'Saffron Milk Cake', '2.400'], ['×1', 'Spanish Latte', '1.600']],
    totals: [[L.subtotal, '14.200'], [L.tax, '0.710'], [L.tip, '2.000']] },
  { ref: '#261105-3C90B2', kot: 'KOT-TA-0040', time: '06:05 PM', status: 'served', total: '15.120', by: STAFF2,
    items: [['×2', 'Lamb Madfoon', '14.400']], totals: [[L.subtotal, '14.400'], [L.tax, '0.720']] },
  { ref: '#261105-7E25F0', kot: 'KOT-TA-0047', time: '07:20 PM', status: 'served', total: '21.735', by: STAFF2,
    items: [['×3', 'Slow-Cooked Lamb Shuwa', '20.700']], totals: [[L.subtotal, '20.700'], [L.tax, '1.035']] },
  { ref: '#261105-B4419A', kot: 'KOT-TA-0055', time: '08:42 PM', status: 'served', total: '9.450', by: STAFF,
    items: [['×1', 'Chargrilled Mishkak Platter', '4.800'], ['×1', 'Shish Taouk Plate', '4.200']], totals: [[L.subtotal, '9.000'], [L.tax, '0.450']] },
  { ref: '#261105-D09C31', kot: 'KOT-TA-0061', time: '09:31 PM', status: 'served', total: '18.480', by: STAFF2,
    items: [['×2', 'Saffron Chicken Machboos', '9.600'], ['×2', 'Saffron Milk Cake', '4.800'], ['×2', 'Spanish Latte', '3.200']], totals: [[L.subtotal, '17.600'], [L.tax, '0.880']] },
  { ref: '#261105-F61A08', kot: 'KOT-TA-0068', time: '10:54 PM', status: 'served', total: '10.345', by: STAFF,
    items: [['×1', 'Saffron Chicken Machboos', '4.500'], ['×1', 'Saffron Garden Bowl', '2.600'], ['×1', 'Roasted Garlic Hummus', '1.800']], totals: [[L.subtotal, '8.900'], [L.tax, '0.445'], [L.tip, '1.000']] },
];

// ---------------- Page frame ----------------
/**
 * Orders page: full-bleed (no title), tab bar on top, floor on the left, bill panel on the right.
 * Phone: the bill replaces the floor (phoneDetail) with a back link above it.
 */
export function OrdersScreen({ tab = 'live', floor, panel, phoneDetail, refreshPressed, menuOpen = 0 }) {
  const s = useStage();
  const live = tab === 'live';
  const H = s.phone ? 744 : 800;
  const tabs = (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <Btn kind="tab" active={live} tid="tab-live">{s.tx(L.tabLive)}</Btn>
      <Btn kind="tab" active={!live} tid="tab-day">{s.tx(L.tabDay)}</Btn>
      {live && <span ref={s.target('active-count')} style={{ ...caps(s.ar), color: C.muted, marginInlineStart: 6 }}>2 {s.tx(L.active)}</span>}
    </div>
  );
  const refresh = live && (
    <Btn tid="refresh" pressed={refreshPressed} style={{ height: 46, padding: '0 24px', color: C.ink, letterSpacing: s.ar ? 0 : '0.1em', background: refreshPressed ? C.tint : 'transparent' }}>
      {s.tx(L.refresh)}
    </Btn>
  );
  return (
    <AdminShell active="orders" title={null} menuOpen={menuOpen}>
      <div style={{ margin: s.phone ? '-20px -16px -40px' : '-36px -40px', height: H, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div
          style={{
            flex: 'none', display: 'flex', flexDirection: s.phone ? 'column' : 'row', alignItems: s.phone ? 'flex-start' : 'center', gap: 14,
            minHeight: s.phone ? 0 : live ? 80 : 69, padding: s.phone ? '16px 24px' : '0 24px', borderBottom: `1px solid ${C.border}`, boxSizing: 'border-box',
          }}
        >
          {tabs}
          {!s.phone && <span style={{ flex: 1 }} />}
          {refresh}
        </div>
        <div style={{ flex: 1, minHeight: 0, display: 'flex' }}>
          {(!s.phone || !phoneDetail) && (
            <div style={{ flex: 6, minWidth: 0, position: 'relative', overflow: 'hidden', padding: s.phone ? '16px 24px' : '16px 24px' }}>{floor}</div>
          )}
          {(!s.phone || phoneDetail) && (
            <aside style={{ flex: 4, minWidth: s.phone ? 0 : 320, position: 'relative', overflow: 'hidden', background: C.surface, borderInlineStart: s.phone ? 'none' : `1px solid ${C.border}` }}>
              {panel}
            </aside>
          )}
        </div>
      </div>
    </AdminShell>
  );
}

/** Centred italic Cormorant message (Arabic: Readex). */
export function Note({ children, style, sub }) {
  const s = useStage();
  return (
    <div style={{ textAlign: 'center', color: C.muted, ...style }}>
      <div style={{ fontFamily: s.ar ? F.ar : F.display, fontStyle: s.ar ? 'normal' : 'italic', fontSize: s.ar ? 15 : 20 }}>{children}</div>
      {sub}
    </div>
  );
}
export function PanelNote({ children, sub }) {
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', padding: 24 }}>
      <Note sub={sub}>{children}</Note>
    </div>
  );
}

export function PlateChip({ plate }) {
  return (
    <span dir="ltr" style={{ display: 'inline-block', background: PLATE, color: '#111', fontFamily: F.ui, fontWeight: 700, fontSize: 11, lineHeight: '17px', padding: '0 5px', borderRadius: 3, whiteSpace: 'nowrap' }}>
      {plate}
    </span>
  );
}

function Num({ children, size = 24, color, weight = 400 }) {
  return <span dir="ltr" style={{ fontFamily: F.display, fontSize: size, fontWeight: weight, lineHeight: 1.1, color, letterSpacing: '-0.01em' }}>{children}</span>;
}
/** Cormorant amount with the rial glyph after it (panel headers). */
function BigMoney({ v, size = 24 }) {
  return (
    <span dir="ltr" style={{ display: 'inline-flex', alignItems: 'baseline', unicodeBidi: 'isolate' }}>
      <Num size={size} weight={300}>{v}</Num>
      <Rial size={size * 0.75} />
    </span>
  );
}
function Money13({ v, color, weight = 700 }) {
  return (
    <span dir="ltr" style={{ fontFamily: F.ui, fontSize: 13, fontWeight: weight, color, whiteSpace: 'nowrap', unicodeBidi: 'isolate' }}>
      {v}<Rial size={11} />
    </span>
  );
}
/** "n word" — kept left-to-right while the word still falls back to English on an Arabic screen. */
export function count(s, n, one, many) {
  const lab = n === 1 ? one : many;
  return <span dir={s.ar && !lab.ar ? 'ltr' : undefined} style={{ unicodeBidi: 'isolate' }}>{n} {s.tx(lab)}</span>;
}
const countLabel = (s, n) => count(s, n, L.order, L.orders);

// ---------------- Live floor ----------------
const STATE = {
  empty: { label: L.stEmpty, bg: C.elevated, border: C.border, ink: C.muted, dot: C.strong, num: C.muted },
  open: { label: L.stOpen, bg: C.tint, border: C.accentBorder, ink: C.accentSoft, dot: C.accent, num: C.accentSoft },
  bill: { label: L.stBill, bg: AMBER.bg, border: AMBER.border, ink: AMBER.ink, dot: AMBER.ink, num: AMBER.ink },
  calling: { label: L.stCalling, bg: CALL.bg, border: CALL.border, ink: CALL.ink, dot: CALL.ink, num: CALL.ink },
};

export function TableCard({ t, selected, focus }) {
  const s = useStage();
  const st = STATE[t.st];
  const sel = selected;
  return (
    <div
      ref={s.target(`table-${t.n}`)}
      style={{
        padding: 16, borderRadius: 4, minHeight: t.st === 'empty' ? 88 : 109, boxSizing: 'border-box',
        background: sel ? C.accent : st.bg, border: `1px solid ${sel ? C.accent : st.border}`,
        boxShadow: focus ? `0 0 0 3px ${C.tint}` : 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <span style={{ flex: 1 }}><Num color={sel ? '#fff' : st.num}>{t.n}</Num></span>
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: sel ? 'rgba(255,255,255,0.7)' : st.dot }} />
      </div>
      <div style={{ ...caps(s.ar), color: sel ? 'rgba(255,255,255,0.8)' : st.ink, marginTop: 8 }}>{s.tx(st.label)}</div>
      {t.st !== 'empty' && (
        <div style={{ ...caps(s.ar), color: sel ? 'rgba(255,255,255,0.8)' : C.muted, marginTop: 4 }}>
          {countLabel(s, t.orders)} · <span dir="ltr">{t.total}</span>
        </div>
      )}
    </div>
  );
}

export const FILTERS = [
  { id: 'all', label: L.fAll },
  { id: 'open', label: L.stOpen },
  { id: 'bill', label: L.stBill },
  { id: 'calling', label: L.stCalling },
  { id: 'empty', label: L.stEmpty },
];

/** Live floor: chips, optional pickup strip, table grid. */
export function LiveFloor({ filter = 'all', tables = FLOOR, selected, strip, chipScroll = 0, focus = [] }) {
  const s = useStage();
  const shown = tables.filter((t) => filter === 'all' || t.st === filter).sort((a, b) => SORT[a.st] - SORT[b.st] || a.n.localeCompare(b.n, 'en', { numeric: true }));
  const dir = s.ar ? 1 : -1;
  return (
    <>
      <div style={{ overflow: 'hidden', marginBottom: 14, marginInline: s.phone ? -24 : 0, paddingInline: s.phone ? 24 : 0 }}>
        <div style={{ display: 'flex', gap: 8, transform: `translateX(${dir * chipScroll}px)` }}>
          {FILTERS.map((f) => (
            <Btn key={f.id} kind="pill" active={f.id === filter} tid={`chip-${f.id}`} style={{ height: 32, padding: '0 12px', flex: 'none' }}>{s.tx(f.label)}</Btn>
          ))}
        </div>
      </div>
      {strip}
      {shown.length ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 12, alignItems: 'start' }}>
          {shown.map((t) => <TableCard key={t.n} t={t} selected={selected === t.n} focus={focus.includes(t.n)} />)}
        </div>
      ) : (
        <Note style={{ marginTop: 36 }}>{s.tx(L.noMatch)}</Note>
      )}
    </>
  );
}

/** Divider "LABEL · n" between two hairlines. */
function Divider({ children }) {
  const s = useStage();
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '4px 0 12px' }}>
      <span style={{ flex: 1, height: 1, background: C.border }} />
      <span style={{ ...caps(s.ar, 10), color: C.muted, whiteSpace: 'nowrap' }}>{children}</span>
      <span style={{ flex: 1, height: 1, background: C.border }} />
    </div>
  );
}

/** Pickup · Curbside · Delivery strip. cards: [{ n, type, plate, car, name, owing, paid, ready }] */
export function PickupStrip({ cards, selected, focus }) {
  const s = useStage();
  return (
    <div ref={s.target('strip')} style={{ marginBottom: 16 }}>
      <Divider>{s.tx(L.collections)} · {cards.length}</Divider>
      <div style={{ display: 'flex', gap: 10, overflow: 'hidden', marginInline: s.phone ? -24 : 0, paddingInline: s.phone ? 24 : 0 }}>
        {cards.map((c) => {
          const sel = selected === c.n;
          const edge = c.ready ? C.success : C.accent;
          return (
            <div
              key={c.n}
              ref={s.target(`pick-${c.n}`)}
              style={{
                flex: 'none', minWidth: 168, padding: '10px 12px', borderRadius: 4, boxSizing: 'border-box',
                background: sel ? C.accent : C.elevated, border: `1px solid ${sel ? C.accent : C.border}`, borderInlineStart: `3px solid ${sel ? C.accent : edge}`,
                color: sel ? '#fff' : C.ink, boxShadow: focus === c.n ? `0 0 0 3px ${C.tint}` : 'none',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                <span style={{ flex: 1 }}><Num size={20} color={sel ? '#fff' : C.ink}>{c.n}</Num></span>
                <span style={{ ...caps(s.ar, 10), color: sel ? 'rgba(255,255,255,0.8)' : C.muted }}>{s.tx(c.type)}</span>
              </div>
              {c.plate && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6, fontSize: 12, color: sel ? 'rgba(255,255,255,0.85)' : C.ink2 }}>
                  <PlateChip plate={c.plate} /> {c.car}
                </div>
              )}
              {c.name && <div style={{ fontSize: 12, marginTop: 4, color: sel ? 'rgba(255,255,255,0.85)' : C.ink2 }}>{c.name}</div>}
              <div ref={s.target(`pick-${c.n}-status`)} style={{ fontSize: 12, marginTop: 6, fontWeight: 500, color: sel ? '#fff' : c.paid ? C.success : C.warning, display: 'inline-block' }}>
                {c.paid ? s.tx(L.paidUp) : <>{s.tx(L.owing)} <span dir="ltr">{c.owing}</span></>} · {s.tx(c.ready ? L.readyNow : L.cooking)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------------- Live bill panel ----------------
function PanelHead({ title, plate, sub, sideLabel, side, back, backTid, sideTid }) {
  const s = useStage();
  return (
    <div style={{ padding: s.phone ? '16px 24px 18px' : '20px 24px 18px', borderBottom: `1px solid ${C.border}`, display: 'flex', alignItems: 'flex-end', gap: 12 }}>
      <div style={{ flex: 1 }}>
        {back && <div ref={s.target(backTid)} style={{ ...caps(s.ar), color: C.muted, marginBottom: 8, display: 'inline-block' }}>{s.tx(back)}</div>}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Num size={32} weight={300}>{title}</Num>
          {plate && <PlateChip plate={plate} />}
        </div>
        {sub && <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 4 }}>{sub}</div>}
      </div>
      <div ref={sideTid ? s.target(sideTid) : undefined} style={{ textAlign: 'end' }}>
        <div style={{ ...caps(s.ar, 10), color: C.muted, marginBottom: 4 }}>{s.tx(sideLabel)}</div>
        <BigMoney v={side} />
      </div>
    </div>
  );
}

const STATUS = {
  preparing: { label: L.preparing, color: C.warning, dot: C.warning },
  ready: { label: L.ready, color: C.success, dot: C.success },
  served: { label: L.served, color: C.ink2, dot: C.ink2 },
};

function Lines({ items, totals, focusItems, focusTotals, tidPrefix }) {
  const s = useStage();
  return (
    <>
      <div ref={s.target(`${tidPrefix}-items`)} style={{ background: focusItems ? C.tint : 'transparent' }}>
        {items.map(([q, name, p], i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '9px 16px', borderTop: `1px solid ${C.border}`, fontSize: 13 }}>
            <b dir="ltr" style={{ fontWeight: 700 }}>{q}</b>
            <span style={{ flex: 1, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</span>
            <b dir="ltr" style={{ fontWeight: 700 }}>{p}</b>
          </div>
        ))}
      </div>
      <div ref={s.target(`${tidPrefix}-totals`)} style={{ padding: '9px 16px 11px', borderTop: `1px solid ${C.border}`, background: focusTotals ? C.tint : 'transparent' }}>
        {totals.map(([lab, v], i) => (
          <div key={i} ref={lab === L.tip ? s.target(`${tidPrefix}-tip`) : undefined} style={{ display: 'flex', ...caps(s.ar, 10), color: C.muted, lineHeight: 1.7 }}>
            <span style={{ flex: 1 }}>{s.tx(lab)}</span>
            <span dir="ltr">{v}</span>
          </div>
        ))}
      </div>
    </>
  );
}

/** Live bill of a table / pickup order. focus: 'head' | 'items' | 'session' */
export function LiveBill({ table, plate, outstanding, order, focus, back, scroll = 0 }) {
  const s = useStage();
  const st = STATUS[order.status];
  const total = order.total;
  return (
    <div style={{ transform: `translateY(${-scroll}px)` }}>
      <PanelHead title={table} plate={plate} sideLabel={L.outstanding} side={outstanding} back={back} backTid="back-floor" sideTid="outstanding" />
      <div style={{ padding: '16px 24px' }}>
        <div style={{ background: C.elevated, border: `1px solid ${C.border}`, borderRadius: 4, overflow: 'hidden' }}>
          <div ref={s.target('order-head')} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '11px 16px', background: focus === 'head' ? C.tint : 'transparent' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: st.dot }} />
            <span dir="ltr" style={{ fontSize: 11, color: C.ink2 }}>{order.ref}</span>
            <span style={{ fontSize: 11, color: st.color, flex: 1 }}>{s.tx(st.label)}</span>
            <Money13 v={total} />
          </div>
          <Lines items={order.items} totals={order.totals} focusItems={focus === 'items'} focusTotals={focus === 'items'} tidPrefix="order" />
        </div>
        <div ref={s.target('session-total')} style={{ marginTop: 16, borderTop: `1px solid ${C.strong}`, padding: '14px 4px', display: 'flex', alignItems: 'center', background: focus === 'session' ? C.tint : 'transparent' }}>
          <span style={{ ...caps(s.ar), flex: 1 }}>{s.tx(L.sessionTotal)}</span>
          <BigMoney v={total} />
        </div>
      </div>
    </div>
  );
}

export function EmptyTable({ n }) {
  const s = useStage();
  return (
    <PanelNote sub={<div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 14 }}>{s.tx(L.back)}</div>}>
      {s.tx(L.tableEmpty).replace('{table}', n)}
    </PanelNote>
  );
}

// ---------------- Day orders ----------------
export function DayCard({ c, selected }) {
  const s = useStage();
  const sel = selected === c.n;
  const ink = sel ? '#fff' : C.ink;
  return (
    <div
      ref={s.target(`day-${c.n}`)}
      style={{ padding: 16, borderRadius: 4, minHeight: 109, boxSizing: 'border-box', background: sel ? C.accent : C.surface, border: `1px solid ${sel ? C.accent : C.border}` }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', minHeight: 26 }}>
        <Num color={ink}>{c.n}</Num>
        {c.plate && <PlateChip plate={c.plate} />}
      </div>
      <div style={{ ...caps(s.ar), color: sel ? 'rgba(255,255,255,0.85)' : C.ink2, marginTop: 10 }}>{countLabel(s, c.orders)}</div>
      <div dir="ltr" style={{ fontFamily: F.ui, fontSize: 11, color: sel ? 'rgba(255,255,255,0.75)' : C.muted, marginTop: 3, textAlign: s.ar ? 'right' : 'left' }}>{c.total}</div>
    </div>
  );
}

/** Calendar popover. month: 'dec' | 'nov'; day: selected day; open: 0→1 */
export function Calendar({ month, day, open }) {
  const s = useStage();
  if (open <= 0) return null;
  const dec = month === 'dec';
  const first = dec ? 1 : 6; // Monday-first offset: 1 Dec 2026 = Tuesday, 1 Nov 2026 = Sunday
  const days = dec ? 31 : 30;
  const cells = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  return (
    <div
      dir="ltr"
      style={{
        // dir="ltr" (calendar grid) would flip insetInlineStart, so anchor to the date field's side explicitly.
        position: 'absolute', zIndex: 20, top: 66, [s.ar ? 'right' : 'left']: 24, width: 300, padding: '14px 16px 16px', background: '#fff', borderRadius: 4,
        boxShadow: '0 16px 36px -14px rgba(10,8,5,.45)', border: `1px solid ${C.border}`, opacity: open, transform: `translateY(${(1 - open) * -6}px)`,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 10 }}>
        <span ref={s.target('cal-prev')} style={{ width: 28, textAlign: 'center', fontSize: 16 }}>←</span>
        <span style={{ flex: 1, textAlign: 'center', fontFamily: F.display, fontSize: 17 }}>{s.tx(dec ? L.december : L.november)}</span>
        <span style={{ width: 28, textAlign: 'center', fontSize: 16 }}>→</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', rowGap: 2 }}>
        {s.tx(L.weekdays).split(' ').map((w, i) => (
          <span key={`w${i}`} style={{ ...caps(false, 10), color: C.muted, textAlign: 'center', padding: '4px 0 6px' }}>{w}</span>
        ))}
        {cells.map((d, i) => (
          <span key={i} ref={d ? s.target(`cal-day-${d}`) : undefined} style={{ display: 'grid', placeItems: 'center', height: 32 }}>
            {d && (
              <span style={{ width: 30, height: 30, display: 'grid', placeItems: 'center', fontFamily: F.display, fontSize: 15, background: d === day ? C.accent : 'transparent', color: d === day ? '#fff' : C.ink, borderRadius: 2 }}>{d}</span>
            )}
          </span>
        ))}
      </div>
      <div ref={s.target('cal-today')} style={{ ...caps(s.ar, 10), color: C.accentSoft, marginTop: 10, display: 'inline-block' }}>{s.tx(L.today)}</div>
    </div>
  );
}

/** Day orders floor: date field + summary line + cards (scrolls). */
export function DayFloor({ date, summary, cards, selected, dateFocus, scroll = 0, focusSummary }) {
  const s = useStage();
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16, position: 'relative', zIndex: 2, background: C.base }}>
        <div
          ref={s.target('day-date')}
          style={{ width: 150, height: 49, display: 'flex', alignItems: 'center', gap: 8, padding: '0 6px', boxSizing: 'border-box', borderBottom: `${dateFocus ? 2 : 1}px solid ${dateFocus ? C.accentSoft : C.strong}`, fontSize: 15 }}
        >
          <span dir="ltr" style={{ flex: 1 }}>{date}</span>
          <Icon name="calendar" size={16} style={{ color: C.muted }} />
        </div>
        <span style={{ flex: 1 }} />
        <span ref={s.target('day-summary')} style={{ ...caps(s.ar, 10), color: C.muted, padding: '2px 4px', background: focusSummary ? C.tint : 'transparent' }}>
          {count(s, summary[0], L.tables, L.tables)} · <span dir="ltr">{summary[1]}</span>
        </span>
      </div>
      {cards.length ? (
        // The cards scroll under the date row (clipped to the area below it).
        <div style={{ position: 'absolute', top: 81, bottom: 0, left: 24, right: 24, overflow: 'hidden' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 12, transform: `translateY(${-scroll}px)` }}>
            {cards.map((c) => <DayCard key={c.n} c={c} selected={selected} />)}
          </div>
        </div>
      ) : (
        <Note style={{ marginTop: 20 }}>{s.tx(L.noOrdersDay)}</Note>
      )}
    </>
  );
}

/** Day panel: every bill of one table for the day. focus: 'head' | 'paid' | 'served' | 'tip' | 'total' */
export function DayBills({ title, plate, bills, total, focus, scroll = 0, back }) {
  const s = useStage();
  const n = bills.length;
  return (
    <div style={{ transform: `translateY(${-scroll}px)` }}>
      <PanelHead
        title={title}
        plate={plate}
        sub={count(s, n, L.orderToday, L.ordersToday)}
        sideLabel={L.dayTotal}
        side={total}
        back={back}
        backTid="back-tables"
        sideTid="day-total"
      />
      <div style={{ padding: '14px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {bills.map((b, i) => {
          const st = STATUS[b.status];
          return (
            <div key={b.ref} style={{ background: C.elevated, border: `1px solid ${C.border}`, borderRadius: 4, overflow: 'hidden', boxShadow: focus === 'total' ? `0 0 0 2px ${C.tint}` : 'none' }}>
              <div ref={i === 0 ? s.target('bill-head') : undefined} style={{ display: 'flex', gap: 8, padding: '10px 16px 8px', background: focus === 'head' && i === 0 ? C.tint : 'transparent' }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: st.dot, marginTop: 4 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div dir="ltr" style={{ fontSize: 11, color: C.ink2, textAlign: s.ar ? 'right' : 'left' }}>
                    {b.ref} <span style={{ color: C.muted, marginInlineStart: 6 }}>{b.kot}</span>
                  </div>
                  <div style={{ fontSize: 11, marginTop: 4, display: 'flex', gap: 8 }}>
                    <span dir="ltr" style={{ color: C.ink2 }}>{b.time}</span>
                    <span style={{ color: st.color }}>{s.tx(st.label)}</span>
                  </div>
                </div>
                <div ref={i === 0 ? s.target('bill-paid') : undefined} style={{ textAlign: 'center', padding: '0 2px', background: focus === 'paid' && i === 0 ? C.successTint : 'transparent' }}>
                  <Money13 v={b.total} color={C.success} />
                  <div style={{ ...caps(s.ar, 10), color: C.success, marginTop: 3 }}>{s.tx(L.paid)}</div>
                </div>
              </div>
              {b.by && (
                <div ref={s.target(`bill-${i}-by`)} style={{ ...caps(s.ar, 10), color: C.muted, padding: '2px 16px 8px', background: focus === 'served' && i === 2 ? C.tint : 'transparent' }}>
                  {s.tx(L.servedBy).replace('{name}', b.by)}
                </div>
              )}
              <Lines items={b.items} totals={b.totals} focusTotals={focus === 'tip' && i === 2} tidPrefix={`bill-${i}`} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
