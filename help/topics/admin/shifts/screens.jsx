// Re-created Shifts screens (/shifts, Saffron Table UAT demo data). Shared by the shift topics.
// DateField + Calendar are also used by the analytics and accounting topics.
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { Btn, C, F, Rial, Tag, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { Icon } from '../../../icons.jsx';
import { SideSheet } from '../team/screens.jsx';
import { L } from './labels.js';

const muted = (s, size = 11) => ({ ...caps(s.ar, size), color: C.muted });
const num = { fontFamily: F.ui, fontWeight: 600, unicodeBidi: 'isolate' };

// ---------------- Date field + calendar (shared) ----------------
/** Underlined date input with a calendar icon. `cal` = Calendar props when open. */
export function DateField({ value, placeholder, tid, width = 216, height = 37, size = 14, active, cal, calAlign = 'start', style }) {
  const s = useStage();
  return (
    <div style={{ position: 'relative', width, ...style }}>
      <div ref={tid ? s.target(tid) : undefined} style={{ display: 'flex', alignItems: 'center', height, padding: '0 6px', borderBottom: `1px solid ${active ? C.accentSoft : C.strong}`, fontFamily: F.ui, fontSize: size, color: value ? C.ink : 'rgba(10,8,5,.4)' }}>
        <span dir="ltr" style={{ flex: 1, unicodeBidi: 'isolate', textAlign: s.ar ? 'right' : 'left' }}>{value || placeholder}</span>
        <Icon name="calendar" size={15} style={{ color: C.muted }} />
      </div>
      {cal && cal.open > 0 && <Calendar {...cal} align={calAlign} />}
    </div>
  );
}

const MONTHS = {
  dec: { label: L.dec2026, offset: 1, days: 31 },
  nov: { label: L.nov2026, offset: 6, days: 30 },
  sep: { label: { en: 'September 2026' }, offset: 1, days: 30 },
};

/** Month calendar popup (Monday first). month: 'dec' | 'nov'; selected day number. */
export function Calendar({ open = 1, month = 'dec', selected, align = 'start', tid = 'cal' }) {
  const s = useStage();
  const m = MONTHS[month];
  const cells = [...Array(m.offset).fill(null), ...Array.from({ length: m.days }, (_, i) => i + 1)];
  return (
    <div
      style={{
        position: 'absolute', zIndex: 30, top: '100%', marginTop: 4, [align === 'end' ? 'insetInlineEnd' : 'insetInlineStart']: 0,
        width: 300, padding: '14px 16px 12px', background: C.elevated, border: `1px solid ${C.border}`, borderRadius: 2,
        boxShadow: '0 16px 34px -16px rgba(10,8,5,.4)', opacity: open, transform: `translateY(${(1 - open) * -6}px)`,
      }}
    >
      <div dir="ltr" style={{ display: 'flex', alignItems: 'center', marginBottom: 10 }}>
        <span ref={s.target(`${tid}-prev`)} style={{ width: 26, fontSize: 16, color: C.ink2 }}>←</span>
        <span style={{ flex: 1, textAlign: 'center', fontFamily: F.display, fontSize: 17 }}>{s.tx(m.label)}</span>
        <span ref={s.target(`${tid}-next`)} style={{ width: 26, textAlign: 'end', fontSize: 16, color: C.ink2 }}>→</span>
      </div>
      <div dir="ltr" style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', rowGap: 4, textAlign: 'center' }}>
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i} style={{ ...caps(false, 9), color: C.muted, paddingBottom: 4 }}>{d}</span>)}
        {cells.map((d, i) => (
          <span key={i} ref={d ? s.target(`${tid}-day-${d}`) : undefined} style={{ height: 28, display: 'grid', placeItems: 'center', fontFamily: F.display, fontSize: 15, color: d === selected ? '#fff' : C.ink2, background: d === selected ? C.accent : 'transparent', borderRadius: 2 }}>
            {d || ''}
          </span>
        ))}
      </div>
      <div style={{ ...caps(s.ar, 10), color: C.accentSoft, marginTop: 6 }}>{s.tx(L.today)}</div>
    </div>
  );
}

