// Re-created Reporting System screens (/reports, /reports/<slug>, /reports/custom) — Saffron Table UAT demo data.
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { Btn, C, F, Field, Label, Money, Select, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { L } from './labels.js';

/** Guide highlight ring (not part of the app — marks what the sentence talks about). */
export const ring = (on) => (on ? { boxShadow: `inset 0 0 0 2px ${C.accentSoft}`, background: C.tint } : null);

/** Pure scroll tween: keys = [[step, frame, to], …]. */
export function scrollPath(s, keys, dur = 16) {
  let v = 0;
  for (const [st, f, to] of keys) v += (to - v) * s.prog(st, f, dur);
  return v;
}

export const SECTIONS = [
  ['secSales', ['Daily Sales Report', 'Monthly Sales Report', 'Sales Summary', 'Item-wise Sales Report', 'Category-wise Sales Report', 'Serving Period Summary', 'Hourly Sales Report', 'Timewise Sales Report', 'Payment Method Report', 'Discount Report', 'Tips Report', 'Profit Margin Report', 'Cost Report', 'Order Tracking Report', 'Recipe Profit Report', 'Other-System Orders', 'Staff Discounts']],
  ['secTax', ['Sales-wise Tax Report', 'Tax Collection Report', 'Tax Analysis Report', 'VAT Report', 'Ticket-wise VAT Report', 'Datewise VAT Report', 'Credit Notes (Refunds)']],
  ['secInventory', ['Current Stock Report', 'Stock Ledger Report', 'Closing Stock Report', 'Low Stock Alert Report', 'Item Consumption Report', 'Stock Adjustment Report', 'Physical Stock Variance Report', 'Stock Transfer Report', 'Item Over Stock Report', 'Ingredient Stock Report', 'Packaging Usage Report']],
  ['secPurchase', ['Purchase Order Report', 'GRN Report', 'Goods Return Report', 'Vendor Purchase Summary', 'Market List Report']],
  ['secStaff', ['Kitchen Performance Report', 'Server Performance Report', 'Waiter Sales Report', 'Waiter Commission Report']],
  ['secShift', ['Shift Summary Report', 'Cashier Summary Report', 'Day Close Report', 'Void Report']],
  ['secCustomer', ['Delivery Report', 'Credit Account Report', 'Customer Visit Report', 'Guests & Covers Report', 'Guest Special Requests', 'Complimentary & Giveaways']],
  ['secChain', ['Consolidated Sales Report', 'Outlet Comparison Report', 'Inter-outlet Stock Transfer Report']],
  ['secFinance', ['P&L Statement (Profit & Loss)', 'Expense Report', 'Labor Cost Report', 'Expense by Category Report', 'Recurring Bills Report', 'Net Margin Report', 'Invoice Integrity Check']],
  ['secCustom', ['Custom Report Builder']],
];

export function ReportsPage({ scroll = 0, children }) {
  return <AdminShell active="reports" scroll={scroll}>{children}</AdminShell>;
}

function matchLine(s, n) {
  if (n === 1) return s.tx(L.match1);
  const form = !s.ar ? L.matchOther : n === 2 ? L.match2 : n <= 10 ? L.matchFew : n <= 99 ? L.matchMany : L.matchOther;
  return s.ar && n === 2 ? s.tx(form) : `${n} ${s.tx(form)}`;
}

/** Report library. q = typed search, qFocus, sugHl = suggestion row to tint, hlCard = card title to ring. */
export function Catalogue({ q = '', qFocus, hlCard }) {
  const s = useStage();
  const ql = q.trim().toLowerCase();
  const secs = SECTIONS.map(([k, list]) => [k, list.map((t, i) => [t, i]).filter(([t]) => !ql || t.toLowerCase().includes(ql))]).filter(([, l]) => l.length);
  const hits = ql ? secs.flatMap(([k, l]) => l.map(([t]) => [t, k])) : [];
  const shown = ql ? secs : secs.slice(0, 2);
  return (
    <>
      <h1 style={{ margin: 0, ...display(s.ar, s.phone ? 30 : 32) }}>{s.tx(L.title)}</h1>
      <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 6 }}>{s.tx(L.sub)}</div>
      <div style={{ position: 'relative', width: s.phone ? '100%' : 420, marginTop: 22, zIndex: 5 }}>
        <Field value={q} placeholder={s.tx(L.search)} focus={qFocus} tid="rep-search" style={{ marginBottom: 0 }} />
        {ql && <span style={{ position: 'absolute', insetInlineEnd: 6, top: 10, color: C.accent, fontSize: 14 }}>×</span>}
        {ql && <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 6 }}>{matchLine(s, hits.length)}</div>}
        {ql && hits.length > 0 && (
          <div style={{ position: 'absolute', top: '100%', insetInline: 0, marginTop: 6, background: C.elevated, border: `1px solid ${C.border}`, borderRadius: 4, boxShadow: '0 12px 28px -14px rgba(10,8,5,.35)', padding: 3 }}>
            {hits.slice(0, 6).map(([t, k], i) => (
              <div key={t} ref={s.target(`sug-${i}`)} style={{ padding: '9px 10px', borderRadius: 2, background: i === 0 ? C.tint : 'transparent' }}>
                <div style={{ fontSize: 13 }}>{t}</div>
                <div style={{ ...caps(s.ar, 9.5), color: C.muted, marginTop: 3 }}>{s.tx(L[k])}</div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div style={{ marginTop: ql ? 30 : 26 }}>
        {shown.map(([k, list]) => (
          <div key={k} style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', paddingBottom: 8, borderBottom: `1px solid ${C.border}`, marginBottom: 14 }}>
              <span style={{ ...caps(s.ar, 10.5), color: C.ink2, letterSpacing: s.ar ? 0 : '0.12em', flex: 1 }}>{s.tx(L[k])}</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: C.muted }}>{list.length}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: s.phone ? '1fr' : 'repeat(4, 1fr)', gap: 14 }}>
              {list.map(([t, i]) => <ReportCard key={t} n={i + 1} title={t} hl={hlCard === t} />)}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function ReportCard({ n, title, hl }) {
  const s = useStage();
  return (
    <div
      ref={s.target(`card-${title}`)}
      style={{
        minHeight: s.phone ? 112 : 124, padding: s.phone ? '18px 22px' : '16px 18px', boxSizing: 'border-box', borderRadius: 4,
        background: hl ? C.elevated : C.surface, border: `1px solid ${hl ? C.strong : C.border}`, borderInlineStart: hl ? `2px solid ${C.accent}` : `1px solid ${C.border}`,
      }}
    >
      <div style={{ fontFamily: F.display, fontSize: 19, color: C.muted, fontVariantNumeric: 'oldstyle-nums' }}>{String(n).padStart(2, '0')}</div>
      <div style={{ fontFamily: F.display, fontSize: 19, lineHeight: 1.2, marginTop: 2 }}>{title}</div>
      <div style={{ ...caps(s.ar, 10), color: hl ? C.accentSoft : C.muted, marginTop: 10 }}>{s.tx(L.view)}</div>
    </div>
  );
}

// ---------------- report page ----------------
/** Frame shared by every report: back link, title, range, exports, date filters + row search. */
export function ReportFrame({ title, from = '02/11/2026', fromFocus, range = '2026-11-02 → 2026-12-02', pressed = {}, search, children }) {
  const s = useStage();
  const exports = (
    <div style={{ display: 'flex', gap: 8 }}>
      <Btn size="lg" tid="rep-pdf" pressed={pressed.pdf} style={{ padding: '0 18px' }}>{s.tx(L.exportPdf)}</Btn>
      <Btn kind="primary" size="lg" tid="rep-csv" pressed={pressed.csv} style={{ padding: '0 18px' }}>{s.tx(L.exportCsv)}</Btn>
    </div>
  );
  return (
    <>
      <div ref={s.target('rep-back')} style={{ ...caps(s.ar, 10), color: C.ink2, display: 'inline-block', marginBottom: 14 }}>{s.tx(L.allReports)}</div>
      <div style={{ display: 'flex', flexDirection: s.phone ? 'column' : 'row', alignItems: s.phone ? 'stretch' : 'flex-start', gap: 14, marginBottom: 18 }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: 0, ...display(s.ar, s.phone ? 28 : 32) }}>{title}</h1>
          <div dir="ltr" style={{ ...caps(false, 10), color: C.muted, marginTop: 6, textAlign: s.ar ? 'right' : 'left' }}>{range}</div>
        </div>
        {exports}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <Field value={from} focus={fromFocus} icon="calendar" tid="rep-from" dirLtr style={{ width: s.phone ? 140 : 150, marginBottom: 0 }} />
        <span style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(L.to)}</span>
        <Field value="02/12/2026" icon="calendar" tid="rep-to" dirLtr style={{ width: s.phone ? 140 : 150, marginBottom: 0 }} />
        <span style={{ flex: 1 }} />
        <Field value={search} placeholder={s.tx(L.searchRows)} tid="rep-rowsearch" style={{ width: s.phone ? '100%' : 220, marginBottom: 0, fontSize: 13 }} />
      </div>
      {children}
    </>
  );
}

/** Centred-cell report table. cols = [[label, width]], rows = [[cells…]], total = [cells…]. x = sideways scroll. */
export function ReportTable({ cols, rows, total, x = 0, hlRows = [], rowTid = 'rr', minW }) {
  const s = useStage();
  const W = minW || cols.reduce((a, c) => a + c[1], 0);
  const cell = (i, extra) => ({ flex: `1 0 ${cols[i][1]}px`, textAlign: 'center', padding: '0 6px', minWidth: 0, borderInlineStart: i ? `1px solid ${C.border}` : 'none', alignSelf: 'stretch', display: 'flex', alignItems: 'center', justifyContent: 'center', ...extra });
  return (
    <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, overflow: 'hidden' }}>
      <div style={{ minWidth: W, transform: `translateX(${s.ar ? x : -x}px)` }}>
        <div style={{ display: 'flex', height: 36, borderBottom: `1px solid ${C.border}` }}>
          {cols.map((c, i) => <div key={i} style={{ ...cell(i), ...caps(s.ar, 9.5), color: C.muted }}>{c[0] ? s.tx(c[0]) : ''}</div>)}
        </div>
        {rows.map((r, ri) => (
          <div key={ri} ref={s.target(`${rowTid}-${ri}`)} style={{ display: 'flex', minHeight: 38, borderBottom: `1px solid ${C.border}`, fontSize: 12.5, ...ring(hlRows.includes(ri)) }}>
            {r.map((v, i) => <div key={i} style={cell(i, typeof v === 'string' && /^[\d,.%-]+$/.test(v) ? { fontWeight: 600 } : null)}>{v}</div>)}
          </div>
        ))}
        {total && (
          <div style={{ display: 'flex', minHeight: 42, borderTop: `1.5px solid ${C.strong}`, fontSize: 12.5, fontWeight: 600 }}>
            {total.map((v, i) => <div key={i} style={cell(i)}>{v}</div>)}
          </div>
        )}
      </div>
    </div>
  );
}

