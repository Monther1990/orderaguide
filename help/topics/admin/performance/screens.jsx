// Re-created Team performance screen (/performance, Saffron Table UAT demo data).
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { Btn, C, F, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { L } from './labels.js';

const muted = (s, size = 11) => ({ ...caps(s.ar, size), color: C.muted });
const num = (size) => ({ fontFamily: F.ui, fontWeight: 600, fontSize: size, unicodeBidi: 'isolate' });

const ROWS = {
  30: [
    ['Maha Al Farsi', 'e', 102, '1682.087', '16.491', 4.8, 408, '9.6'],
    ['Salim Al Rawahi', 'e', 100, '1593.425', '15.934', 4.5, 370, '9.4'],
    ['Omar Al Balushi', 'e', 50, '987.492', '19.750', 4.0, 218, '9.7'],
    ['Monther Alsadrani', 'o', 3, '29.610', '14.805', null, 0, null],
    ['ALMUNDHAR AL SADRANI', 'o', 1, '0.000', '0.000', null, 0, null],
  ],
  7: [['Monther Alsadrani', 'o', 3, '29.610', '14.805', null, 0, null]],
};

export function PerformancePage({ range = '30', scroll = 0, menuOpen = 0, pressed, children }) {
  const s = useStage();
  const btns = (
    <div style={{ display: 'flex', gap: 8 }}>
      {[['7', L.days7], ['30', L.days30]].map(([id, lab]) => (
        <Btn key={id} kind="tab" active={range === id} tid={`days-${id}`} pressed={pressed === id}>{s.tx(lab)}</Btn>
      ))}
    </div>
  );
  return (
    <AdminShell active="performance" scroll={scroll} menuOpen={menuOpen}>
      <div style={{ display: 'flex', alignItems: 'flex-start', flexDirection: s.phone ? 'column' : 'row', gap: 14, marginBottom: 22 }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: 0, ...display(s.ar, s.phone ? 30 : 32) }}>{s.tx(L.title)}</h1>
          <div style={{ ...muted(s, 10), marginTop: 6 }}>{s.tx(range === '7' ? L.sub7 : L.sub30)}</div>
        </div>
        {btns}
      </div>
      {children}
    </AdminShell>
  );
}

function Stars({ rating, tid }) {
  const s = useStage();
  if (rating == null) return <span style={{ color: C.muted }}>—</span>;
  const full = Math.round(rating);
  return (
    <span ref={s.target(tid)} dir="ltr" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
      <span style={{ fontSize: 14, letterSpacing: 1 }}>
        {[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ color: i < full ? C.accent : 'rgba(10,8,5,.2)' }}>★</span>)}
      </span>
      <span style={{ fontSize: 11, color: C.muted, fontFamily: F.ui }}>{rating.toFixed(2)}</span>
    </span>
  );
}

/** st = { range, focusRow, focusCol, tableX } */
export function PerformanceTable({ st }) {
  const s = useStage();
  const rows = ROWS[st.range || '30'];
  const maxRev = Number(ROWS[30][0][3]);
  const W = s.phone ? [34, 128, 70, 98, 80, 150, 92, 100] : [34, 0, 80, 104, 90, 150, 92, 104];
  const heads = [null, L.colMember, L.colOrders, L.colRevenue, L.colAvgOrder, L.colService, L.colDelivered, L.colAvgDelivery];
  const cell = (i, c, extra) => (
    <div key={i} style={{ flex: W[i] ? `0 0 ${W[i]}px` : 1, minWidth: 0, padding: '0 6px', textAlign: i > 1 ? 'end' : 'start', ...extra }}>{c}</div>
  );
  const hi = (col) => (st.focusCol === col ? { background: C.tint, alignSelf: 'stretch', display: 'flex', alignItems: 'center', justifyContent: 'flex-end' } : {});
  return (
    <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, overflow: 'hidden' }}>
      <div style={{ width: s.phone ? 776 : undefined, transform: `translateX(${(st.tableX || 0) * (s.ar ? 1 : -1)}px)` }}>
        <div style={{ display: 'flex', alignItems: 'center', minHeight: 40, padding: '0 12px', borderBottom: `1px solid ${C.border}` }}>
          {heads.map((h, i) => cell(i, h && <span style={muted(s, 10)}>{s.tx(h)}</span>))}
        </div>
        {rows.map((r, i) => {
          const [name, role, orders, rev, avg, rating, deliv, avgDel] = r;
          const barW = Math.max(3, (Number(rev) / maxRev) * (s.phone ? 84 : 225));
          return (
            <div key={name} ref={s.target(`row-${i}`)} style={{ display: 'flex', alignItems: 'center', minHeight: 73, padding: '0 12px', borderBottom: i < rows.length - 1 ? `1px solid ${C.border}` : 'none', background: st.focusRow === i ? C.tint : 'transparent' }}>
              {cell(0, <span style={{ ...num(11), color: i === 0 ? C.accentSoft : C.muted }}>{i + 1}</span>)}
              {cell(1, (
                <div style={{ lineHeight: 1.4 }}>
                  <div style={{ fontSize: 13 }}>{name}</div>
                  <div style={muted(s, 10)}>{s.tx(role === 'o' ? L.owner : L.employee)}</div>
                  <div ref={s.target(`bar-${i}`)} style={{ width: barW, height: 3, borderRadius: 2, background: C.accent, marginTop: 5 }} />
                </div>
              ))}
              {cell(2, <b ref={s.target(`orders-${i}`)} dir="ltr" style={num(15)}>{orders}</b>, hi('orders'))}
              {cell(3, <b ref={s.target(`rev-${i}`)} dir="ltr" style={num(15)}>{rev}</b>, hi('rev'))}
              {cell(4, <b ref={s.target(`avg-${i}`)} dir="ltr" style={{ ...num(11), color: C.muted }}>{avg}</b>, hi('avg'))}
              {cell(5, <Stars rating={rating} tid={`stars-${i}`} />, hi('service'))}
              {cell(6, <b ref={s.target(`deliv-${i}`)} dir="ltr" style={num(15)}>{deliv}</b>, hi('deliv'))}
              {cell(7, avgDel ? <b ref={s.target(`avgdel-${i}`)} style={{ ...num(11), color: C.muted }}><span dir="ltr">{avgDel}</span> {s.ar ? s.tx(L.min) : s.tx(L.min).toUpperCase()}</b> : <span style={{ color: C.muted }}>—</span>, hi('avgdel'))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Footnote({ focus }) {
  const s = useStage();
  return (
    <div ref={s.target('footnote')} dir="auto" style={{ ...muted(s, 10), lineHeight: 1.6, maxWidth: 560, marginTop: 14, padding: '2px 4px', marginInline: -4, borderRadius: 2, background: focus ? C.tint : 'transparent' }}>
      {s.tx(L.footnote)}
    </div>
  );
}
