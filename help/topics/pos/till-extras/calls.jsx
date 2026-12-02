// pos.till-extras.calls — "Calls" badge → Floor calls drawer → "On my way" → "Resolve".
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from '../labels.js';
import { CallsDrawer, PosScreen, TABLES, pulse } from '../screens.jsx';

export default function Calls() {
  const s = useStage();
  const pressed = (st, f) => s.after(st, f) && !s.after(st, f + 6);
  const drawer = s.prog(1, 16, 14);
  const onWay = s.after(3, 16);
  const resolved = s.after(4, 16);
  const tables = TABLES.map((t) => (t.id === 'T-1' && !resolved ? { ...t, calling: 'waiter' } : t.id === 'T-2' ? { ...t, calling: 'bill' } : t));
  const calls = [
    { table: 'T-2', type: 'bill', ago: L.minAgo, status: 'pending' },
    { table: 'T-1', type: 'waiter', ago: L.now, status: resolved ? 'resolved' : onWay ? 'acknowledged' : 'pending', note: 'Extra napkins, please' },
  ];
  return (
    <>
      <PosScreen
        h={{ calls: resolved ? 1 : 2, glow: s.step === 0 ? 'h-calls' : null, pressed: pressed(1, 14) ? 'h-calls' : null }}
        floor={{ tables, glow: { 'tbl-T-1': pulse(s, 0, 30, 50), 'tbl-T-2': pulse(s, 0, 30, 50) } }}
        bill={{ mode: 'empty' }}
      >
        <CallsDrawer open={drawer} v={{ calls, pressed: pressed(3, 14) ? 'call-1-way' : pressed(4, 14) ? 'call-1-resolve' : null }} />
        <Toast show={onWay && !s.after(4, 10) ? 1 : 0}>{s.tx(L.acknowledgedToast)}</Toast>
      </PosScreen>
      <Finger
        moves={[
          [0, 30, 'tbl-T-1', false],
          [0, 60, 'h-calls', false],
          [1, 14, 'h-calls'],
          [2, 16, 'call-0', false],
          [2, 50, 'call-1', false],
          [3, 14, 'call-1-way'],
          [4, 14, 'call-1-resolve'],
        ]}
      />
    </>
  );
}
