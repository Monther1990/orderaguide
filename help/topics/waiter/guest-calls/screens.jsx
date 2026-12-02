// Calls tab of the Waiter app: guests calling the waiter or asking for the bill (from their phone).
import { C, F } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { W, fill } from '../common/labels.js';
import { Badge, Card, WBtn, WShell, lab, prose } from '../common/shell.jsx';

function Bell() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0" />
    </svg>
  );
}
function Receipt() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h4" />
    </svg>
  );
}

/** c: { n, type: 'waiter'|'bill', ago: {en,ar}, status: 'pending'|'ack'|'resolved' } */
export function CallCard({ c, i, pressed }) {
  const s = useStage();
  const bill = c.type === 'bill';
  const done = c.status === 'resolved';
  const tone = bill ? C.warning : C.accent;
  return (
    <Card edge={done ? C.border : tone} tid={`call-${i}`} style={{ padding: '8px 16px 12px', opacity: done ? 0.45 : 1 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <span style={{ width: 40, height: 40, flex: 'none', borderRadius: 2, display: 'grid', placeItems: 'center', background: done ? C.elevated : C.tint, color: done ? C.muted : tone }}>
          {bill ? <Receipt /> : <Bell />}
        </span>
        <div style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap', paddingTop: 4 }}>
          <span style={{ fontFamily: F.display, fontSize: 30, fontWeight: 400, lineHeight: 1 }}>{c.n}</span>
          <span style={{ ...lab(s.ar), color: C.muted }}>{s.tx(bill ? W.callTypeBill : W.callTypeWaiter)} · {s.tx(c.ago)}</span>
        </div>
        <Badge tone={c.status === 'pending' ? 'new' : c.status === 'ack' ? 'preparing' : 'ready'} style={{ marginTop: 6 }}>
          {s.tx(c.status === 'pending' ? W.callPending : c.status === 'ack' ? W.callOnWay : W.callResolved)}
        </Badge>
      </div>
      {!done && (
        <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
          {c.status === 'pending' && <WBtn kind="primary" tid={`onway-${i}`} flex={1} pressed={pressed === 'onway'}>{s.tx(W.onMyWay)}</WBtn>}
          <WBtn tid={`resolve-${i}`} flex={1} pressed={pressed === 'resolve'}>{s.tx(W.resolveCall)}</WBtn>
        </div>
      )}
    </Card>
  );
}

/** list: [{ c, i, pressed, fade }] — already in screen order. */
export function CallsTab({ list }) {
  const s = useStage();
  return (
    <WShell tab="calls">
      {list.length === 0 ? (
        <p style={{ textAlign: 'center', marginTop: 32, ...prose(s.ar, 20) }}>{s.tx(W.allQuiet)}</p>
      ) : (
        <div style={{ display: 'grid', gap: 12 }}>
          {list.map((x) => (
            <div key={x.i} style={{ opacity: x.fade ?? 1 }}>
              <CallCard c={x.c} i={x.i} pressed={x.pressed} />
            </div>
          ))}
        </div>
      )}
    </WShell>
  );
}

export const ago = (n) => (n === 0 ? W.agoNow : { en: fill(W.agoMinutes.en, { n }), ar: fill(W.agoMinutes.ar, { n }) });