/** Footer: row count + page-size select (+ pager on long reports). */
export function TableFooter({ count, size = 50, open = 0, chosen, pager }) {
  const s = useStage();
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 12 }}>
      <span style={{ ...caps(s.ar, 10), color: C.muted }}>{count}</span>
      <Select value={`${size} ${s.tx(L.perPage)}`} width={110} tid="rep-size" open={open} options={[25, 50, 100, 250].map((n) => `${n} ${s.tx(L.perPage)}`)} chosen={chosen ?? [25, 50, 100, 250].indexOf(size)} optionTid="size-opt" style={{ marginBottom: 0 }} />
      {pager && (
        <>
          <span style={{ flex: 1 }} />
          <Btn size="sm">{s.tx(L.previous)}</Btn>
          <span style={{ fontSize: 12 }}>1 / 8</span>
          <Btn size="sm">{s.tx(L.next)}</Btn>
        </>
      )}
    </div>
  );
}

export function VatReport({ from, fromFocus, range, hl }) {
  const s = useStage();
  const cols = [[L.cVatRate, 120], [L.cTickets, 100], [L.cTaxable, 170], [L.cVatCollected, 150], [L.cGross, 170]];
  return (
    <ReportFrame title="VAT Report" from={from} fromFocus={fromFocus} range={range}>
      <div ref={s.target('rep-table')} style={{ ...(hl ? { outline: `2px solid ${C.accentSoft}`, outlineOffset: 3, borderRadius: 4 } : null) }}>
        <ReportTable cols={cols} rows={[['5.00%', '365', '5,819.950', '290.999', '6,132.949']]} total={[s.tx(L.total), '365', '5,819.950', '290.999', '6,132.949']} />
      </div>
      <TableFooter count={s.tx(L.row1)} />
    </ReportFrame>
  );
}

