// waiter.ordering.serve — Orders tab: dishes ready at the pass; serve a line, then Deliver.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { W } from '../common/labels.js';
import { TablesGrid } from '../common/screens.jsx';
import { TABLES } from '../common/data.js';
import { WShell, WToast } from '../common/shell.jsx';
import { OrdersTab } from './screens.jsx';

const T3 = { n: 'T-3', kot: 'KOT-TA-0002', no: '#261202-4F1A2C', when: '2 Dec, 08:45 pm', lines: [{ qty: 1, name: 'Slow-Cooked Lamb Shuwa' }, { qty: 1, name: 'Saffron Chicken Machboos' }] };
const T2 = { n: 'T-2', kot: 'KOT-TA-0003', no: '#261202-9D20E7', when: '2 Dec, 08:47 pm', lines: [{ qty: 2, name: 'Saffron Karak' }, { qty: 1, name: 'Saffron Milk Cake' }] };
const T1 = { n: 'T-1', kot: 'KOT-TA-0001', no: '#261108-7BCCDB', when: '8 Nov, 02:15 am', lines: [{ qty: 1, name: 'Spanish Latte' }] };

export default function Serve() {
  const s = useStage();
  const onOrders = s.after(0, 22);
  const t3 = { ...T3, lines: T3.lines.map((l, i) => (i === 0 && s.after(2, 18) ? { ...l, served: true } : l)) };
  const gone = s.prog(3, 20, 12);
  const cards = [
    ...(s.after(3, 34) ? [] : [{ o: t3, fade: 1 - gone, pressed: s.after(3, 12) && !s.after(3, 20) }]),
    { o: T2 },
    { o: T1 },
  ];
  return (
    <>
      {onOrders ? (
        <OrdersTab cards={cards} badge={s.after(3, 34) ? 2 : 3} glowNav={s.step === 4 ? 'orders' : null} />
      ) : (
        <WShell tab="tables" badge={3}>
          <TablesGrid tables={TABLES} />
        </WShell>
      )}
      <WToast show={s.after(4, 20) ? 1 - s.prog(4, 20, 10) : s.prog(3, 24, 10)}>{s.tx(W.delivered)}</WToast>
      <Finger
        moves={[
          [0, 20, 'wnav-orders'],
          [1, 16, 'ready-T-3', false],
          [2, 16, 'line-T-3-0'],
          [3, 14, 'deliver-T-3'],
          [4, 16, 'wnav-orders', false],
        ]}
      />
    </>
  );
}
