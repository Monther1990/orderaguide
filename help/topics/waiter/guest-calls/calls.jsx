// waiter.guest-calls.calls — a guest calls / asks for the bill: alert, table tag, Calls tab,
// On my way → Resolve.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { TABLES } from '../common/data.js';
import { W, fill } from '../common/labels.js';
import { TablesGrid } from '../common/screens.jsx';
import { WShell, WToast } from '../common/shell.jsx';
import { CallsTab, ago } from './screens.jsx';

const FLOOR = TABLES.map((t) =>
  t.n === 'T-2' ? { ...t, calling: true } : t.n === 'T-5' ? { n: 'T-5', total: 9.135, min: 55, pax: 3, bill: true } : t,
);

export default function Calls() {
  const s = useStage();
  const onCalls = s.after(2, 18);
  const st0 = s.after(5, 18) ? 'resolved' : s.after(4, 18) ? 'ack' : 'pending';
  const c0 = { n: 'T-2', type: 'waiter', ago: ago(0), status: st0 };
  const c1 = { n: 'T-5', type: 'bill', ago: ago(2), status: 'pending' };
  // A resolved call drops below the open ones.
  const moved = s.after(5, 30);
  const fade = s.after(5, 18) && !moved ? 1 - s.prog(5, 18, 12) : moved ? s.prog(5, 30, 10) : 1;
  const list = moved
    ? [{ c: c1, i: 1 }, { c: c0, i: 0, fade }]
    : [{ c: c0, i: 0, fade, pressed: s.after(4, 12) && !s.after(4, 18) ? 'onway' : s.after(5, 12) && !s.after(5, 18) ? 'resolve' : null }, { c: c1, i: 1 }];
  const alert = s.after(1, 60) ? 1 - s.prog(1, 60, 10) : s.prog(0, 30, 12);
  return (
    <>
      {onCalls ? (
        <CallsTab list={list} />
      ) : (
        <WShell tab="tables" navGlow={s.step === 2 ? 'calls' : null}>
          <TablesGrid tables={FLOOR} glow={{ 'T-2': s.step === 1 && !s.after(1, 40) ? 0.8 : 0, 'T-5': s.after(1, 40) && s.step === 1 ? 0.8 : 0 }} />
        </WShell>
      )}
      <WToast show={alert}>{fill(s.tx(W.tableCalling), { table: 'T-2' })}</WToast>
      <Finger
        moves={[
          [1, 16, 'tag-call-T-2', false],
          [1, 44, 'tag-bill-T-5', false],
          [2, 16, 'wnav-calls'],
          [3, 16, 'call-0', false],
          [3, 50, 'call-1', false],
          [4, 16, 'onway-0'],
          [5, 16, 'resolve-0'],
          [6, 16, 'call-1', false],
        ]}
      />
    </>
  );
}
