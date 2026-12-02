// Re-created Analytics screen (/analytics, Saffron Table UAT demo data). RangeBar is also used by Accounting.
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { Btn, C, F, Rial, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { DateField } from '../shifts/screens.jsx';
import { L } from './labels.js';

const CR = 'rgb(192,57,43)';
const muted = (s, size = 11) => ({ ...caps(s.ar, size), color: C.muted });

/**
 * FROM date · TO · TO date · 7D 30D 90D · export button.
 * p = { from, to, fromCal, fromActive, toLabel, d7, d30, d90, exportLabel, exportDark, pressed }
 */
export function RangeBar({ p }) {
  const s = useStage();
  const dates = (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: s.phone ? 1 : 'none', position: 'relative', zIndex: 6 }}>
      <DateField value={p.from} tid="date-from" width={s.phone ? undefined : 150} height={44} size={15} active={p.fromActive} cal={p.fromCal} style={{ flex: s.phone ? 1 : 'none' }} />
      <span style={muted(s)}>{s.tx(p.toLabel || L.to)}</span>
      <DateField value={p.to} tid="date-to" width={s.phone ? undefined : 150} height={44} size={15} style={{ flex: s.phone ? 1 : 'none' }} />
    </div>
  );
  const btns = (
    <div style={{ display: 'flex', alignItems: 'center', gap: s.phone ? 8 : 6 }}>
      {[['7', p.d7 || L.d7], ['30', p.d30 || L.d30], ['90', p.d90 || L.d90]].map(([id, lab]) => (
        <Btn key={id} kind="outline" tid={`btn-${id}`} pressed={p.pressed === id} style={{ height: 36, padding: '0 10px', flex: s.phone ? 1 : 'none', color: C.ink2 }}>{s.tx(lab)}</Btn>
      ))}
      <Btn kind={p.exportDark ? 'primary' : 'outline'} size="lg" tid="export" style={{ padding: '0 18px', color: p.exportDark ? C.base : C.ink, flex: s.phone ? 1.6 : 'none', marginInlineStart: s.phone ? 0 : 6 }}>{s.tx(p.exportLabel || L.exportPdf)}</Btn>
    </div>
  );
  return s.phone ? (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 22 }}>{dates}{btns}</div>
  ) : (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>{dates}{btns}</div>
  );
}

// ---------------- Data ----------------
export const DATA = {
  30: {
    from: '03/11/2026',
    kpi: { revenue: '5418.457', orders: '328', avg: '16.621', covers: '327', spend: '7.726', discount: '25.490', loyalty: '3007' },
    revTitle: L.revenueChart30,
    rev: { x: ['11-03', '11-04', '11-05', '11-06', '11-07', '11-08', '12-02'], y: [850, 980, 1310, 1160, 1130, 0, 29.6], ticks: [0, 350, 700, 1050, 1400] },
    hours: { v: [3, 0, 0, 0, 12, 39, 29, 14, 6, 23, 26, 31, 52, 49, 39, 4], ticks: [0, 15, 30, 45, 60] },
    dishes: [['Saffron Karak', 403], ['Spanish Latte', 185], ['Strawberry Mint Cooler', 148], ['Saffron Chicken Machboos', 136], ['Roasted Garlic Hummus', 94], ['Slow-Cooked Lamb Shuwa', 90], ['Chargrilled Mishkak Platter', 73], ['Shish Taouk Plate', 70]],
    heat: [
      Array(16).fill(0),
      Array(16).fill(0),
      [0, 0, 0, 0, 3, 7, 6, 3, 1, 4, 5, 6, 9, 9, 7, 0],
      [3, 0, 0, 0, 2, 8, 6, 3, 2, 5, 5, 6, 10, 10, 8, 1],
      [0, 0, 0, 0, 4, 8, 6, 3, 1, 5, 5, 7, 11, 12, 9, 1],
      [0, 0, 0, 0, 0, 7, 6, 3, 0, 5, 6, 6, 12, 9, 8, 1],
      [0, 0, 0, 0, 3, 9, 5, 2, 2, 4, 5, 6, 10, 9, 7, 1],
    ],
  },
  7: {
    from: '26/11/2026',
    kpi: { revenue: '29.610', orders: '3', avg: '14.805', covers: '0', spend: '0.000', discount: '0.000', loyalty: '0' },
    revTitle: L.revenueChart7,
    rev: { x: ['12-02'], y: [29.6], ticks: [0, 8, 16, 24, 32] },
    hours: { v: [3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], ticks: [0, 1, 2, 3, 4] },
    dishes: [['Chargrilled Mishkak Platter', 3], ['Slow-Cooked Lamb Shuwa', 2], ['Roasted Garlic Hummus', 1]],
    heat: [Array(16).fill(0), Array(16).fill(0), Array(16).fill(0), [3, ...Array(15).fill(0)], Array(16).fill(0), Array(16).fill(0), Array(16).fill(0)],
  },
};
const HOURS = Array.from({ length: 16 }, (_, i) => i + 8);
const DAY_LABELS = [L.sun, L.mon, L.tue, L.wed, L.thu, L.fri, L.sat];