const DAILY = [
  ['2026-11-02', '39', '49', '681.100', '2.060', '0.000', '0.000', '33.952', '1.500', '714.492', '8.026'],
  ['2026-11-03', '52', '45', '798.400', '2.150', '0.000', '0.000', '39.813', '1.000', '837.063', '7.495'],
  ['2026-11-04', '56', '58', '924.000', '6.370', '0.000', '0.000', '45.882', '6.500', '970.012', '7.561'],
  ['2026-11-05', '76', '85', '1,246.700', '3.300', '0.000', '0.000', '62.170', '5.000', '1,310.570', '8.125'],
  ['2026-11-06', '74', '60', '1,107.500', '8.670', '0.000', '0.000', '54.942', '2.000', '1,155.772', '7.868'],
  ['2026-11-07', '66', '73', '1,061.600', '5.000', '0.000', '0.000', '52.830', '6.000', '1,115.430', '8.054'],
  ['2026-12-02', '2', '0', '28.200', '0.000', '0.000', '0.000', '1.410', '0.000', '29.610', '0.000'],
];

export function DailySalesReport({ pressed, sizeOpen, size, search }) {
  const s = useStage();
  const cols = [[L.cDate, 96], [L.cOrders, 62], [L.cCovers, 62], [L.cSubtotal, 86], [L.cDiscount, 72], [L.cService, 64], [L.cOther, 92], [L.cTax, 70], [L.cTips, 56], [L.cTotal, 86], [L.cPerHead, 70]];
  return (
    <ReportFrame title="Daily Sales Report" pressed={pressed} search={search}>
      <ReportTable cols={cols} rows={DAILY.map((r) => [r[0], ...r.slice(1)])} total={[s.tx(L.total), '365', '370', '5,847.500', '27.550', '0.000', '0.000', '290.999', '22.000', '6,132.949', '7.891']} />
      <TableFooter count={s.tx(L.rows7)} size={size} open={sizeOpen} />
    </ReportFrame>
  );
}

