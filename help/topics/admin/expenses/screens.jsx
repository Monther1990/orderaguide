// Re-created Expenses screen (/expenses) — Saffron Table UAT demo data, range 01/11/2026 → 02/12/2026
// unless a topic switches it. One page, no tabs: dues banner, profit & loss panel, filter bar,
// analytics panel, bills table; drawers for Pay dues, New/Edit expense and Expense categories.
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { Btn, C, F, Field, Label, Money, Select, Tag, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { Icon } from '../../../icons.jsx';
import { L } from './labels.js';

const AMBER = 'rgb(181,112,26)';

/** Guide highlight ring (not part of the app — marks what the sentence talks about). */
export const ring = (on) => (on ? { boxShadow: `inset 0 0 0 2px ${C.accentSoft}`, background: '#f4e9e6' } : null);

// ---------------- data ----------------
export const BILLS = [
  { ref: 'EXP-2026-0017', date: '2 Dec 2026', title: 'Muscat Waterfront rent — August', auto: true, cat: 'catRent', payee: 'Al Mouj Properties', method: 'mBank', status: 'pending', amount: '1200.000' },
  { ref: 'EXP-2026-0013', date: '10 Nov 2026', title: 'Pest control — monthly visit', cat: 'catMaintenance', payee: 'Rentokil Oman', status: 'overdue', amount: '25.000' },
  { ref: 'EXP-2026-0016', date: '7 Nov 2026', title: 'Staff uniforms (6 sets)', cat: 'catOther', payee: 'Al Asala Tailoring', status: 'overdue', amount: '72.000' },
  { ref: 'EXP-2026-0015', date: '7 Nov 2026', title: 'Takeaway boxes & carry bags', cat: 'catOther', payee: 'Gulf Packaging Supplies', method: 'mCard', status: 'paid', vat: '1.643', amount: '34.500' },
  { ref: 'EXP-2026-0014', date: '7 Nov 2026', title: 'Kitchen & floor team wages — week 44', cat: 'catPayroll', payee: 'Payroll (WPS)', method: 'mBank', status: 'paid', amount: '1080.000' },
  { ref: 'EXP-2026-0012', date: '6 Nov 2026', title: 'Kitchen AC servicing', cat: 'catMaintenance', payee: 'Cool Air Services LLC', status: 'overdue', vat: '2.143', amount: '45.000' },
  { ref: 'EXP-2026-0011', date: '5 Nov 2026', title: 'Water — October', cat: 'catWater', payee: 'Nama Water Services', status: 'paid', amount: '38.600' },
  { ref: 'EXP-2026-0010', date: '4 Nov 2026', title: 'Electricity — October', cat: 'catElectricity', payee: 'Muscat Electricity Distribution Co.', status: 'paid', amount: '214.350' },
  { ref: 'EXP-2026-0009', date: '3 Nov 2026', title: 'Gas cylinders refill (4)', cat: 'catOther', payee: 'Oman Gas Company', method: 'mCash', status: 'paid', amount: '27.000' },
  { ref: 'EXP-2026-0008', date: '2 Nov 2026', title: 'Cleaning supplies', cat: 'catOther', payee: 'Lulu Hypermarket', method: 'mCash', status: 'paid', vat: '0.893', amount: '18.750' },
  { ref: 'EXP-2026-0006', date: '2 Nov 2026', title: 'Muscat Waterfront rent', auto: true, cat: 'catRent', payee: 'Al Mouj Properties', method: 'mBank', status: 'paid', amount: '1200.000' },
  { ref: 'EXP-2026-0007', date: '1 Nov 2026', title: 'Instagram & Snapchat ads — November', cat: 'catMarketing', payee: 'Meta Platforms', method: 'mCard', status: 'paid', amount: '60.000' },
];

export const CAT_KEYS = ['catElectricity', 'catInsurance', 'catMaintenance', 'catMarketing', 'catOther', 'catPayroll', 'catRent', 'catWater'];
export const METHOD_KEYS = ['notRecorded', 'mCash', 'mCard', 'mBank', 'mCheque', 'mOnline', 'mOther'];

const PNL = {
  dec: {
    from: '01/12/2026',
    cells: [
      { id: 'revenue', label: (s) => s.tx(L.revenueCell), v: '26.295' },
      { id: 'cogs', label: (s) => `${s.tx(L.cogs)} · 23.3%`, v: '6.120' },
      { id: 'gross', label: (s) => `${s.tx(L.gross)} · 76.7%`, v: '20.175' },
      { id: 'labor', label: (s) => `${s.tx(L.labor)} · 0%`, v: '0.000' },
      { id: 'opex', label: (s) => s.tx(L.opex), v: '0.000' },
    ],
    netPct: '76.7%', net: '20.175', paid: '0.000', dues: '1200.000', duesN: 1, duesOver: 0, once: '-1179.825', payN: 1,
  },
  nov: {
    from: '01/11/2026',
    cells: [
      { id: 'revenue', label: (s) => s.tx(L.revenueCell), v: '6515.845' },
      { id: 'cogs', label: (s) => `${s.tx(L.cogs)} · 29.4%`, v: '1915.036' },
      { id: 'gross', label: (s) => `${s.tx(L.gross)} · 70.6%`, v: '4600.809' },
      { id: 'labor', label: (s) => `${s.tx(L.laborLong)} · 19.7%`, v: '1285.844' },
      { id: 'opex', label: (s) => s.tx(L.opex), v: '1593.200' },
      { id: 'vat', label: (s) => s.tx(L.inputVat), v: '2.536' },
    ],
    netPct: '26.4%', net: '1721.765', paid: '2673.200', dues: '1342.000', duesN: 4, duesOver: 3, once: '379.765', payN: 4,
  },
};

// ---------------- small parts ----------------
export function Pill({ active, children, tid, style, pressed }) {
  const s = useStage();
  return (
    <span
      ref={tid ? s.target(tid) : undefined}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 5, height: 29, padding: '0 13px', borderRadius: 999, whiteSpace: 'nowrap',
        border: `1px solid ${active ? C.accentBorder : C.strong}`, background: active ? C.tint : 'transparent',
        color: active ? C.accentSoft : C.ink2, ...caps(s.ar, 10), transform: pressed ? 'scale(0.96)' : undefined, ...style,
      }}
    >
      {children}
    </span>
  );
}