// ---------------- Page ----------------
export function AnalyticsPage({ range = '30', bar, scroll = 0, children }) {
  const s = useStage();
  return (
    <AdminShell active="analytics" scroll={scroll}>
      <div style={{ display: 'flex', alignItems: s.phone ? 'stretch' : 'center', flexDirection: s.phone ? 'column' : 'row', gap: s.phone ? 12 : 16, marginBottom: s.phone ? 0 : 18 }}>
        <h1 style={{ flex: 1, margin: 0, ...display(s.ar, s.phone ? 30 : 32) }}>{s.tx(L.analytics)}</h1>
        {bar}
      </div>
      {children}
    </AdminShell>
  );
}

function Card({ children, style, tid, title }) {
  const s = useStage();
  return (
    <div ref={tid ? s.target(tid) : undefined} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, padding: '16px 18px', ...style }}>
      {title && <div style={{ ...muted(s, 10), marginBottom: 12 }}>{title}</div>}
      {children}
    </div>
  );
}

/** st = { range, focus: kpiId | 'hours' | 'heat' | 'dishes', bars: [hour…], dish: 0, tip } */
export function AnalyticsView({ st }) {
  const s = useStage();
  const d = DATA[st.range || '30'];
  const tiles = [
    ['revenue', L.revenue, d.kpi.revenue, true],
    ['orders', L.orders, d.kpi.orders],
    ['avg', L.avgOrder, d.kpi.avg],
    ['covers', L.covers, d.kpi.covers],
    ['spend', L.spendPerHead, d.kpi.spend],
    ['discount', L.discountGiven, d.kpi.discount, true],
    ['loyalty', L.loyaltyIssued, d.kpi.loyalty],
  ];
  const chartW = s.phone ? 322 : 436;
  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: s.phone ? '1fr' : 'repeat(5, 1fr)', gap: s.phone ? 14 : 15, marginBottom: s.phone ? 14 : 15 }}>
        {tiles.map(([id, label, value, rial]) => (
          <div key={id} ref={s.target(`kpi-${id}`)} style={{ minHeight: s.phone ? 86 : 94, padding: s.phone ? '18px 24px' : '14px 16px', background: st.focus === id ? 'rgba(139,26,26,0.05)' : C.surface, border: `1px solid ${st.focus === id ? C.accentBorder : C.border}`, borderInlineStart: s.phone ? `3px solid ${C.border}` : undefined, borderRadius: 4 }}>
            <div style={{ ...muted(s, 10), lineHeight: 1.5 }}>
              {s.tx(label)}{rial && <> (<Rial size={10} />)</>}
            </div>
            <div dir="ltr" style={{ fontFamily: F.ui, fontWeight: 600, fontSize: 24, marginTop: 6, textAlign: s.ar ? 'right' : 'left' }}>{value}</div>
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: s.phone ? '1fr' : '1fr 1fr', gap: s.phone ? 14 : 15 }}>
        <Card tid="chart-revenue" title={<RangeTitle text={s.tx(d.revTitle)} />} style={{ height: s.phone ? 270 : 303 }}>
          <LineChart w={chartW} h={s.phone ? 200 : 236} data={d.rev} />
        </Card>
        <Card tid="chart-hours" title={s.tx(L.ordersByHour)} style={{ height: s.phone ? 270 : 303, borderColor: st.focus === 'hours' ? C.accentBorder : C.border }}>
          <BarChart w={chartW} h={s.phone ? 200 : 236} data={d.hours} glow={st.bars || []} />
        </Card>
        <Card tid="chart-dishes" title={s.tx(L.topDishes)} style={{ minHeight: s.phone ? 0 : 303, borderColor: st.focus === 'dishes' ? C.accentBorder : C.border }}>
          <Dishes rows={d.dishes} focus={st.dish} />
        </Card>
        <Card tid="chart-heat" title={s.tx(L.peakHours)} style={{ minHeight: s.phone ? 0 : 303, borderColor: st.focus === 'heat' ? C.accentBorder : C.border }}>
          <Heatmap m={d.heat} tip={st.tip} glow={st.focus === 'heat'} />
        </Card>
      </div>
    </>
  );
}