// ---------------- Invoice Integrity Check ----------------
export const INTEGRITY = [
  ...[413, 414, 415, 416, 417, 418, 419].map((n) => ({ inv: `INV-MW-000${n}`, st: 'skip' })),
  { inv: 'INV-NA-000012', ord: '#261202-995B67', at: '2026-12-02 08:38:52', total: '19.530', st: 'intact', code: '7CD2-476A' },
  { inv: 'INV-NA-000013', ord: '#261202-DE5261', at: '2026-12-02 08:38:54', total: '1.890', st: 'intact', code: '6FC0-335F' },
  { inv: 'INV-NA-000014', ord: '#261202-52AB31', at: '2026-12-02 08:38:56', total: '10.080', st: 'intact', code: 'C10F-BEA5' },
  { inv: 'INV-MW-000050', ord: '#261102-E2BA05', at: '2026-11-02 12:48:23', total: '6.720', st: 'before' },
  { inv: 'INV-MW-000051', ord: '#261102-53F320', at: '2026-11-02 13:21:08', total: '11.445', st: 'before' },
  { inv: 'INV-MW-000052', ord: '#261102-817FE1', at: '2026-11-02 14:18:40', total: '19.530', st: 'before' },
];

export function IntegrityReport({ hlRows = [], x = 0, scroll }) {
  const s = useStage();
  const cols = [[L.cInvoice, 118], [L.cOrder, 124], [L.cIssued, 148], [L.total, 66], [L.cStatus, 116], [L.cCode, 122], [L.cChanged, 100], ['', 66]];
  const stLabel = { skip: L.stSkipped, intact: L.stIntact, before: L.stBefore };
  const rows = INTEGRITY.map((r, i) => [
    r.inv, r.ord || '—', r.at || '—', r.total || '—',
    <span key="s" ref={s.target(`int-st-${i}`)}>{s.tx(stLabel[r.st])}</span>,
    r.code || '—', '—',
    r.st === 'skip' ? '' : <Btn key="v" kind="danger" size="sm" tid={`int-view-${i}`} style={{ height: 24, ...caps(s.ar, 9.5) }}>{s.tx(L.viewBtn)}</Btn>,
  ]);
  return (
    <ReportFrame title={s.tx(L.integrity)}>
      <ReportTable cols={cols} rows={rows} x={x} hlRows={hlRows} rowTid="int" minW={s.phone ? 860 : undefined} />
      <TableFooter count={s.tx(L.rows373)} pager={!s.phone} />
    </ReportFrame>
  );
}