export function CrimsonCheck({ checked, tid }) {
  const s = useStage();
  return (
    <span ref={tid ? s.target(tid) : undefined} style={{ flex: 'none', width: 16, height: 16, borderRadius: 3, border: `1.5px solid ${checked ? C.accent : C.strong}`, background: checked ? C.accent : C.elevated, display: 'grid', placeItems: 'center' }}>
      {checked && <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M1.5 5.2l2.2 2.2L8.5 2.6" /></svg>}
    </span>
  );
}

const hint = (ar) => ({ ...caps(ar, 10), color: C.muted, lineHeight: 1.55, marginTop: 6 });

/**
 * Right-side drawer as on /expenses and /credit: no Close link, footer pinned. Phone: sheet from below.
 * open = 0→1, scroll = px the body is scrolled.
 */
export function SideDrawer({ open, width = 430, title, sub, footer, children, scroll = 0 }) {
  const s = useStage();
  if (open <= 0) return null;
  const shift = (1 - open) * 100;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 30 }}>
      <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: open * 0.6 }} />
      <div
        style={{
          position: 'absolute', top: s.phone ? 40 : 0, bottom: 0, insetInlineEnd: 0, width: s.phone ? '100%' : width,
          background: C.elevated, display: 'flex', flexDirection: 'column', borderRadius: s.phone ? '14px 14px 0 0' : 0,
          transform: s.phone ? `translateY(${shift}%)` : `translateX(${shift * (s.ar ? -1 : 1)}%)`, boxShadow: '0 0 40px -10px rgba(10,8,5,.35)',
        }}
      >
        {title && (
          <div style={{ padding: '22px 24px 16px', borderBottom: `1px solid ${C.border}` }}>
            <div style={{ ...display(s.ar, 24, 300) }}>{title}</div>
            {sub && <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 5, lineHeight: 1.5 }}>{sub}</div>}
          </div>
        )}
        <div style={{ flex: 1, overflow: 'hidden', padding: '20px 24px 0' }}>
          <div style={{ transform: `translateY(${-scroll}px)` }}>{children}</div>
        </div>
        {footer && <div style={{ padding: '16px 24px 20px', borderTop: `1px solid ${C.border}`, display: 'flex', gap: 8 }}>{footer}</div>}
      </div>
    </div>
  );
}

// ---------------- page ----------------
/**
 * st = { range: 'nov'|'dec', from, fromFocus, hl: {id:true}, dues: 4|1, status, search, searchFocus, catOpen, cat,
 *        recurringOn, analytics (0→1), rows, count, filtered, tableX, newRow, rowHl, pressed: {id:true} }
 */
export function ExpensesPage({ st = {}, scroll = 0 }) {
  const s = useStage();
  const p = PNL[st.range || 'nov'];
  const hl = st.hl || {};
  return (
    <AdminShell active="expenses" scroll={scroll}>
      <Header st={st} p={p} />
      <DuesBanner n={st.dues ?? 4} on={hl.banner} pressed={st.pressed?.banner} />
      <PnlPanel p={p} hl={hl} />
      <FilterBar st={st} />
      {st.analytics > 0 && <AnalyticsPanel open={st.analytics} hl={hl} />}
      <BillsTable rows={st.rows || BILLS} x={st.tableX || 0} hlRow={st.rowHl ?? -1} newRow={st.newRow} paidRefs={st.paidRefs} />
      <div style={{ height: 40 }} />
    </AdminShell>
  );
}

function Header({ st, p }) {
  const s = useStage();
  const dates = (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: s.phone ? 'none' : undefined }}>
      <Field value={st.from ?? p.from} focus={st.fromFocus} icon="calendar" tid="exp-from" dirLtr style={{ width: s.phone ? 150 : 140, marginBottom: 0 }} />
      <span style={{ color: C.muted, fontSize: 12 }}>{s.phone ? '→' : '–'}</span>
      <Field value="02/12/2026" icon="calendar" tid="exp-to" dirLtr style={{ width: s.phone ? 150 : 140, marginBottom: 0 }} />
    </div>
  );
  return (
    <div style={{ display: 'flex', flexDirection: s.phone ? 'column' : 'row', alignItems: s.phone ? 'stretch' : 'flex-start', gap: s.phone ? 12 : 20, marginBottom: 18 }}>
      <div style={{ flex: 1 }}>
        <h1 style={{ margin: 0, ...display(s.ar, s.phone ? 30 : 32) }}>{s.tx(L.title)}</h1>
        <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 6, lineHeight: 1.5 }}>{s.tx(L.sub)}</div>
      </div>
      {dates}
    </div>
  );
}

