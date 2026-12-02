// waiter.collect.card — T-1 → Collect · 14.070 → Card → run the terminal → Collect → paid · card ✓.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { W } from '../common/labels.js';
import { WToast } from '../common/shell.jsx';
import { Floor, PaySheet, TableSheet } from './screens.jsx';

export default function Card() {
  const s = useStage();
  const paid = s.after(4, 20);
  const end = paid ? 1 - s.prog(4, 24, 18) : s.prog(1, 2, 20);
  return (
    <>
      <Floor />
      <TableSheet
        st={{
          open: s.prog(0, 46, 14), n: 'T-1', mode: 'open', pax: 4, end, paid: paid ? 'card' : null,
          pressed: s.after(1, 38) && !s.after(1, 44) ? 'collect' : null,
        }}
      />
      <PaySheet
        st={{
          open: paid ? 1 - s.prog(4, 20, 12) : s.prog(1, 44, 14), amount: 14.07, method: s.after(2, 18) ? 'card' : 'cash',
          pressed: s.after(4, 12) && !s.after(4, 20),
        }}
      />
      <WToast top={56} show={s.prog(4, 30, 10)}>{s.tx(W.paymentCollected)}</WToast>
      <Finger
        moves={[
          [0, 44, 'table-T-1'],
          [1, 38, 'collect-btn'],
          [2, 16, 'pay-card'],
          [3, 16, 'card-line', false],
          [4, 14, 'pay-collect'],
        ]}
      />
    </>
  );
}
