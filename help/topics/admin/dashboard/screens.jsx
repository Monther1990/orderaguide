// Re-created Dashboard (route "/"), Saffron Table UAT demo data. Charts are plain SVG.
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { Btn, C, F, Rial, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { S } from '../../../ui/strings.js';
import { L } from './labels.js';

const RED = '#C0392B';

// Invented staff names only (privacy): Maha Al Farsi = the owner used across the help screens.
const ONE_DAY = {
  rev: '29.610', orders: '3', avg: '14.805', cancelled: '0',
  perf: { name: S.user, role: L.owner, rev: '29.610', orders: '3' },
  days: [{ d: '12-02', v: 29.61 }], yTicks: [0, 8, 16, 24, 32],
  hours: { 8: 3 }, hTicks: [0, 1, 2, 3, 4],
};
export const DASH = {
  today: { ...ONE_DAY, label: L.today, revTitle: L.revLastDay },
  '7': { ...ONE_DAY, label: L.days7, revTitle: L.revLast7 },
  '30': {
    label: L.days30, revTitle: L.revLast30,
    rev: '5418.457', orders: '328', avg: '16.621', cancelled: '1',
    perf: { name: { en: 'Said Al Amri', ar: 'سعيد العامري' }, role: L.employee, rev: '1593.425', orders: '100', service: '4.50★' },
    days: [
      { d: '11-03', v: 845 }, { d: '11-04', v: 990 }, { d: '11-05', v: 1310.57 }, { d: '11-06', v: 1135 },
      { d: '11-07', v: 1103.777 }, { d: '11-08', v: 4.5 }, { d: '12-02', v: 29.61 },
    ],
    yTicks: [0, 350, 700, 1050, 1400],
    hours: { 8: 3, 12: 12, 13: 39, 14: 29, 15: 14, 16: 7, 17: 23, 18: 26, 19: 31, 20: 52, 21: 49, 22: 39, 23: 4 },
    hTicks: [0, 15, 30, 45, 60],
  },
};
const HOURS = Array.from({ length: 16 }, (_, i) => i + 8);

/**
 * The whole Dashboard.
 * period: 'today' | '7' | '30' · focus: 'revenue' | 'orders' | 'avg' | 'cancelled' | 'top' | 'rev-chart' | 'hours-chart'
 * hoverRev: index of the revenue point with a tooltip · hoverBar: hour with a tooltip · emph: [fromHour, toHour]
 * draw: 0→1 chart draw-in · pressed: id of a period button being pressed
 */
export function DashboardPage({ period = 'today', focus, hoverRev = null, hoverBar = null, emph = null, draw = 1, scroll = 0, menuOpen = 0, pressed, linkFocus }) {
  const s = useStage();
  const d = DASH[period];
  const ring = (id) => (focus === id ? { borderColor: C.accentBorder, boxShadow: `0 0 0 3px ${C.tint}` } : {});
  const card = { background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4 };
  const gap = s.phone ? 12 : 15;
  const chartW = s.phone ? 358 - 36 : 472 - 48;
  const chartH = s.phone ? 200 : 218;
  const periods = [
    { id: 'today', label: L.today },
    { id: '7', label: L.days7 },
    { id: '30', label: L.days30 },
  ];
  const kpis = [
    { id: 'revenue', label: <>{s.tx(L.revenue)} (<Rial size={11} />)</>, v: d.rev },
    { id: 'orders', label: s.tx(L.orders), v: d.orders },
    { id: 'avg', label: s.tx(L.avgOrder), v: d.avg },
    { id: 'cancelled', label: s.tx(L.cancelled), v: d.cancelled },
  ];
  const stat = (v, label) => (
    <div style={{ textAlign: s.phone ? 'start' : 'end' }}>
      <div style={{ fontFamily: F.ui, fontSize: 20, fontWeight: 600, lineHeight: 1.2 }} dir="ltr">{v}</div>
      <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 4 }}>{label}</div>
    </div>
  );
  return (
    <AdminShell active="dashboard" title={null} scroll={scroll} menuOpen={menuOpen}>
      {/* Title + period buttons (phone: buttons wrap under the title) */}
      <div style={{ display: 'flex', flexDirection: s.phone ? 'column' : 'row', alignItems: s.phone ? 'flex-start' : 'center', gap: s.phone ? 10 : 12, marginBottom: s.phone ? 22 : 24 }}>
        <h1 style={{ margin: 0, flex: 1, ...display(s.ar, s.phone ? 30 : 32) }}>{s.tx(L.dashboard)}</h1>
        <div style={{ display: 'flex', gap: 7 }}>
          {periods.map((p) => (
            <Btn key={p.id} kind="tab" active={p.id === period} tid={`period-${p.id}`} pressed={pressed === p.id} style={s.phone ? { height: 40, padding: '0 14px' } : undefined}>
              {s.tx(p.label)}
            </Btn>
          ))}
        </div>
      </div>

      {/* KPI cards */}
      <div style={{ display: 'grid', gridTemplateColumns: s.phone ? '1fr' : 'repeat(4, 1fr)', gap, marginBottom: s.phone ? 24 : 22 }}>
        {kpis.map((k) => (
          <div key={k.id} ref={s.target(`kpi-${k.id}`)} style={{ ...card, ...ring(k.id), height: s.phone ? 112 : 108, padding: s.phone ? '26px 24px' : '24px 26px', boxSizing: 'border-box' }}>
            <div style={{ ...caps(s.ar), color: C.muted, display: 'flex', alignItems: 'center' }}>{k.label}</div>
            <div dir="ltr" style={{ fontFamily: F.ui, fontSize: 32, fontWeight: 600, marginTop: 12, lineHeight: 1.1, textAlign: s.ar ? 'right' : 'left' }}>{k.v}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: s.phone ? '1fr' : '1fr 1fr', gap, marginBottom: s.phone ? 24 : 22 }}>
        <div ref={s.target('chart-rev')} style={{ ...card, ...ring('rev-chart'), padding: s.phone ? '20px 18px 14px' : '22px 24px 14px' }}>
          <div style={{ ...caps(s.ar), color: C.muted, marginBottom: 12 }}>{s.tx(d.revTitle)}</div>
          <RevenueChart d={d} w={chartW} h={chartH} draw={draw} hover={hoverRev} />
        </div>
        <div ref={s.target('chart-hours')} style={{ ...card, ...ring('hours-chart'), padding: s.phone ? '20px 18px 14px' : '22px 24px 14px' }}>
          <div style={{ ...caps(s.ar), color: C.muted, marginBottom: 12 }}>{s.tx(L.ordersByHour)} · {s.tx(d.label)}</div>
          <HoursChart d={d} w={chartW} h={chartH} draw={draw} hover={hoverBar} emph={emph} />
        </div>
      </div>

      {/* Top performer */}
      <div
        ref={s.target('top-card')}
        style={{
          ...card, ...ring('top'), borderInlineStart: `3px solid ${C.accentSoft}`, padding: s.phone ? '20px 20px' : '20px 26px',
          display: 'flex', flexDirection: s.phone ? 'column' : 'row', alignItems: s.phone ? 'flex-start' : 'center', gap: s.phone ? 16 : 20,
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(L.topPerformer)} · {s.tx(d.label)}</div>
          <div style={{ fontFamily: s.ar ? F.ar : F.ui, fontSize: s.ar ? 21 : 24, fontWeight: 400, margin: '8px 0 6px' }}>{s.tx(d.perf.name)}</div>
          <div style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(d.perf.role)}</div>
        </div>
        <div style={{ display: 'flex', gap: 22, alignSelf: s.phone ? 'stretch' : 'auto' }}>
          {stat(d.perf.rev, s.tx(L.revenue))}
          {stat(d.perf.orders, s.tx(L.orders))}
          {d.perf.service && stat(d.perf.service, s.tx(L.service))}
        </div>
      </div>
      <div style={{ ...caps(s.ar), color: C.muted, marginTop: 16, lineHeight: 1.7 }}>
        {s.tx(L.seeMore)}{' '}
        <span ref={s.target('link-team')} style={{ color: C.accentSoft, textDecoration: linkFocus === 'team' ? 'underline' : 'none' }}>{s.tx(L.teamPerformance)}</span>{' '}
        {s.tx(L.and)}{s.ar ? '' : ' '}
        <span ref={s.target('link-analytics')} style={{ color: C.accentSoft, textDecoration: linkFocus === 'analytics' ? 'underline' : 'none' }}>{s.tx(L.analytics)}</span>.
      </div>
    </AdminShell>
  );
}