// ---------------- Page ----------------
function PillTabs({ tab }) {
  const s = useStage();
  return (
    <div style={{ display: 'flex', gap: 7 }}>
      {[['shifts', L.shifts], ['dayclose', L.dayClose]].map(([id, lab]) => {
        const on = id === tab;
        return (
          <span key={id} ref={s.target(`tab-${id}`)} style={{ display: 'inline-flex', alignItems: 'center', height: 29, padding: '0 14px', borderRadius: 999, border: `1px solid ${on ? C.accentBorder : C.strong}`, background: on ? C.tint : 'transparent', color: on ? C.accentSoft : C.ink2, ...caps(s.ar) }}>
            {s.tx(lab)}
          </span>
        );
      })}
    </div>
  );
}

/** tab: 'shifts' | 'dayclose'. `filter` = the date filter element shown on the Shifts tab. */
export function ShiftsPage({ tab, filter, children, scroll = 0 }) {
  const s = useStage();
  return (
    <AdminShell active="shifts" scroll={scroll}>
      <h1 style={{ margin: '0 0 12px', ...display(s.ar, s.phone ? 30 : 32) }}>{s.tx(tab === 'dayclose' ? L.dayClose : L.shifts)}</h1>
      <div style={{ display: 'flex', alignItems: s.phone ? 'flex-start' : 'center', flexDirection: s.phone ? 'column' : 'row', gap: 14, marginBottom: s.phone ? 18 : 22 }}>
        <div style={{ flex: 1 }}><PillTabs tab={tab} /></div>
        {filter}
      </div>
      {children}
    </AdminShell>
  );
}

// ---------------- Shifts list ----------------
export const SHIFTS = [
  ['7 Nov, 05:00 PM', 'Maha Al Farsi', 'e', '257.675', '122.955', 44, '0.000'],
  ['7 Nov, 11:33 AM', 'Omar Al Balushi', 'd', '79.095', '144.375', 22, '-1.000'],
  ['6 Nov, 04:59 PM', 'Salim Al Rawahi', 'e', '342.489', '221.340', 55, '0.000'],
  ['6 Nov, 11:26 AM', 'Maha Al Farsi', 'd', '18.375', '175.770', 19, '0.000'],
  ['5 Nov, 05:02 PM', 'Salim Al Rawahi', 'e', '290.440', '301.035', 55, '0.000'],
  ['5 Nov, 11:27 AM', 'Omar Al Balushi', 'd', '167.895', '85.155', 21, '0.000'],
  ['4 Nov, 05:03 PM', 'Maha Al Farsi', 'e', '154.770', '183.750', 38, '0.000'],
  ['4 Nov, 11:33 AM', 'Omar Al Balushi', 'd', '46.778', '173.880', 18, '0.000'],
  ['3 Nov, 05:04 PM', 'Salim Al Rawahi', 'e', '211.708', '184.485', 36, '0.000'],
  ['3 Nov, 11:33 AM', 'Maha Al Farsi', 'd', '63.000', '86.730', 16, '0.000'],
  ['2 Nov, 05:00 PM', 'Maha Al Farsi', 'e', '169.785', '142.695', 28, '-0.500'],
  ['2 Nov, 11:29 AM', 'Omar Al Balushi', 'd', '0.000', '18.165', 11, '0.000'],
  ['1 Nov, 04:58 PM', 'Salim Al Rawahi', 'e', '196.720', '221.130', 35, '-0.200'],
  ['1 Nov, 11:32 AM', 'Omar Al Balushi', 'd', '72.555', '56.700', 13, '0.100'],
  ['3 Aug, 04:10 PM', 'Omar Al Balushi', 'd', '0.000', '0.000', 0, '0.000'],
];

const discColor = (d) => (Number(d) === 0 ? C.success : C.accent);

