// waiter.collect.cash — T-1 → Collect · 14.070 → Cash → tendered 20 → change 5.930 → Collect →
// Payment complete → Free table.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { W } from '../common/labels.js';
import { WToast } from '../common/shell.jsx';
import { Floor, PaySheet, TableSheet } from './screens.jsx';

export default function Cash() {
  const s = useStage();
  const paid = s.after(4, 20);
  const freed = s.after(5, 56);
  const tendered = s.after(2, 34) ? '20' : s.after(2, 18) ? '2' : '';
  // Scroll the bill down to the Collect button; after payment, to "Payment complete".
  const end = paid ? s.prog(4, 22, 1) : s.prog(1, 4, 24);
  return (
    <>
      <Floor t1Free={freed} glow={{ 'T-1': s.after(6, 10) ? 0.8 : 0 }} />
      <TableSheet
        st={{
          open: freed ? 1 - s.prog(5, 56, 12) : s.prog(0, 46, 14), n: 'T-1', mode: 'open', pax: 4, end,
          paid: paid ? 'cash' : null, pressed: s.after(1, 64) && !s.after(1, 70) ? 'collect' : s.after(5, 48) && !s.after(5, 56) ? 'free' : null,
        }}
      />
      <PaySheet
        st={{
          open: paid ? 1 - s.prog(4, 20, 12) : s.prog(1, 72, 14), amount: 14.07, method: 'cash', tendered,
          pressedKey: s.after(2, 16) && !s.after(2, 22) ? '2' : s.after(2, 32) && !s.after(2, 38) ? '0' : null,
          glowChange: s.step === 3, pressed: s.after(4, 12) && !s.after(4, 20),
        }}
      />
      <WToast top={56} show={s.after(5, 30) ? 1 - s.prog(5, 30, 10) : s.prog(4, 26, 10)}>{s.tx(W.paymentCollected)}</WToast>
      <WToast show={s.after(6, 60) ? 1 - s.prog(6, 60, 10) : s.prog(5, 62, 10)}>{s.tx(W.tableFreed)}</WToast>
      <Finger
        moves={[
          [0, 44, 'table-T-1'],
          [1, 36, 'bill-totals', false],
          [1, 66, 'collect-btn'],
          [2, 16, 'key-2'],
          [2, 32, 'key-0'],
          [3, 16, 'change-box', false],
          [4, 14, 'pay-collect'],
          [5, 16, 'pay-complete', false],
          [5, 50, 'free-table'],
          [6, 16, 'table-T-1', false],
        ]}
      />
    </>
  );
}