// ---------------- Charts ----------------
function monotonePath(pts) {
  const n = pts.length;
  if (n < 2) return '';
  const dx = [], dy = [], m = [];
  for (let i = 0; i < n - 1; i++) { dx[i] = pts[i + 1][0] - pts[i][0]; dy[i] = pts[i + 1][1] - pts[i][1]; m[i] = dy[i] / dx[i]; }
  const t = [m[0]];
  for (let i = 1; i < n - 1; i++) t[i] = m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2;
  t[n - 1] = m[n - 2];
  for (let i = 0; i < n - 1; i++) {
    if (m[i] === 0) { t[i] = 0; t[i + 1] = 0; continue; }
    const a = t[i] / m[i], b = t[i + 1] / m[i], h = a * a + b * b;
    if (h > 9) { const k = 3 / Math.sqrt(h); t[i] = k * a * m[i]; t[i + 1] = k * b * m[i]; }
  }
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < n - 1; i++) {
    const h = dx[i] / 3;
    d += ` C${pts[i][0] + h},${pts[i][1] + t[i] * h} ${pts[i + 1][0] - h},${pts[i + 1][1] - t[i + 1] * h} ${pts[i + 1][0]},${pts[i + 1][1]}`;
  }
  return d;
}

function Axis({ w, h, ticks, L0 = 30, B = 20 }) {
  const max = ticks[ticks.length - 1];
  return ticks.map((t) => {
    const y = h - B - (t / max) * (h - B - 8);
    return (
      <g key={t}>
        <line x1={L0} x2={w} y1={y} y2={y} stroke="rgba(90,85,80,.22)" strokeWidth="1" />
        <text x={L0 - 6} y={y + 3} fontSize="9" fill={C.muted} textAnchor="end" fontFamily={F.ui}>{t}</text>
      </g>
    );
  });
}

function LineChart({ w, h, data }) {
  const s = useStage();
  const L0 = 34, B = 20, max = data.ticks[data.ticks.length - 1];
  const n = data.x.length;
  const xs = (i) => (n === 1 ? (L0 + w) / 2 : L0 + 10 + (i * (w - L0 - 20)) / (n - 1));
  const ys = (v) => h - B - (v / max) * (h - B - 8);
  const pts = data.y.map((v, i) => [xs(i), ys(v)]);
  return (
    <svg dir="ltr" width={w} height={h} style={{ display: 'block' }}>
      <Axis w={w} h={h} ticks={data.ticks} L0={L0} B={B} />
      {n > 1 ? <path d={monotonePath(pts)} fill="none" stroke={CR} strokeWidth="1.5" /> : <circle cx={pts[0][0]} cy={pts[0][1]} r="3.5" fill="#fff" stroke={CR} strokeWidth="1.5" />}
      {pts.map(([x, y], i) => <circle key={i} ref={s.target(`pt-${i}`)} cx={x} cy={y} r="1" fill="transparent" />)}
      {data.x.map((lab, i) => <text key={lab} x={xs(i)} y={h - 4} fontSize="9" fill={C.muted} textAnchor="middle" fontFamily={F.ui}>{lab}</text>)}
    </svg>
  );
}

function BarChart({ w, h, data, glow }) {
  const s = useStage();
  const L0 = 30, B = 20, max = data.ticks[data.ticks.length - 1];
  const slot = (w - L0 - 4) / 16;
  return (
    <svg dir="ltr" width={w} height={h} style={{ display: 'block', overflow: 'visible' }}>
      <Axis w={w} h={h} ticks={data.ticks} L0={L0} B={B} />
      {data.v.map((v, i) => {
        const bh = (v / max) * (h - B - 8);
        const x = L0 + 4 + i * slot + slot * 0.12;
        const on = glow.includes(HOURS[i]);
        return (
          <g key={i}>
            <rect ref={s.target(`bar-${HOURS[i]}`)} x={x} y={h - B - bh} width={slot * 0.76} height={Math.max(bh, 0.01)} fill={CR} opacity={glow.length && !on ? 0.45 : 1} />
            {on && <rect x={x - 2} y={h - B - bh - 2} width={slot * 0.76 + 4} height={bh + 2} fill="none" stroke={C.ink} strokeWidth="1.2" />}
            <text x={x + slot * 0.38} y={h - 5} fontSize="9" fill={C.muted} textAnchor="middle" fontFamily={F.ui}>{HOURS[i]}</text>
          </g>
        );
      })}
    </svg>
  );
}