/** st = { only7: bool, focus: rowIndex, zFocus } */
export function ShiftsList({ st = {} }) {
  const s = useStage();
  const rows = st.only7 ? SHIFTS.slice(0, 2) : SHIFTS;
  const shiftTag = (k) => <span style={{ ...caps(s.ar, 10), color: C.accentSoft, marginInlineStart: 6 }}>{s.tx(k === 'e' ? L.evening : L.day)}</span>;
  if (s.phone) {
    const w = [92, 112, 66, 0];
    const line = `1px solid ${C.border}`;
    const cell = (i, c) => <div key={i} style={{ flex: w[i] ? `0 0 ${w[i]}px` : 1, minWidth: 0, padding: '10px 4px', borderInlineStart: i ? line : 'none', display: 'grid', placeItems: 'center', textAlign: 'center', fontSize: 13 }}>{c}</div>;
    return (
      <div style={{ background: C.surface, border: line, borderRadius: 4 }}>
        <div style={{ display: 'flex', borderBottom: line }}>
          {[L.colOpened, L.colStaff, L.colCash, L.colDiscrepancy].map((h, i) => cell(i, <span style={muted(s, 10)}>{s.tx(h)}</span>))}
        </div>
        {rows.map((r, i) => (
          <div key={i} ref={s.target(`row-${i}`)} style={{ display: 'flex', borderBottom: i < rows.length - 1 ? line : 'none', background: st.focus === i ? C.tint : 'transparent' }}>
            {cell(0, <span dir="ltr" style={{ ...muted(s), fontFamily: F.ui, lineHeight: 1.4 }}>{r[0]}</span>)}
            {cell(1, <span style={{ lineHeight: 1.4 }}>{r[1]}{shiftTag(r[2])}</span>)}
            {cell(2, <b dir="ltr" style={{ ...num, fontSize: 12 }}>{r[3]}</b>)}
            {cell(3, <b dir="ltr" ref={s.target(`disc-${i}`)} style={{ ...num, color: discColor(r[6]) }}>{r[6]}</b>)}
          </div>
        ))}
      </div>
    );
  }
  const W = [128, 200, 96, 90, 90, 74, 110, 0];
  const cell = (i, c, extra) => <div key={i} style={{ flex: W[i] ? `0 0 ${W[i]}px` : 1, padding: '0 6px', minWidth: 0, ...extra }}>{c}</div>;
  return (
    <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4 }}>
      <div style={{ display: 'flex', alignItems: 'center', height: 38, padding: '0 12px', borderBottom: `1px solid ${C.border}` }}>
        {[L.colOpened, L.colStaff, L.colStatus, L.colCash, L.colAmwal, L.colOrders, L.colDiscrepancy, null].map((h, i) => cell(i, h && <span style={muted(s)}>{s.tx(h)}</span>))}
      </div>
      {rows.map((r, i) => (
        <div key={i} ref={s.target(`row-${i}`)} style={{ display: 'flex', alignItems: 'center', height: 46, padding: '0 12px', borderBottom: i < rows.length - 1 ? `1px solid ${C.border}` : 'none', background: st.focus === i ? C.tint : 'transparent' }}>
          {cell(0, <span dir="ltr" style={{ ...muted(s, 10), fontFamily: F.ui, unicodeBidi: 'isolate' }}>{r[0]}</span>)}
          {cell(1, <span style={{ fontSize: 13 }}>{r[1]}{shiftTag(r[2])}</span>)}
          {cell(2, <Tag tone="green">{s.tx(L.closed)}</Tag>)}
          {cell(3, <b dir="ltr" style={{ ...num, fontSize: 13 }}>{r[3]}</b>)}
          {cell(4, <b dir="ltr" style={{ ...num, fontSize: 13 }}>{r[4]}</b>)}
          {cell(5, <b dir="ltr" style={{ ...num, fontSize: 13 }}>{r[5]}</b>)}
          {cell(6, <b dir="ltr" ref={s.target(`disc-${i}`)} style={{ ...num, fontSize: 13, color: discColor(r[6]) }}>{r[6]}</b>)}
          {cell(7, <span ref={s.target(`zr-${i}`)} style={muted(s)}>{s.tx(L.zReport)}</span>, { textAlign: 'end' })}
        </div>
      ))}
    </div>
  );
}

