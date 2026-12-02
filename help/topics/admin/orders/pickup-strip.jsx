// admin.orders.pickup-strip — The Pickup · Curbside · Delivery strip above the tables.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { C101_LIVE, LiveBill, LiveFloor, OrdersScreen, PanelNote, PickupStrip } from './screens.jsx';
import { L } from './labels.js';

export default function PickupStripTopic() {
  const s = useStage();
  const done = s.after(3, 14);
  const cards = [
    { n: 'C-101', type: L.curbside, plate: '12345 AB', car: 'White SUV', name: 'Guest A. Salmi', owing: '6.510', paid: done, ready: done },
    { n: '#3921', type: L.takeaway, paid: true, ready: false },
    { n: '#3923', type: L.delivery, owing: '4.830', paid: false, ready: true },
  ];
  const selected = s.after(4, 16) ? 'C-101' : null;
  const focus = s.after(1, 0) && !s.after(4, 0) ? 'C-101' : null;
  const panel = selected
    ? <LiveBill table="C-101" plate="12345 AB" outstanding="0.000" order={C101_LIVE} back={s.phone ? L.floor : null} />
    : <PanelNote>{s.tx(L.selectTable)}</PanelNote>;
  return (
    <>
      <OrdersScreen
        tab="live"
        phoneDetail={!!selected}
        floor={<LiveFloor strip={<PickupStrip cards={cards} selected={selected} focus={focus} />} />}
        panel={panel}
      />
      <Finger
        moves={[
          [0, 30, 'strip', false],
          [1, 14, 'pick-C-101', false],
          [2, 14, 'pick-C-101-status', false],
          [3, 12, 'pick-C-101-status', false],
          [4, 14, 'pick-C-101'],
          [4, 30, 'outstanding', false],
        ]}
      />
    </>
  );
}
