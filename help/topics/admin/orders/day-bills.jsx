// admin.orders.day-bills — Reading a day's bills: a curbside bill and a table with eight bills.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { BILL_C101, BILLS_T7, DayBills, DayFloor, NOV5_CARDS, OrdersScreen } from './screens.jsx';
import { L } from './labels.js';

export default function DayBillsTopic() {
  const s = useStage();
  const t7At = s.phone ? 28 : 30;
  const selected = s.after(3, t7At + 2) ? 'T-7' : s.after(0, 18) ? 'C-101' : null;
  // Phone: the bill replaces the cards; "← Tables" goes back before scrolling to T-7.
  const phoneDetail = selected === 'T-7' || (selected === 'C-101' && !s.after(3, 13));
  const floorScroll = s.phone ? s.prog(3, 13, 13) * 880 : s.prog(3, 0, 16) * 300;
  const focus = s.after(5, 30) ? 'tip' : s.after(5, 0) ? 'served' : s.after(4, 0) ? 'total' : s.after(2, 0) ? 'paid' : s.after(1, 0) ? 'head' : null;
  const panelScroll = s.prog(5, 0, 20) * (s.phone ? 860 : 830);
  const back = s.phone ? L.tablesBack : null;
  const panel = selected === 'T-7'
    ? <DayBills title="T-7" bills={BILLS_T7} total="161.655" focus={focus} scroll={panelScroll} back={back} />
    : selected === 'C-101'
      ? <DayBills title="C-101" plate="12345 AB" bills={[BILL_C101]} total="6.510" focus={focus} back={back} />
      : null;
  return (
    <>
      <OrdersScreen
        tab="day"
        phoneDetail={phoneDetail}
        floor={<DayFloor date="05/11/2026" summary={['38', '1310.570']} cards={NOV5_CARDS} selected={selected} scroll={floorScroll} />}
        panel={panel}
      />
      <Finger
        moves={[
          [0, 16, 'day-C-101'],
          [1, 14, 'bill-head', false],
          [2, 14, 'bill-paid', false],
          ...(s.phone ? [[3, 10, 'back-tables']] : []),
          [3, t7At, 'day-T-7'],
          [4, 14, 'day-total', false],
          [5, 26, 'bill-2-by', false],
          [5, 52, 'bill-2-tip', false],
        ]}
      />
    </>
  );
}