/** Z-report drawer for Maha's evening shift. st = { open, focus: 'opening' | 'counted' | 'disc' } */
export function ZReport({ st }) {
  const s = useStage();
  const line = (id, label, value, extra = {}) => (
    <div key={id} ref={s.target(`zl-${id}`)} style={{ display: 'flex', alignItems: 'center', minHeight: 27, padding: '0 6px', margin: '0 -6px', background: st.focus === id ? C.tint : 'transparent', borderRadius: 2 }}>
      <span style={{ flex: 1, ...muted(s), ...extra.label }}>{s.tx(label)}</span>
      <b dir="ltr" style={{ ...num, fontSize: 13, ...extra.value }}>{value}</b>
    </div>
  );
  return (
    <SideSheet open={st.open} width={380} title={s.tx(L.zReport)} closeLabel={s.tx(L.close)} closeTid="z-close" sub={`${s.tx(L.shiftNo)} · Maha Al Farsi · ${s.tx(L.evening)}`}>
      <div style={{ marginTop: 6 }}>
        {line('opening', L.openingCash, '50.000')}
        {line('cash', L.cashSales, '257.675')}
        {line('amwal', L.amwalSales, '122.955')}
        {line('tips', L.tips, '4.500')}
        {line('refunds', L.refunds, '−0.000')}
        {line('orders', L.orders, '44')}
        <div style={{ height: 1, background: C.border, margin: '10px 0' }} />
        {line('counted', L.countedCash, '307.675')}
        {line('disc', L.discrepancy, '0.000', { label: { color: C.ink }, value: { fontSize: 20, color: C.success } })}
        <Btn kind="primary" size="lg" full tid="z-export" style={{ marginTop: 26 }}>{s.tx(L.exportPdf)}</Btn>
      </div>
    </SideSheet>
  );
}

// ---------------- Day close ----------------
const DAYS = {
  today: {
    counts: L.countsToday,
    stats: [['collected', L.collected, '29.610'], ['cash', L.cash, '29.610'], ['card', L.card, '0.000'], ['online', L.online, '0.000'], ['tips', L.dcTips, '0.000'], ['discounts', L.discounts, '0.000'], ['refunds', L.dcRefunds, '3.890', true], ['voids', L.voids, '0.000']],
    float: '0.000', expected: '25.720', tabs: true, closeLabel: L.closeToday,
  },
  nov7: {
    counts: L.countsNov7,
    stats: [['collected', L.collected, '1115.430'], ['cash', L.cash, '336.770'], ['card', L.card, '460.090'], ['online', L.online, '267.330'], ['onaccount', L.onAccount, '51.240'], ['tips', L.dcTips, '6.000'], ['discounts', L.discounts, '5.000'], ['refunds', L.dcRefunds, '0.000'], ['voids', L.voids, '0.000']],
    float: '100.000', expected: '436.770', tabs: false, closeLabel: L.closeNov7,
  },
};

export const CLOSES = [
  ['2026-11-07', '1115.430', '436.770', '435.770', '-1.000'],
  ['2026-11-06', '1155.772', '460.864', '460.864', '0.000'],
  ['2026-11-05', '1310.570', '553.610', '553.610', '0.000'],
  ['2026-11-04', '970.012', '301.548', '301.548', '0.000'],
  ['2026-11-03', '837.063', '374.708', '374.708', '0.000'],
  ['2026-11-02', '714.492', '269.785', '269.285', '-0.500'],
];
const NEW_CLOSE = ['2026-12-02', '29.610', '25.720', '25.720', '0.000', '2', 'Maha Al Farsi'];

function Card({ children, style, tid }) {
  const s = useStage();
  return <div ref={tid ? s.target(tid) : undefined} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, padding: s.phone ? '16px 14px' : '18px 20px', ...style }}>{children}</div>;
}

function Stat({ id, label, value, sub, red, focus, rial, w }) {
  const s = useStage();
  return (
    <div ref={s.target(`stat-${id}`)} style={{ width: w, padding: '4px 6px', margin: '0 -6px 12px', borderRadius: 2, background: focus ? C.tint : 'transparent' }}>
      <div style={{ ...muted(s, 10), marginBottom: 4 }}>{s.tx(label)}</div>
      <div dir="ltr" style={{ ...num, fontSize: s.phone ? 17 : 20, color: red ? C.accent : C.ink, display: 'flex', alignItems: 'center', justifyContent: s.ar ? 'flex-end' : 'flex-start' }}>
        {value}{rial && <Rial size={s.phone ? 12 : 14} />}
      </div>
      {sub && <div style={{ ...muted(s, 10), marginTop: 4 }}>{s.tx(sub)}</div>}
    </div>
  );
}