export function DuesBanner({ n = 4, on, pressed }) {
  const s = useStage();
  return (
    <div
      ref={s.target('dues-banner')}
      style={{
        display: 'flex', flexDirection: s.phone ? 'column' : 'row', alignItems: s.phone ? 'stretch' : 'center', gap: s.phone ? 14 : 16,
        padding: s.phone ? '14px 16px' : '12px 12px 12px 16px', marginBottom: 16, background: 'rgba(230,126,34,0.08)',
        border: '1px solid rgba(230,126,34,0.45)', borderInlineStart: `4px solid ${AMBER}`, borderRadius: 2,
        boxShadow: on ? `0 0 0 2px ${C.accentSoft}` : 'none',
      }}
    >
      <span style={{ flex: 1, fontSize: 13, lineHeight: 1.5 }}>{s.tx(n === 1 ? L.banner1 : L.banner4)}</span>
      <Btn kind="primary" size="lg" tid="banner-pay" pressed={pressed} style={{ padding: '0 20px' }}>{s.tx(L.payDues)} ({n})</Btn>
    </div>
  );
}

function PnlPanel({ p, hl }) {
  const s = useStage();
  const cell = (c, i) => (
    <div key={c.id} ref={s.target(`pnl-${c.id}`)} style={{ background: C.surface, padding: '12px 8px 14px', textAlign: 'center', gridColumn: s.phone && i === p.cells.length - 1 && i % 2 === 0 ? 'span 2' : undefined, ...ring(hl[c.id]) }}>
      <div style={{ ...caps(s.ar, 10), color: C.muted, lineHeight: 1.4 }}>{c.label(s)}</div>
      <div style={{ marginTop: 6 }}><Money v={c.v} size={s.phone ? 18 : 19} /></div>
    </div>
  );
  const strip = [
    { id: 'paid', label: L.billsPaid, v: p.paid, hint: s.tx(L.billsPaidHint) },
    { id: 'dues', label: L.duesToPay, v: p.dues, color: AMBER, hint: `${p.duesN} ${s.tx(L.bills)} · ${p.duesOver} ${s.tx(L.overdueLower)}` },
    { id: 'once', label: L.profitOnce, v: p.once, color: p.once.startsWith('-') ? C.accent : C.success, hint: s.tx(L.profitOnceHint) },
  ];
  return (
    <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, padding: s.phone ? 14 : 10, marginBottom: 20 }}>
      <div style={{ display: 'grid', gridTemplateColumns: s.phone ? '1fr 1fr' : `repeat(${p.cells.length}, 1fr)`, gap: 1, background: C.strong, border: `1px solid ${C.strong}` }}>
        {p.cells.map(cell)}
      </div>
      <div ref={s.target('pnl-net')} style={{ textAlign: 'center', padding: '14px 0 16px', margin: '4px 0', ...ring(hl.net) }}>
        <div style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(L.netProfit)} · {p.netPct} {s.tx(L.ofRevenue)}</div>
        <div style={{ marginTop: 4 }}><Money v={p.net} size={s.phone ? 30 : 32} color={C.success} /></div>
      </div>
      <div style={{ height: 1, background: C.border, margin: '0 0 12px' }} />
      <div style={{ display: 'grid', gridTemplateColumns: s.phone ? '1fr' : '1fr 1fr 1fr', gap: 1, background: C.strong, border: `1px solid ${C.strong}` }}>
        {strip.map((c) => (
          <div key={c.id} ref={s.target(`pnl-${c.id}`)} style={{ background: C.surface, padding: '12px 8px', textAlign: 'center', ...ring(hl[c.id]) }}>
            <div style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(c.label)}</div>
            <div style={{ marginTop: 5 }}><Money v={c.v} size={15} color={c.color} /></div>
            <div style={{ fontFamily: s.ar ? F.ar : F.ui, fontSize: 10, color: C.muted, marginTop: 4 }}>{c.hint}</div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 14 }}>
        <Btn kind="primary" size="lg" tid="pnl-pay" style={{ padding: '0 20px' }}>{s.tx(L.payDues)} ({p.payN})</Btn>
      </div>
    </div>
  );
}