// ---------------- Charts (plain SVG, always left-to-right like the live charts) ----------------
const M = { l: 40, r: 10, t: 10, b: 26 };
const axisText = { fontFamily: F.ui, fontSize: 10, fill: C.muted };

function Grid({ w, h, ticks }) {
  const ph = h - M.t - M.b;
  const max = ticks[ticks.length - 1];
  return ticks.map((t) => {
    const y = M.t + ph - (t / max) * ph;
    return (
      <g key={t}>
        <line x1={M.l} x2={w - M.r} y1={y} y2={y} stroke={t === 0 ? 'rgba(10,8,5,0.3)' : 'rgba(10,8,5,0.09)'} />
        <text x={M.l - 10} y={y + 3} textAnchor="end" style={axisText}>{t}</text>
      </g>
    );
  });
}

function Tooltip({ x, y, w, title, line }) {
  const boxW = 104;
  const left = Math.min(x + 12, w - boxW - 4);
  return (
    <div style={{ position: 'absolute', left, top: y, width: boxW, boxSizing: 'border-box', padding: '8px 10px', background: '#fff', border: '1px solid rgba(10,8,5,0.24)', borderRadius: 4, fontFamily: F.ui, fontSize: 11, lineHeight: 1.6, boxShadow: '0 6px 16px -10px rgba(10,8,5,.4)' }}>
      <div style={{ color: C.ink }}>{title}</div>
      <div style={{ color: RED, whiteSpace: 'nowrap' }}>{line}</div>
    </div>
  );
}

