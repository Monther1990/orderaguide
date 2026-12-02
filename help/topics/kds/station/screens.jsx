// Station-level KDS screens: the shared shell/board from ../tickets/screens.jsx, plus the
// "Print only" print station view (re-created from the live app's code and strings).
import { C, F, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { L, fill } from './labels.js';

export { Board, KdsShell, KdsToast, TICKETS, Ticket, hold, pulse, ring } from '../tickets/screens.jsx';
import { ring } from '../tickets/screens.jsx';

const itemsText = (s, n) => (n === 1 ? s.tx(L.items_1) : n === 2 ? s.tx(L.items_2) : fill(s.tx(L.items_few), { n }));

function RowMeta({ r }) {
  const s = useStage();
  return (
    <span dir="auto" style={{ ...caps(s.ar), color: C.muted, [s.ar ? 'marginRight' : 'marginLeft']: 10, unicodeBidi: 'isolate' }}>
      {`${r.kot} · #${r.no} · ${itemsText(s, r.n)}`}
    </span>
  );
}

/**
 * Print station ("Print only" mode). st: { pending: [rows], printed: [rows], pressed: { id }, glow: { test, again } }
 * row: { id, table, kot, no, n, enter (0→1) }
 */
export function PrintStation({ st }) {
  const s = useStage();
  const g = st.glow || {};
  return (
    <div style={{ maxWidth: 720, margin: '0 auto' }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ ...display(s.ar, 24, 300) }}>{s.tx(L.printerStation)}</div>
        <div style={{ ...caps(s.ar), color: C.muted, margin: '4px 0 0', lineHeight: 1.6 }}>
          {s.tx(L.printerStationHint)}
          <span ref={s.target('ps-test')} style={{ color: C.accentSoft, textDecoration: 'underline', marginInlineStart: 8, ...ring(g.test, 2) }}>
            {s.tx(L.testPrint)}
          </span>
        </div>
      </div>
      {st.pending.length > 0 ? (
        st.pending.map((r, i) => (
          <div
            key={r.id}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 14, border: `1px solid ${C.warning}`,
              borderRadius: 2, marginBottom: 8, background: C.surface, opacity: r.enter ?? 1,
            }}
          >
            <div>
              <span style={{ fontFamily: F.ui, fontSize: 20, fontWeight: 600 }}>{r.table}</span>
              <RowMeta r={r} />
            </div>
            <span
              ref={s.target(`ps-print-${i}`)}
              style={{
                display: 'inline-flex', alignItems: 'center', minHeight: 40, padding: '0 18px', background: C.ink, color: C.base, borderRadius: 2,
                ...caps(s.ar), letterSpacing: s.ar ? 0 : '0.12em', transform: st.pressed?.id === r.id ? 'scale(0.96)' : undefined,
              }}
            >
              {s.tx(L.print)}
            </span>
          </div>
        ))
      ) : (
        <div style={{ fontFamily: s.ar ? F.ar : F.display, fontStyle: s.ar ? 'normal' : 'italic', color: C.muted, textAlign: 'center', margin: '32px 0', fontSize: s.ar ? 16 : 20 }}>
          {s.tx(st.printed.length ? L.allPrinted : L.waitingForOrders)}
        </div>
      )}
      {st.printed.length > 0 && (
        <>
          <div style={{ ...caps(s.ar), color: C.muted, margin: '24px 0 6px' }}>{s.tx(L.printedHeading)}</div>
          {st.printed.map((r, i) => (
            <div
              key={r.id}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 14px', borderBottom: `1px solid ${C.border}`, opacity: 0.55 + 0.45 * (i === 0 ? g.again || 0 : 0) }}
            >
              <div>
                <span style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 600 }}>{r.table}</span>
                <RowMeta r={r} />
              </div>
              <span
                ref={s.target(`ps-again-${i}`)}
                style={{ ...caps(s.ar), color: C.accentSoft, padding: '4px 8px', transform: st.pressed?.again === r.id ? 'scale(0.95)' : undefined }}
              >
                {s.tx(L.printAgain)}
              </span>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