function FilterBar({ st }) {
  const s = useStage();
  const status = st.status || 'all';
  const pills = [['all', L.fAll], ['pending', L.fPending], ['paid', L.fPaid], ['overdue', L.fOverdue]];
  const pr = st.pressed || {};
  const catOptions = [s.tx(L.allCategories), ...CAT_KEYS.map((k) => s.tx(L[k]))];
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 10 }}>
        {pills.map(([id, lab]) => <Pill key={id} active={status === id} tid={`pill-${id}`}>{s.tx(lab)}</Pill>)}
        <Field value={st.search} placeholder={s.tx(L.searchPh)} focus={st.searchFocus} tid="exp-search" style={{ width: s.phone ? '100%' : 210, marginBottom: 0, fontSize: 13 }} />
        <div style={{ display: 'flex', gap: 8, width: s.phone ? '100%' : undefined }}>
          <Select value={st.cat ? s.tx(L[st.cat]) : s.tx(L.allCategories)} tid="exp-cat" open={st.catOpen || 0} options={catOptions} chosen={st.cat ? CAT_KEYS.indexOf(st.cat) + 1 : 0} optionTid="cat-opt" width={s.phone ? undefined : 150} style={{ marginBottom: 0, flex: s.phone ? 1 : undefined }} />
          <Select value={s.tx(L.anyMethod)} tid="exp-method" width={s.phone ? undefined : 140} style={{ marginBottom: 0, flex: s.phone ? 1 : undefined }} />
        </div>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 10 }}>
        <Pill active={st.recurringOn} tid="pill-recurring">↻ {s.tx(L.recurring)}</Pill>
        <span style={{ flex: 1 }} />
        <Btn size="lg" tid="btn-categories" pressed={pr.categories}>{s.tx(L.categories)}</Btn>
        <Btn kind="primary" size="lg" tid="btn-new" pressed={pr.newExp}>{s.tx(L.newExpense)}</Btn>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
        <span ref={s.target('bill-count')} style={{ ...caps(s.ar, 10), color: C.muted }}>
          {st.count ?? 12} {s.tx(L.bills)}{st.filtered ? ` · ${s.tx(L.filtered)}` : ''}
        </span>
        <span style={{ flex: 1 }} />
        <Pill active={st.analytics > 0} tid="pill-analytics">{s.tx(st.analytics > 0 ? L.hideAnalytics : L.analytics)}</Pill>
        <Btn size="lg" tid="btn-csv" pressed={pr.csv}>{s.tx(L.exportCsv)}</Btn>
        <Btn size="lg" tid="btn-pdf" pressed={pr.pdf}>{s.tx(L.exportPdf)}</Btn>
      </div>
    </div>
  );
}

// ---------------- analytics ----------------
const WHERE = [
  ['catRent', '2400.000', 59.8], ['catPayroll', '1080.000', 26.9], ['catElectricity', '214.350', 5.3], ['catOther', '152.250', 3.8],
  ['catMaintenance', '70.000', 1.7], ['catMarketing', '60.000', 1.5], ['catWater', '38.600', 1.0],
];
const DAYS = [['1 Nov', 60], ['2 Nov', 1218.75], ['3 Nov', 27], ['4 Nov', 214.35], ['5 Nov', 38.6], ['6 Nov', 45], ['7 Nov', 1186.5], ['10 Nov', 25], ['2 Dec', 1200]];