/** Bill dialog opened by "View" (centred modal). open 0→1, hlSeal rings the green box. */
export function BillDialog({ open, hlSeal }) {
  const s = useStage();
  if (open <= 0) return null;
  const line = (a, b, big) => (
    <div style={{ display: 'flex', alignItems: 'center', padding: big ? '10px 0 0' : '7px 0', fontSize: big ? 15 : 12 }}>
      <span style={{ flex: 1, ...(big ? caps(s.ar, 10) : null) }}>{a}</span>
      <Money v={b} size={big ? 17 : 12} />
    </div>
  );
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 30, display: 'grid', placeItems: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: open * 0.55 }} />
      <div style={{ position: 'relative', width: s.phone ? 350 : 420, background: C.elevated, border: `1px solid ${C.border}`, borderRadius: 4, padding: '20px 24px 22px', opacity: open, transform: `scale(${0.96 + open * 0.04})`, boxShadow: '0 20px 50px -20px rgba(10,8,5,.45)' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span style={{ ...display(s.ar, 24, 300), flex: 1 }}>{s.tx(L.bill)}</span>
          <span ref={s.target('bill-close')} style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(L.close)}</span>
        </div>
        <div style={{ ...caps(s.ar, 9.5), color: C.muted, lineHeight: 1.7, marginTop: 10 }}>
          <div dir="ltr" style={{ textAlign: s.ar ? 'right' : 'left' }}>#261202-995B67 · INV-NA-000012</div>
          <div>KOT-ON-0030 · {s.tx(L.servedBy)}</div>
          <div><bdi dir="ltr">02 Dec, 08:38 AM</bdi> · {s.tx(L.preparing)}</div>
        </div>
        <div ref={s.target('bill-seal')} style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '12px 0 8px', padding: '10px 12px', border: `1px solid ${C.success}`, background: C.successTint, borderRadius: 2, color: C.success, boxShadow: hlSeal ? `0 0 0 3px ${C.accentBorder}` : 'none' }}>
          <span style={{ flex: 1, fontSize: 12, lineHeight: 1.45 }}>✓ {s.tx(L.sealIntact)}</span>
          <span style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 600, color: C.ink, letterSpacing: '0.04em' }}>7CD2-476A</span>
        </div>
        <div style={{ borderBottom: `1px solid ${C.border}` }}>{line('2× Slow-Cooked Lamb Shuwa', '13.800')}</div>
        <div style={{ borderBottom: `1px solid ${C.border}`, marginBottom: 8 }}>{line('1× Chargrilled Mishkak Platter', '4.800')}</div>
        <div style={{ ...caps(s.ar, 10) }}>
          {line(s.tx(L.subtotal), '18.600')}
          {line(s.tx(L.tax), '0.930')}
        </div>
        <div style={{ borderTop: `1px solid ${C.strong}`, marginTop: 6 }}>{line(s.tx(L.total), '19.530', true)}</div>
      </div>
    </div>
  );
}