/** Monotone cubic path (same shape family as the live chart's smooth line). */
function smoothPath(p) {
  if (p.length < 2) return '';
  const n = p.length;
  const m = [];
  for (let i = 0; i < n - 1; i++) m.push((p[i + 1].y - p[i].y) / (p[i + 1].x - p[i].x));
  const t = [m[0]];
  for (let i = 1; i < n - 1; i++) {
    const a = m[i - 1];
    const b = m[i];
    t.push(a * b <= 0 ? 0 : (Math.sign(a) + Math.sign(b)) * Math.min(Math.abs(a), Math.abs(b), 0.5 * Math.abs((a + b) / 2)));
  }
  t.push(m[n - 2]);
  let d = `M${p[0].x},${p[0].y}`;
  for (let i = 0; i < n - 1; i++) {
    const dx = (p[i + 1].x - p[i].x) / 3;
    d += ` C${p[i].x + dx},${p[i].y + dx * t[i]} ${p[i + 1].x - dx},${p[i + 1].y - dx * t[i + 1]} ${p[i + 1].x},${p[i + 1].y}`;
  }
  return d;
}

function RevenueChart({ d, w, h, draw, hover }) {
  const s = useStage();
  const pw = w - M.l - M.r;
  const ph = h - M.t - M.b;
  const max = d.yTicks[d.yTicks.length - 1];
  const one = d.days.length === 1;
  const pts = d.days.map((p, i) => ({
    x: one ? M.l + pw / 2 : M.l + (i / (d.days.length - 1)) * pw,
    y: M.t + ph - (p.v / max) * ph,
    ...p,
  }));
  const hp = hover != null ? pts[hover] : null;
  return (
    <div dir="ltr" style={{ position: 'relative', width: w, height: h }}>
      <svg width={w} height={h} style={{ display: 'block', overflow: 'visible' }}>
        <Grid w={w} h={h} ticks={d.yTicks} />
        {pts.map((p) => (
          <text key={p.d} x={p.x} y={h - 8} textAnchor="middle" style={axisText}>{p.d}</text>
        ))}
        {hp && <line x1={hp.x} x2={hp.x} y1={M.t} y2={M.t + ph} stroke="rgba(10,8,5,0.6)" />}
        {one ? (
          <circle cx={pts[0].x} cy={pts[0].y} r={3} fill="#fff" stroke={RED} strokeWidth={1.5} opacity={draw} />
        ) : (
          <path d={smoothPath(pts)} fill="none" stroke={RED} strokeWidth={1.5} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
        )}
        {hp && <circle cx={hp.x} cy={hp.y} r={3.5} fill={RED} stroke="#fff" strokeWidth={1.5} />}
        {pts.map((p, i) => (
          <rect key={`t${i}`} ref={s.target(`rev-pt-${i}`)} x={p.x - 3} y={p.y - 3} width={6} height={6} fill="transparent" />
        ))}
      </svg>
      {hp && <Tooltip x={hp.x} y={hp.y + 28} w={w} title={hp.d} line={`${s.tx(L.tipRevenue)} : ${hp.v}`} />}
    </div>
  );
}

