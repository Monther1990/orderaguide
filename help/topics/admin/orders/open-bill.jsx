// admin.orders.open-bill — Tapping a table to read its bill; an empty table has none.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { EmptyTable, LiveBill, LiveFloor, OrdersScreen, PanelNote, T1_ORDER } from './screens.jsx';
import { L } from './labels.js';

export default function OpenBill() {
  const s = useStage();
  const t3At = s.phone ? 28 : 16;
  const selected = s.after(6, t3At) ? 'T-3' : s.after(1, 16) ? 'T-1' : null;
  const focus = s.after(6, 0) ? null : s.after(5, 0) ? 'session' : s.after(4, 0) ? 'items' : s.after(3, 0) ? 'head' : null;
  // Phone: the bill replaces the floor; "← Floor" goes back before tapping T-3.
  const phoneDetail = selected === 'T-1' ? !s.after(6, 12) : selected === 'T-3';
  const panel = selected === 'T-3' ? <EmptyTable n="T-3" />
    : selected === 'T-1' ? <LiveBill table="T-1" outstanding="14.070" order={T1_ORDER} focus={focus} back={s.phone ? L.floor : null} />
      : <PanelNote>{s.tx(L.selectTable)}</PanelNote>;
  return (
    <>
      <OrdersScreen tab="live" phoneDetail={phoneDetail} floor={<LiveFloor selected={selected} />} panel={panel} />
      <Finger
        moves={[
          [0, 30, 'table-T-1', false],
          [1, 14, 'table-T-1'],
          [2, 16, 'outstanding', false],
          [3, 14, 'order-head', false],
          [4, 14, 'order-items', false],
          [4, 44, 'order-totals', false],
          [5, 14, 'session-total', false],
          ...(s.phone ? [[6, 10, 'back-floor'], [6, 26, 'table-T-3']] : [[6, 14, 'table-T-3']]),
        ]}
      />
    </>
  );
}