function AnalyticsPanel({ open, hl }) {
  const s = useStage();
  const card = { flex: 1, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, padding: '16px 18px' };
  return (
    <div style={{ display: 'flex', flexDirection: s.phone ? 'column' : 'row', gap: 16, marginBottom: 16, opacity: open, transform: `translateY(${(1 - open) * 10}px)` }}>
      <div ref={s.target('an-where')} style={{ ...card, ...ring(hl.where) }}>
        <div style={{ ...caps(s.ar, 10), color: C.ink2, marginBottom: 14 }}>{s.tx(L.whereMoney)}</div>
        {WHERE.map(([k, v, pct], i) => (
          <div key={k} ref={s.target(`an-cat-${i}`)} style={{ marginBottom: 9 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', fontSize: 13 }}>
              <span style={{ flex: 1 }}>{s.tx(L[k])}</span>
              <span dir="ltr" style={{ fontFamily: F.ui, fontSize: 10.5, fontWeight: 600 }}>{v} · {pct.toFixed(1)}%</span>
            </div>
            <div style={{ height: 6, borderRadius: 3, background: 'rgba(10,8,5,0.1)', marginTop: 4, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${pct * open}%`, background: C.accent, borderRadius: 3 }} />
            </div>
          </div>
        ))}
      </div>
      <div ref={s.target('an-spend')} style={{ ...card, ...ring(hl.spend) }}>
        <div style={{ ...caps(s.ar, 10), color: C.ink2, marginBottom: 10 }}>{s.tx(L.spendByDay)}</div>
        <div dir="ltr" style={{ display: 'flex', height: 150, gap: 6 }}>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', fontSize: 9, color: C.muted, textAlign: 'right', width: 26, paddingBottom: 16 }}>
            {[1400, 1050, 700, 350, 0].map((v) => <span key={v}>{v}</span>)}
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 6, borderBottom: `1px solid ${C.strong}`, marginBottom: 16, position: 'relative' }}>
            {DAYS.map(([d, v], i) => (
              <div key={d} ref={s.target(`an-bar-${i}`)} style={{ flex: 1, height: `${(v / 1400) * 100 * open}%`, background: C.accentSoft, opacity: 0.85 }} />
            ))}
          </div>
        </div>
        <div dir="ltr" style={{ display: 'flex', gap: 6, marginInlineStart: 32, marginTop: -14, fontSize: 8.5, color: C.muted }}>
          {DAYS.map(([d]) => <span key={d} style={{ flex: 1, textAlign: 'center', whiteSpace: 'nowrap' }}>{d}</span>)}
        </div>
        <div ref={s.target('an-strip')} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 1, background: C.strong, border: `1px solid ${C.strong}`, marginTop: 14, ...ring(hl.strip) }}>
          {[
            [L.avgPerDay, <Money key="a" v="125.475" size={14} />],
            [L.largestCat, <b key="b" style={{ fontSize: 14 }}>{s.tx(L.catRent)}</b>],
            [L.vatInBills, <Money key="c" v="4.679" size={14} />],
          ].map(([lab, val], i) => (
            <div key={i} style={{ background: hl.strip ? 'transparent' : C.surface, padding: '9px 4px', textAlign: 'center' }}>
              <div style={{ ...caps(s.ar, 9), color: C.muted, marginBottom: 4 }}>{s.tx(lab)}</div>
              {val}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------- bills table ----------------
const statusTag = (s, st) => (
  <Tag tone={st === 'paid' ? 'green' : st === 'overdue' ? 'red' : 'amber'}>{s.tx(st === 'paid' ? L.fPaid : st === 'overdue' ? L.fOverdue : L.fPending)}</Tag>
);

/** x = px the table is scrolled sideways (desktop only). paidRefs = refs shown as paid now. */
export function BillsTable({ rows, x = 0, hlRow = -1, newRow, paidRefs = [] }) {
  const s = useStage();
  const list = rows.map((r) => (paidRefs.includes(r.ref) ? { ...r, status: 'paid' } : r));
  const num = { fontFamily: F.ui, fontWeight: 600 };
  const sum = (f) => list.filter(f).reduce((a, r) => a + Number(r.amount), 0).toFixed(3);
  const foot = { paid: sum((r) => r.status === 'paid'), pending: sum((r) => r.status === 'pending'), overdue: sum((r) => r.status === 'overdue'), total: sum(() => true), vat: list.reduce((a, r) => a + Number(r.vat || 0), 0).toFixed(3) };
  if (s.phone) {
    const cols = [44, 0, 82, 104];
    const cellBase = (i) => ({ flex: cols[i] ? `0 0 ${cols[i]}px` : 1, padding: '8px 4px', textAlign: 'center', minWidth: 0, borderInlineStart: i ? `1px solid ${C.border}` : 'none', alignSelf: 'stretch', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6 });
    return (
      <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, overflow: 'hidden' }}>
        <div style={{ display: 'flex', borderBottom: `1px solid ${C.strong}` }}>
          {[L.colDate, L.colExpense, L.colStatus, L.colAmount].map((h, i) => <div key={i} style={{ ...cellBase(i), ...caps(s.ar, 10), color: C.muted, padding: '11px 2px' }}>{s.tx(h)}</div>)}
        </div>
        {list.map((r, i) => (
          <div key={r.ref} ref={s.target(`bill-${i}`)} style={{ display: 'flex', borderBottom: `1px solid ${C.border}`, background: i === hlRow ? C.tint : 'transparent', opacity: r === newRow ? 1 : 1 }}>
            <div style={{ ...cellBase(0), fontSize: 12, lineHeight: 1.35 }}>{r.date.split(' ').map((w) => <span key={w}>{w}</span>)}</div>
            <div style={{ ...cellBase(1), gap: 2, fontSize: 12.5, lineHeight: 1.35 }}>
              <span>{r.title}{r.auto && <span style={{ ...caps(s.ar, 9), color: C.muted }}> ↻ {s.tx(L.auto)}</span>}</span>
              <span style={{ ...caps(s.ar, 9), color: C.muted }}>{s.tx(L[r.cat])}</span>
            </div>
            <div style={cellBase(2)}>
              {statusTag(s, r.status)}
              {r.status !== 'paid' && (
                <span ref={s.target(`bill-pay-${i}`)} style={{ height: 30, padding: '0 14px', borderRadius: 999, border: `1px solid ${C.success}`, color: C.success, fontSize: 11, display: 'inline-flex', alignItems: 'center' }}>{s.tx(L.payShort)}</span>
              )}
            </div>
            <div style={{ ...cellBase(3) }}><Money v={r.amount} size={12} /></div>
          </div>
        ))}
      </div>
    );
  }
  const cols = [
    [L.colRef, 118], [L.colDate, 96], [L.colExpense, 176], [L.colCategory, 104], [L.colPayee, 170], [L.colMethod, 124],
    [L.colStatus, 92], [L.colVat, 74], [L.colAmount, 108], ['', 112],
  ];
  const W = cols.reduce((a, c) => a + c[1], 0) + 2;
  const cell = (i, extra) => ({ flex: `0 0 ${cols[i][1]}px`, padding: '0 6px', textAlign: 'center', minWidth: 0, alignSelf: 'stretch', display: 'flex', alignItems: 'center', justifyContent: 'center', borderInlineStart: i ? `1px solid ${C.border}` : 'none', ...extra });
  return (
    <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, overflow: 'hidden' }}>
      <div style={{ width: W, transform: `translateX(${s.ar ? x : -x}px)` }}>
        <div style={{ display: 'flex', height: 38, borderBottom: `1px solid ${C.strong}` }}>
          {cols.map((c, i) => <div key={i} style={{ ...cell(i), ...caps(s.ar, 10), color: C.muted }}>{c[0] ? s.tx(c[0]) : ''}</div>)}
        </div>
        {list.map((r, i) => (
          <div key={r.ref} ref={s.target(`bill-${i}`)} style={{ display: 'flex', minHeight: 58, borderBottom: `1px solid ${C.border}`, background: i === hlRow ? C.tint : 'transparent', fontSize: 12.5 }}>
            <div style={{ ...cell(0), ...caps(s.ar, 10.5), color: C.muted }}>{r.ref}</div>
            <div style={cell(1)}>{r.date}</div>
            <div style={{ ...cell(2), lineHeight: 1.35, padding: '6px 8px' }}>
              <span>{r.title}{r.auto && <span style={{ ...caps(s.ar, 9), color: C.muted }}> ↻ {s.tx(L.auto)}</span>}</span>
            </div>
            <div style={cell(3)}>{s.tx(L[r.cat])}</div>
            <div style={{ ...cell(4), lineHeight: 1.35 }}>{r.payee || '—'}</div>
            <div style={{ ...cell(5), ...caps(s.ar, 10.5), color: C.ink2 }}>{r.method ? s.tx(L[r.method]) : '—'}</div>
            <div style={cell(6)}>{statusTag(s, r.status)}</div>
            <div style={cell(7)}>{r.vat ? <Money v={r.vat} size={11.5} /> : '—'}</div>
            <div style={cell(8)}><Money v={r.amount} size={12} /></div>
            <div style={{ ...cell(9), flexDirection: 'column', gap: 4, padding: '6px' }}>
              {r.status !== 'paid' && <Btn size="sm" tid={`bill-mark-${i}`} style={{ borderColor: C.success, color: C.success, ...caps(s.ar, 9.5) }}>{s.tx(L.markPaid)}</Btn>}
              <span style={{ display: 'inline-flex', gap: 10, alignItems: 'center' }}>
                <Btn kind="ghost" size="sm" tid={`bill-edit-${i}`} style={{ color: C.ink2, padding: '0 4px', height: 22 }}>{s.tx(L.edit)}</Btn>
                <span style={{ color: C.muted, fontSize: 12 }}>✕</span>
              </span>
            </div>
          </div>
        ))}
        <div style={{ display: 'flex', minHeight: 44, ...num, fontSize: 12 }}>
          <div style={{ flex: `0 0 ${cols.slice(0, 7).reduce((a, c) => a + c[1], 0)}px`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...caps(s.ar, 10), color: C.ink2 }}>
            {s.tx(L.fPaid)} {foot.paid} · {s.tx(L.fPending)} {foot.pending} · {s.tx(L.fOverdue)} {foot.overdue}
          </div>
          <div style={cell(7)}><Money v={foot.vat} size={11.5} /></div>
          <div style={cell(8)}><Money v={foot.total} size={12.5} /></div>
        </div>
      </div>
    </div>
  );
}

// ---------------- drawers ----------------
const DUES = [
  { ref: 'EXP-2026-0012', title: 'Kitchen AC servicing', cat: 'catMaintenance', forD: '6 Nov 2026', due: '6 Nov 2026', over: true, amount: '45.000' },
  { ref: 'EXP-2026-0016', title: 'Staff uniforms (6 sets)', cat: 'catOther', forD: '7 Nov 2026', due: '7 Nov 2026', over: true, amount: '72.000' },
  { ref: 'EXP-2026-0013', title: 'Pest control — monthly visit', cat: 'catMaintenance', forD: '10 Nov 2026', due: '10 Nov 2026', over: true, amount: '25.000' },
  { ref: 'EXP-2026-0017', title: 'Muscat Waterfront rent — August', cat: 'catRent', forD: '2 Dec 2026', due: '2 Dec 2026', amount: '1200.000' },
];

/** st = { open, unticked: [index], paidByOpen, paidBy (method key), pressed } */
export function PayDuesDrawer({ st }) {
  const s = useStage();
  const un = st.unticked || [];
  const picked = DUES.filter((_, i) => !un.includes(i));
  const total = picked.reduce((a, d) => a + Number(d.amount), 0).toFixed(3);
  return (
    <SideDrawer
      open={st.open}
      title={s.tx(L.payTitle)}
      sub={s.tx(L.paySub)}
      footer={
        <Btn kind="primary" size="lg" full tid="pay-go" pressed={st.pressed}>
          {s.tx(L.pay)} {picked.length} · <Money v={total} size={12} weight={600} />
        </Btn>
      }
    >
      {DUES.map((d, i) => {
        const on = !un.includes(i);
        return (
          <div key={d.ref} ref={s.target(`due-${i}`)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 12px', marginBottom: 8, borderRadius: 2, background: on ? C.tint : C.surface, border: `1px solid ${on ? C.accentBorder : C.border}` }}>
            <CrimsonCheck checked={on} tid={`due-check-${i}`} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13 }}>{d.title}</div>
              <div style={{ fontFamily: s.ar ? F.ar : F.ui, fontSize: 10, color: C.muted, marginTop: 3 }}>
                <bdi>{s.tx(L[d.cat])}</bdi> · {s.tx(L.forDate)} <bdi dir="ltr">{d.forD}</bdi> · {s.tx(L.dueDate)} <bdi dir="ltr">{d.due}</bdi>
              </div>
            </div>
            {d.over && <Tag tone="red">{s.tx(L.fOverdue)}</Tag>}
            <Money v={d.amount} size={14} />
          </div>
        );
      })}
      <div style={{ display: 'flex', gap: 16, marginTop: 14 }}>
        <Field label={s.tx(L.paidOn)} value="02/12/2026" icon="calendar" dirLtr style={{ flex: 1 }} tid="pay-date" />
        <Select
          label={s.tx(L.paidBy)} value={s.tx(L[st.paidBy || 'notRecorded'])} tid="pay-by" open={st.paidByOpen || 0}
          options={METHOD_KEYS.map((k) => s.tx(L[k]))} chosen={METHOD_KEYS.indexOf(st.paidBy || 'notRecorded')} optionTid="paidby-opt" style={{ flex: 1, marginTop: 0 }}
        />
      </div>
      <div style={{ ...hint(s.ar), marginTop: 0 }}>{s.tx(L.payNote)}</div>
    </SideDrawer>
  );
}

function Two({ children }) {
  return <div style={{ display: 'flex', gap: 14 }}>{children}</div>;
}

/**
 * New / Edit expense drawer.
 * st = { open, mode: 'new'|'edit', scroll, catOpen, cat, title, titleFocus, amount, amountFocus, due, dueFocus, vat, vatFocus,
 *        aboveOpen, status, recurring, repOpen, day, dayFocus, eachOpen, ready, pressed }
 */
export function ExpenseDrawer({ st }) {
  const s = useStage();
  const edit = st.mode === 'edit';
  const v = edit
    ? { cat: 'catOther', title: 'Takeaway boxes & carry bags', amount: '34.5', due: '07/11/2026', vat: '5', paidBy: 'mCard', status: 'paid', ...st }
    : { cat: 'catElectricity', due: '02/12/2026', paidBy: 'notRecorded', status: 'pending', ...st };
  const statusOpts = [L.fPending, L.fPaid, L.fOverdue];
  return (
    <SideDrawer
      open={st.open}
      scroll={st.scroll || 0}
      title={s.tx(edit ? L.editTitle : L.newTitle)}
      sub={edit ? `EXP-2026-0015 · ${s.tx(L.editSub)}` : s.tx(L.newSub)}
      footer={
        edit ? (
          <>
            <Btn kind="danger" size="lg" style={{ flex: 1 }} tid="exp-delete">{s.tx(L.deleteExpense)}</Btn>
            <Btn kind="primary" size="lg" style={{ flex: 1 }} tid="exp-save" pressed={st.pressed}>{s.tx(L.saveExpense)}</Btn>
          </>
        ) : (
          <Btn kind={st.ready ? 'primary' : 'disabled'} size="lg" full tid="exp-save" pressed={st.pressed}>{s.tx(L.saveExpense)}</Btn>
        )
      }
    >
      <Select label={s.tx(L.fCategory)} value={s.tx(L[v.cat])} tid="f-cat" open={st.catOpen || 0} options={CAT_KEYS.map((k) => s.tx(L[k]))} chosen={CAT_KEYS.indexOf(v.cat)} optionTid="fcat-opt" />
      <Field label={s.tx(L.fTitle)} value={v.title} placeholder={s.tx(L.fTitlePh)} focus={st.titleFocus} tid="f-title" />
      <Two>
        <Field label={s.tx(L.fAmount)} value={v.amount} placeholder="0.000" focus={st.amountFocus} tid="f-amount" dirLtr style={{ flex: 1 }} />
        <Field label={s.tx(L.fDueDate)} value={v.due} focus={st.dueFocus} icon="calendar" tid="f-due" dirLtr style={{ flex: 1 }} />
      </Two>
      <Field label={s.tx(L.fBelongs)} placeholder="DD/MM/YYYY" icon="calendar" dirLtr style={{ marginBottom: 6 }} />
      <div style={{ ...hint(s.ar), marginTop: 0, marginBottom: 14 }}>{s.tx(L.fBelongsHint)}</div>
      <Two>
        <Field label={s.tx(L.fVat)} value={v.vat} placeholder={s.tx(L.fVatPh)} focus={st.vatFocus} tid="f-vat" dirLtr style={{ flex: 1 }} />
        <Select label={s.tx(L.fAmountAbove)} value={s.tx(L.inclVat)} tid="f-above" open={st.aboveOpen || 0} options={[s.tx(L.inclVat), s.tx(L.exclVat)]} chosen={0} optionTid="above-opt" style={{ flex: 1 }} />
      </Two>
      {edit && (
        <div style={{ ...caps(s.ar, 10), color: C.ink2, margin: '-6px 0 14px' }}>
          {s.tx(L.net)} 32.857 + {s.tx(L.vat)} 1.643 = <Money v="34.500" size={11} /> {s.tx(L.recorded)}
        </div>
      )}
      <Two>
        <Select label={s.tx(L.fPaidBy)} value={s.tx(L[v.paidBy])} tid="f-paidby" style={{ flex: 1 }} />
        <Select label={s.tx(L.fStatus)} value={s.tx(statusOpts[['pending', 'paid', 'overdue'].indexOf(v.status)])} tid="f-status" style={{ flex: 1 }} />
      </Two>
      <Select label={s.tx(L.fSupplier)} value={s.tx(L.noSupplier)} style={{ marginBottom: 6 }} />
      <div style={{ ...hint(s.ar), marginTop: 0, marginBottom: 14 }}>{s.tx(L.supplierHint)}</div>
      <Field label={s.tx(L.fPayee)} placeholder={s.tx(L.fPayeePh)} />
      <Label>{s.tx(L.fReceipt)}</Label>
      <div ref={s.target('f-attach')} style={{ height: 46, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, border: `1px solid ${C.strong}`, borderRadius: 2, fontSize: 13, color: C.ink2 }}>
        <Icon name="report" size={15} /> {s.tx(L.attach)}
      </div>
      <div style={{ ...hint(s.ar), marginBottom: 14 }}>{s.tx(L.receiptHint)}</div>
      <div ref={s.target('f-recurring')} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 14 }}>
        <span style={{ marginTop: 2 }}><CrimsonCheck checked={st.recurring} /></span>
        <div>
          <div style={{ fontSize: 13 }}>{s.tx(L.recurringBill)}</div>
          <div style={{ ...hint(s.ar), marginTop: 2 }}>{s.tx(L.recurringHint)}</div>
        </div>
      </div>
      {st.recurring && (
        <>
          <Two>
            <Select label={s.tx(L.repeats)} value={s.tx(L.monthly)} tid="f-repeats" open={st.repOpen || 0} options={[L.monthly, L.weekly, L.quarterly, L.yearly].map((o) => s.tx(o))} chosen={0} optionTid="rep-opt" style={{ flex: 1 }} />
            <Field label={s.tx(L.dayOfMonth)} value={st.day} placeholder="1" focus={st.dayFocus} tid="f-day" dirLtr style={{ flex: 1 }} />
          </Two>
          <Select label={s.tx(L.eachBill)} value={s.tx(L.samePeriod)} tid="f-each" open={st.eachOpen || 0} options={[s.tx(L.samePeriod), s.tx(L.periodBefore)]} chosen={0} optionTid="each-opt" style={{ marginBottom: 6 }} />
          <div style={{ ...hint(s.ar), marginTop: 0, marginBottom: 14 }}>{s.tx(L.samePeriodHint)}</div>
        </>
      )}
      <Field label={s.tx(L.notesOpt)} />
    </SideDrawer>
  );
}

const CATS = [
  ['catElectricity', 2], ['catInsurance', 0], ['catMaintenance', 2], ['catMarketing', 1], ['catOther', 5], ['catPayroll', 1, true], ['catRent', 5], ['catWater', 1],
];

/** st = { open, name, nameFocus, added (0→1), pressed } */
export function CategoriesDrawer({ st }) {
  const s = useStage();
  const row = (name, meta, labour, i) => (
    <div key={i} ref={s.target(`catrow-${i}`)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 0', borderBottom: `1px solid ${C.border}`, opacity: i === 8 ? st.added : 1 }}>
      <span style={{ fontSize: 13 }}>{name}</span>
      <span style={{ ...caps(s.ar, 9.5), color: C.muted, flex: 1 }}>{meta}</span>
      <span ref={s.target(`catlab-${i}`)} style={{ height: 26, padding: '0 11px', borderRadius: 999, display: 'inline-flex', alignItems: 'center', fontSize: 11, border: `1px solid ${labour ? C.accentBorder : C.strong}`, background: labour ? C.tint : 'transparent', color: labour ? C.accentSoft : C.ink2 }}>
        {labour ? '✓ ' : ''}{s.tx(L.labour)}
      </span>
      <span ref={s.target(`catret-${i}`)} style={{ ...caps(s.ar, 10), color: C.ink2, paddingInlineStart: 4 }}>{s.tx(L.retire)}</span>
    </div>
  );
  return (
    <SideDrawer open={st.open} title={s.tx(L.catTitle)} sub={s.tx(L.catSub)}>
      <div style={{ fontSize: 11, color: C.ink2, lineHeight: 1.5, marginBottom: 6 }}>{s.tx(L.catHint)}</div>
      <div ref={s.target('cat-list')}>
        {CATS.map(([k, n, lab], i) => row(s.tx(L[k]), `${n ? `${n} ${s.tx(L.entries)} ` : ' '}· ${s.tx(L.default)}`, lab, i))}
      </div>
      {st.added > 0 && row('Delivery fees', '', false, 8)}
      <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end', marginTop: 14 }}>
        <Field value={st.added > 0 ? '' : st.name} placeholder={s.tx(L.newCatPh)} focus={st.nameFocus} tid="cat-name" style={{ flex: 1, marginBottom: 0 }} />
        <Btn kind={st.name && !st.added ? 'primary' : 'disabled'} size="lg" tid="cat-add" pressed={st.pressed} style={{ width: 77 }}>{s.tx(L.add)}</Btn>
      </div>
    </SideDrawer>
  );
}

// ---------------- scrolling ----------------
// Page scroll positions (px) per layout, measured on the re-created page.
export const SCROLL = {
  desktop: { bar: 556, table: 610, analytics: 556, where: 556, spend: 556, strip: 556, cells: 0, net: 0, strip3: 0, banner: 0 },
  phone: { bar: 990, table: 1340, analytics: 990, where: 1380, spend: 1650, strip: 1800, cells: 300, net: 470, strip3: 640, banner: 0 },
};
export const sc = (s, key) => SCROLL[s.phone ? 'phone' : 'desktop'][key];

/** Pure scroll tween: keys = [[step, frame, to], …]; each glides from the previous value over `dur` frames. */
export function scrollPath(s, keys, dur = 16) {
  let v = 0;
  for (const [st, f, to] of keys) v += (to - v) * s.prog(st, f, dur);
  return v;
}

// Drawer body scroll positions (px) per layout.
export const DSCROLL = {
  desktop: { attach: 330, recurring: 360, each: 470 },
  phone: { attach: 420, recurring: 470, each: 600 },
};
export const dsc = (s, key) => DSCROLL[s.phone ? 'phone' : 'desktop'][key];
