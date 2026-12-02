// admin.orders.live-floor — Reading the live floor: open, empty, bill requested, calling; Refresh.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { FLOOR, LiveFloor, OrdersScreen, PanelNote } from './screens.jsx';
import { L } from './labels.js';

export default function LiveFloorTopic() {
  const s = useStage();
  // Step 5: an example of the two "needs you" colours (states that exist in the live app).
  const tables = FLOOR.map((t) => {
    if (t.n === 'T-2' && s.after(4, 14)) return { ...t, st: 'bill' };
    if (t.n === 'T-1' && s.after(4, 42)) return { ...t, st: 'calling' };
    return t;
  });
  const focus = s.after(2, 0) && !s.after(3, 0) ? ['T-3'] : s.after(1, 0) && !s.after(2, 0) ? ['T-1', 'T-2'] : [];
  return (
    <>
      <OrdersScreen
        tab="live"
        refreshPressed={s.step === 5 && s.local >= 14 && s.local < 22}
        floor={<LiveFloor tables={tables} focus={focus} />}
        panel={<PanelNote>{s.tx(L.selectTable)}</PanelNote>}
      />
      <Finger
        moves={[
          [0, 30, 'tab-live', false],
          [1, 14, 'table-T-1', false],
          [1, 40, 'table-T-2', false],
          [2, 14, 'table-T-3', false],
          [3, 14, 'active-count', false],
          [4, 12, 'table-T-2', false],
          [4, 40, 'table-T-1', false],
          [5, 14, 'refresh'],
        ]}
      />
    </>
  );
}