function CountInput({ label, value, placeholder, focus, tid }) {
  const s = useStage();
  const blink = focus && Math.floor(s.frame / 15) % 2 === 0;
  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ ...caps(s.ar, 10), color: C.ink, marginBottom: 4 }}>{s.tx(label)}</div>
      <div ref={tid ? s.target(tid) : undefined} style={{ height: 40, display: 'flex', alignItems: 'center', borderBottom: `1px solid ${focus ? C.accentSoft : C.strong}`, fontSize: 14, color: value ? C.ink : 'rgba(10,8,5,.4)' }}>
        <span dir={/^[\d.]+$/.test(value || placeholder) ? 'ltr' : undefined} style={{ whiteSpace: 'nowrap', overflow: 'hidden', unicodeBidi: 'isolate' }}>{value || placeholder}</span>
        {focus && <span style={{ width: 1.5, height: 17, marginInlineStart: 1, background: blink ? C.ink : 'transparent' }} />}
      </div>
    </div>
  );
}

/**
 * st = { day: 'today' | 'nov7', focus: statId | 'tabs', cash, cashFocus, card, cardFocus, notes, notesFocus,
 *        balanced, pressed, newRow (0..1), rowFocus, tableX, calOpen, calMonth, calSel }
 */
export function DayCloseView({ st }) {
  const s = useStage();
  const d = DAYS[st.day || 'today'];
  const statW = s.phone ? 110 : 128;
  const hasCash = !!st.cash;
  const closes = st.newRow > 0 ? [NEW_CLOSE, ...CLOSES] : CLOSES;
  const dateValue = st.day === 'nov7' ? '07/11/2026' : '02/12/2026';
  return (
    <>
      <div style={{ display: 'flex', alignItems: s.phone ? 'flex-start' : 'center', flexDirection: s.phone ? 'column' : 'row', gap: 12, marginBottom: 18, position: 'relative', zIndex: 5 }}>
        <DateField value={dateValue} tid="dc-date" active={st.calOpen > 0} cal={{ open: st.calOpen || 0, month: st.calMonth || 'dec', selected: st.calSel }} width={s.phone ? 240 : 216} />
        <div style={{ flex: 1, ...muted(s, 10), textAlign: s.phone ? 'start' : 'end', maxWidth: s.phone ? undefined : 380, marginInlineStart: 'auto', lineHeight: 1.6 }} dir="auto">{s.tx(L.dateHelp)}</div>
      </div>
      <Card tid="totals">
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
          <span style={{ flex: 1, ...caps(s.ar, 10), color: C.ink }}>{s.tx(L.systemTotals)}</span>
          <span style={muted(s, 10)}>{s.tx(d.counts)}</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', columnGap: s.phone ? 4 : 0 }}>
          {d.stats.map(([id, label, value, red]) => (
            <Stat key={id} id={id} label={label} value={value} red={red} rial={id === 'collected'} w={statW} focus={st.focus === id} sub={id === 'voids' ? L.zeroLines : null} />
          ))}
        </div>
        <div style={{ height: 1, background: C.border, margin: '4px 0 14px' }} />
        <div style={{ display: 'flex' }}>
          <Stat id="float" label={L.openingFloat} value={d.float} w={statW} />
          <Stat id="expected" label={L.expectedDrawer} value={d.expected} sub={L.floatHint} w={s.phone ? 170 : 180} focus={st.focus === 'expected'} />
        </div>
        {d.tabs && (
          <div ref={s.target('open-tabs')} style={{ ...caps(s.ar, 10), color: C.warning, lineHeight: 1.6, padding: '3px 6px', margin: '0 -6px', borderRadius: 2, background: st.focus === 'tabs' ? C.warningTint : 'transparent' }}>{s.tx(L.openTabs)}</div>
        )}
      </Card>
      <Card style={{ marginTop: 14 }}>
        <div style={{ ...caps(s.ar, 10), color: C.ink, marginBottom: 14 }}>{s.tx(L.whatCounted)}</div>
        <div style={{ display: 'flex', flexDirection: s.phone ? 'column' : 'row', gap: s.phone ? 14 : 18 }}>
          <CountInput label={L.cashInDrawer} value={st.cash} placeholder="0.000" focus={st.cashFocus} tid="in-cash" />
          <CountInput label={L.cardOpt} value={st.card} placeholder="0.000" focus={st.cardFocus} tid="in-card" />
          <CountInput label={L.otherOpt} placeholder="0.000" />
        </div>
        {st.balanced && <div style={{ ...caps(s.ar, 10), color: C.success, marginTop: 10 }}>{s.tx(L.balances)}</div>}
        <div style={{ marginTop: 16 }}>
          <CountInput label={L.notesOpt} value={st.notes} placeholder={s.tx(L.notesPh)} focus={st.notesFocus} tid="in-notes" />
        </div>
        <Btn kind={hasCash ? 'primary' : 'disabled'} size="lg" tid="close-day" pressed={st.pressed} style={{ marginTop: 20, padding: '0 22px' }}>{s.tx(d.closeLabel).replace(/(\d{4}-\d{2}-\d{2})/, '⁦$1⁩')}</Btn>
      </Card>
      <div ref={s.target('recent-head')} style={{ ...caps(s.ar, 10), color: C.ink, margin: '26px 0 10px' }}>{s.tx(L.recentCloses)}</div>
      <RecentCloses rows={closes} st={st} />
    </>
  );
}