function Dishes({ rows, focus }) {
  const s = useStage();
  const max = rows[0][1];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {rows.map(([name, n], i) => (
        <div key={name} ref={s.target(`dish-${i}`)} style={{ display: 'flex', alignItems: 'center', gap: 10, height: 28, padding: '0 4px', margin: '0 -4px', borderRadius: 2, background: focus === i ? C.tint : 'transparent' }}>
          <span style={{ width: 12, fontSize: 10, color: C.muted, fontFamily: F.ui }}>{i + 1}</span>
          <span dir="ltr" style={{ flex: s.phone ? '0 0 120px' : '0 0 150px', fontSize: 12, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', textAlign: s.ar ? 'right' : 'left' }}>{name}</span>
          <span style={{ flex: 1, height: 4, background: 'rgba(192,57,43,0.08)', borderRadius: 2, overflow: 'hidden' }}>
            <span style={{ display: 'block', height: '100%', width: `${(n / max) * 100}%`, background: CR, borderRadius: 2 }} />
          </span>
          <span dir="ltr" style={{ width: 34, textAlign: 'end', fontSize: 10, color: C.muted, fontFamily: F.ui }}>×{n}</span>
        </div>
      ))}
    </div>
  );
}

function Heatmap({ m, tip, glow }) {
  const s = useStage();
  const max = Math.max(1, ...m.flat());
  const cw = s.phone ? 15 : 22, gap = 2, lw = s.ar ? 42 : 34;
  return (
    <div dir="ltr" style={{ position: 'relative', display: 'inline-block' }}>
      <div style={{ display: 'flex', marginLeft: lw, marginBottom: 4 }}>
        {HOURS.map((hr) => <span key={hr} style={{ width: cw, marginRight: gap, fontSize: 8, color: C.ink2, textAlign: 'center', fontFamily: F.ui }}>{hr}</span>)}
      </div>
      {m.map((row, r) => (
        <div key={r} style={{ display: 'flex', alignItems: 'center', marginBottom: gap }}>
          <span style={{ width: lw, ...caps(s.ar, 8), fontSize: s.ar ? 9 : 8, color: C.muted, whiteSpace: 'nowrap' }}>{s.tx(DAY_LABELS[r])}</span>
          {row.map((v, c) => {
            const isTip = r === 5 && HOURS[c] === 20;
            return (
              <span
                key={c}
                ref={isTip ? s.target('heat-fri-20') : undefined}
                style={{ width: cw, height: 15, marginRight: gap, borderRadius: 2, background: v ? `rgba(192,57,43,${0.25 + 0.75 * (v / max)})` : '#fff', border: v ? 'none' : `1px solid ${C.border}`, boxSizing: 'border-box', outline: isTip && glow ? `1.5px solid ${C.ink}` : 'none', outlineOffset: 1 }}
              />
            );
          })}
        </div>
      ))}
      {tip > 0 && (
        <div style={{ position: 'absolute', left: lw + (s.phone ? 7 : 12) * (cw + gap) + 4, top: 4 + 15 + 6 * 17 + 14, padding: '3px 7px', background: '#fff', border: '1px solid #767676', fontSize: 11, fontFamily: F.ui, color: '#222', whiteSpace: 'nowrap', boxShadow: '1px 1px 3px rgba(0,0,0,.2)', opacity: tip }}>
          {s.tx(L.cellTitle)}
        </div>
      )}
    </div>
  );
}

/** "Revenue — 2026-11-03 → 2026-12-02" with the dates kept left-to-right inside Arabic text. */
function RangeTitle({ text }) {
  const [a, b] = text.split(' — ');
  return <>{a} — <span dir="ltr" style={{ unicodeBidi: 'isolate' }}>{b}</span></>;
}