// ---------------- Custom Report Builder ----------------
const SOURCES = [['srcOrders', 16], ['srcItemLines', 8], ['srcInvItems', 7], ['srcInvIngr', 8], ['srcStockItems', 7], ['srcStockIngr', 7], ['srcExpenses', 8], ['srcLabor', 11], ['srcRecipes', 7], ['srcPurchases', 9], ['srcCustomers', 9]];
const FIELDS = [['Date', 'AA'], ['Order #', 'AA'], ['Order Type', 'AA'], ['External System', 'AA'], ['Status', 'AA'], ['Payment', 'AA'], ['Method', 'AA'], ['Branch', 'AA'], ['Placed By', 'AA'], ['Subtotal', '#'], ['Discount', '#'], ['Total', '#']];
const GROUPS = ['noGrouping', 'gDay', 'gWeek', 'gMonth', 'gQuarter', 'gYear'];
const RESULTS = ['57.330', '49.875', '49.665', '47.670', '43.050', '41.240'];

/**
 * st = { step: 1..4, source, picked: ['Total', …], cond, presetOpen, groupOpen, built (0→1), name, nameFocus, nextReady, pressed: {} }
 */
export function Builder({ st }) {
  const s = useStage();
  const steps = [L.stSource, L.stFields, L.stFilters, L.stBuild];
  const pr = st.pressed || {};
  const card = { background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, padding: s.phone ? '16px 14px' : '18px 18px' };
  const hint = { ...caps(s.ar, 10), color: C.muted, marginBottom: 12, lineHeight: 1.5 };
  const footer = (
    <div style={{ display: 'flex', alignItems: 'center', borderTop: `1px solid ${C.border}`, marginTop: 18, paddingTop: 14 }}>
      {st.step > 1 && <Btn size="lg" tid="cr-back">{s.tx(L.back)}</Btn>}
      <span style={{ flex: 1 }} />
      {st.step < 4 ? (
        <Btn kind={st.step > 1 || st.source ? 'primary' : 'disabled'} size="lg" tid="cr-next" pressed={pr.next}>{s.tx(L.nextArrow)}</Btn>
      ) : (
        <Btn kind="primary" size="lg" tid="cr-build" pressed={pr.build} style={{ padding: '0 22px' }}>{s.tx(st.built > 0 ? L.rebuild : L.build)}</Btn>
      )}
    </div>
  );
  return (
    <>
      <div style={{ ...caps(s.ar, 10), color: C.ink2, marginBottom: 14 }}>{s.tx(L.allReports)}</div>
      <h1 style={{ margin: 0, ...display(s.ar, s.phone ? 28 : 32) }}>{s.tx(L.crTitle)}</h1>
      <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 6, lineHeight: 1.5 }}>{s.tx(L.crSub)}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: s.phone ? 6 : 10, margin: '18px 0 16px' }}>
        {steps.map((lab, i) => {
          const n = i + 1;
          const done = n < st.step;
          const cur = n === st.step;
          return (
            <span key={n} style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              {i > 0 && <span style={{ color: C.muted, marginInlineEnd: 4 }}>—</span>}
              <span style={{ width: 22, height: 22, borderRadius: '50%', display: 'grid', placeItems: 'center', fontSize: 10, border: `1px solid ${cur || done ? C.accentSoft : C.strong}`, background: done ? C.tint : 'transparent', color: cur || done ? C.accentSoft : C.muted }}>{done ? '✓' : n}</span>
              {(!s.phone || cur) && <span style={{ fontSize: 12.5, color: cur ? C.ink : C.muted }}>{s.tx(lab)}</span>}
            </span>
          );
        })}
      </div>
      <div style={card}>
        {st.step === 1 && (
          <>
            <div style={hint}>{s.tx(L.chooseSource)}</div>
            <div style={{ display: 'grid', gridTemplateColumns: s.phone ? '1fr 1fr' : 'repeat(5, 1fr)', gap: 8 }}>
              {SOURCES.map(([k, n]) => {
                const on = st.source === k;
                return (
                  <div key={k} ref={s.target(`src-${k}`)} style={{ minHeight: s.phone ? 74 : 92, padding: '12px 12px', boxSizing: 'border-box', border: `1px solid ${on ? C.accentSoft : C.strong}`, background: on ? C.tint : 'transparent', borderRadius: 2 }}>
                    <div style={{ fontFamily: F.display, fontSize: 16, lineHeight: 1.25 }}>{s.tx(L[k])}</div>
                    <div style={{ ...caps(s.ar, 9), color: C.muted, marginTop: 6 }}>{n} {s.tx(L.fields)}</div>
                  </div>
                );
              })}
            </div>
          </>
        )}
        {st.step === 2 && (
          <>
            <div style={hint}>{s.tx(L.fieldsHint)}</div>
            <div style={{ display: 'flex', flexDirection: s.phone ? 'column' : 'row', gap: 16 }}>
              <div style={{ flex: 1 }}>
                <Label>{s.tx(L.available)}</Label>
                <div style={{ height: s.phone ? 232 : 300, overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 5 }}>
                  {FIELDS.filter(([f]) => !(st.picked || []).includes(f)).map(([f, t]) => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, height: s.phone ? 30 : 33, flex: 'none', padding: '0 10px', border: `1px solid ${C.border}`, background: C.elevated, borderRadius: 2, fontSize: 12.5 }}>
                      <span style={{ color: C.muted }}>⠿</span>
                      <span>{f}</span>
                      <span style={{ ...caps(false, 9), color: C.muted, flex: 1 }}>{t}</span>
                      <span ref={s.target(`add-${f}`)} style={{ color: C.accentSoft, fontSize: 15, padding: '0 4px' }}>+</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ flex: 1 }}>
                <Label>{s.tx(L.selected)}</Label>
                <div style={{ minHeight: s.phone ? 70 : 90, border: `1px dashed ${C.strong}`, borderRadius: 2, padding: 6, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {(st.picked || []).length === 0 && <div style={{ fontStyle: 'italic', color: C.muted, fontSize: 13, padding: '24px 0', textAlign: 'center' }}>{s.tx(L.dropHere)}</div>}
                  {(st.picked || []).map((f, i) => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, height: 32, padding: '0 10px', border: `1px solid ${C.accentBorder}`, background: C.tint, borderRadius: 2, fontSize: 12.5 }}>
                      <span style={{ color: C.muted, fontSize: 11 }}>{i + 1}.</span>
                      <span style={{ flex: 1 }}>{f}</span>
                      <span style={{ color: C.muted }}>✕</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
        {st.step === 3 && (
          <>
            <div style={hint}>{s.tx(L.filtersHint)}</div>
            <Select value={s.tx(L.last30)} width={160} />
            <Label>{s.tx(L.conditions)}</Label>
            {st.cond && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, flexWrap: s.phone ? 'wrap' : 'nowrap' }}>
                <Select value="Date" width={s.phone ? 150 : 180} style={{ marginBottom: 0 }} />
                <Select value={s.tx(L.opIs)} width={s.phone ? 110 : 110} style={{ marginBottom: 0 }} />
                <Field placeholder={s.tx(L.value)} style={{ width: 170, marginBottom: 0 }} />
                <span style={{ color: C.muted }}>✕</span>
              </div>
            )}
            <Btn kind="accent" size="md" tid="cr-addcond" pressed={pr.cond} style={{ borderColor: C.accentBorder }}>{s.tx(L.addCondition)}</Btn>
          </>
        )}
        {st.step === 4 && (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, position: 'relative', zIndex: 4 }}>
              <span style={{ ...caps(s.ar, 10), color: C.muted, width: 70 }}>{s.tx(L.groupBy)}</span>
              <div style={{ position: 'relative' }}>
                <Select value={s.tx(L.noGrouping)} width={s.phone ? 200 : 210} tid="cr-group" style={{ marginBottom: 0 }} />
                {st.groupOpen > 0 && (
                  <div style={{ position: 'absolute', top: '100%', insetInlineStart: 0, width: 200, marginTop: 2, background: C.elevated, border: `1px solid ${C.strong}`, borderRadius: 2, boxShadow: '0 10px 24px -12px rgba(10,8,5,.35)', opacity: st.groupOpen }}>
                    <div style={{ ...caps(s.ar, 11), color: C.muted, padding: '9px 10px', borderBottom: `1px solid ${C.border}` }}>{s.tx(L.typeToSearch)}</div>
                    {GROUPS.map((g, i) => (
                      <div key={g} ref={s.target(`grp-${i}`)} style={{ ...caps(s.ar, 10), padding: '8px 10px', color: i === 0 ? C.accentSoft : C.ink2, background: i === 0 ? C.tint : 'transparent' }}>
                        {s.tx(L[g])}{i === 0 ? '  ✓' : ''}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <span style={{ ...caps(s.ar, 10), color: C.muted, width: 70 }}>{s.tx(L.sortBy)}</span>
              <Select value="Total" width={140} style={{ marginBottom: 0 }} />
              <span style={{ height: 26, padding: '0 10px', borderRadius: 999, border: `1px solid ${C.strong}`, display: 'inline-flex', alignItems: 'center', ...caps(s.ar, 9.5), color: C.ink2 }}>▼ {s.tx(L.descending)}</span>
              <span style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(L.top)}</span>
              <span style={{ width: 50, borderBottom: `1px solid ${C.strong}`, fontSize: 13, fontWeight: 600, padding: '4px 2px' }}>100</span>
              <span style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(L.rowsWord)}</span>
            </div>
            <Label>{s.tx(L.visualization)}</Label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {[L.vTable, L.vBar, L.vLine, L.vPie, L.vKpi].map((v, i) => (
                <span key={i} ref={s.target(`viz-${i}`)} style={{ height: 26, padding: '0 11px', borderRadius: 999, display: 'inline-flex', alignItems: 'center', ...caps(s.ar, 9.5), border: `1px solid ${i === 0 ? C.accentBorder : C.strong}`, background: i === 0 ? C.tint : 'transparent', color: i === 0 ? C.accentSoft : i === 4 ? C.ink2 : 'rgba(10,8,5,0.3)' }}>
                  {s.tx(v)}
                </span>
              ))}
            </div>
          </>
        )}
        {footer}
      </div>
      {st.step === 4 && st.built > 0 && (
        <div style={{ marginTop: 18, opacity: st.built }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <span style={{ ...display(s.ar, 22, 400), flex: s.phone ? '1 0 100%' : 1 }}>{s.tx(L.results)}</span>
            <Field value={st.name} placeholder={s.tx(L.reportName)} focus={st.nameFocus} tid="cr-name" style={{ width: s.phone ? '100%' : 150, marginBottom: 0, fontSize: 13 }} />
            <Btn size="lg" tid="cr-save" pressed={pr.save}>{s.tx(L.saveReport)}</Btn>
            <Btn size="lg">{s.tx(L.exportPdf)}</Btn>
            <Btn kind="primary" size="lg">{s.tx(L.exportCsv)}</Btn>
          </div>
          <ReportTable cols={[[L.cTotal, 200], [L.cOrderType, 300]]} rows={RESULTS.map((v) => [v, <span key="t" style={{ fontWeight: 400 }}>dine_in</span>])} />
          <div style={{ ...caps(false, 10), color: C.muted, marginTop: 10 }}>{s.tx(L.rowsMs)}</div>
        </div>
      )}
    </>
  );
}