function RecentCloses({ rows, st }) {
  const s = useStage();
  const W = [104, 156, 96, 88, 88, 86, 82, 0, 52];
  const heads = [L.colDate, L.colBranch, L.colCollected, L.colExpected, L.colCounted, L.colVariance, L.colTabsLeft, L.colClosedBy, null];
  const total = s.phone ? 920 : undefined;
  const cell = (i, c, extra) => <div key={i} style={{ flex: W[i] ? `0 0 ${W[i]}px` : 1, padding: '0 6px', minWidth: i === 7 && s.phone ? 140 : 0, ...extra }}>{c}</div>;
  return (
    <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, overflow: 'hidden' }}>
      <div style={{ width: total, transform: `translateX(${(st.tableX || 0) * (s.ar ? 1 : -1)}px)` }}>
        <div style={{ display: 'flex', alignItems: 'center', height: 36, padding: '0 12px', borderBottom: `1px solid ${C.border}` }}>
          {heads.map((h, i) => cell(i, h && <span style={muted(s, 10)}>{s.tx(h)}</span>))}
        </div>
        {rows.map((r, i) => {
          const isNew = r.length > 5;
          return (
            <div key={r[0]} ref={s.target(`close-${i}`)} style={{ display: 'flex', alignItems: 'center', height: 44, padding: '0 12px', borderBottom: i < rows.length - 1 ? `1px solid ${C.border}` : 'none', background: (isNew && st.newRow) || st.rowFocus === i ? C.tint : 'transparent', opacity: isNew ? st.newRow : 1 }}>
              {cell(0, <span dir="ltr" style={{ fontSize: 13, fontFamily: F.ui }}>{r[0]}</span>)}
              {cell(1, <span style={muted(s, 10)}>{s.tx(L.branchName)}</span>)}
              {cell(2, <b dir="ltr" style={{ ...num, fontSize: 13 }}>{r[1]}</b>)}
              {cell(3, <b dir="ltr" ref={s.target(`exp-${i}`)} style={{ ...num, fontSize: 13 }}>{r[2]}</b>)}
              {cell(4, <b dir="ltr" ref={s.target(`cnt-${i}`)} style={{ ...num, fontSize: 13 }}>{r[3]}</b>)}
              {cell(5, <b dir="ltr" ref={s.target(`var-${i}`)} style={{ ...num, fontSize: 13, color: discColor(r[4]) }}>{r[4]}</b>)}
              {cell(6, <span style={{ color: C.muted }}>{isNew ? r[5] : '—'}</span>)}
              {cell(7, <span style={muted(s, 10)}>{isNew ? r[6] : 'Monther Alsadrani'}</span>)}
              {cell(8, <span ref={s.target(`void-${i}`)} style={muted(s, 10)}>{s.tx(L.void)}</span>, { textAlign: 'end' })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