function HoursChart({ d, w, h, draw, hover, emph }) {
  const s = useStage();
  const pw = w - M.l - M.r;
  const ph = h - M.t - M.b;
  const max = d.hTicks[d.hTicks.length - 1];
  const band = pw / HOURS.length;
  const bw = band * 0.72;
  const inEmph = (hr) => emph && hr >= emph[0] && hr <= emph[1];
  const emphHasBars = emph && HOURS.some((hr) => inEmph(hr) && d.hours[hr]);
  const hv = hover != null ? { hr: hover, v: d.hours[hover] || 0 } : null;
  const hx = hv ? M.l + (hv.hr - 8) * band + band / 2 : 0;
  return (
    <div dir="ltr" style={{ position: 'relative', width: w, height: h }}>
      <svg width={w} height={h} style={{ display: 'block', overflow: 'visible' }}>
        {emph && (
          <rect x={M.l + (emph[0] - 8) * band} y={M.t} width={(emph[1] - emph[0] + 1) * band} height={ph} fill={C.tint} stroke={C.accentBorder} strokeDasharray="3 3" />
        )}
        <Grid w={w} h={h} ticks={d.hTicks} />
        {HOURS.map((hr, i) => {
          const v = d.hours[hr] || 0;
          const bh = (v / max) * ph * draw;
          const x = M.l + i * band + (band - bw) / 2;
          return (
            <g key={hr}>
              <rect ref={s.target(`band-${hr}`)} x={M.l + i * band} y={M.t} width={band} height={ph} fill="transparent" />
              {v > 0 && (
                <rect ref={s.target(`bar-${hr}`)} x={x} y={M.t + ph - bh} width={bw} height={Math.max(bh, 0.01)} fill={RED} opacity={emphHasBars && !inEmph(hr) ? 0.3 : 1} />
              )}
              <text x={M.l + i * band + band / 2} y={h - 8} textAnchor="middle" style={axisText}>{hr}</text>
            </g>
          );
        })}
      </svg>
      {hv && <Tooltip x={hx + band / 2} y={M.t + ph - (hv.v / max) * ph + 6} w={w} title={String(hv.hr)} line={`${s.tx(L.tipOrders)} : ${hv.v}`} />}
    </div>
  );
}
