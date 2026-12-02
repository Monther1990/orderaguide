// pos.till-payment.split — tick one guest's dish → "Split bill" → 2 ways → each part Cash / Card.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from '../labels.js';
import { PosScreen, SplitSheet, T1_LINES, pulse } from '../screens.jsx';

export default function Split() {
  const s = useStage();
  const pressed = (st, f) => s.after(st, f) && !s.after(st, f + 6);
  const ticked = s.after(0, 32) && !s.after(4, 22) ? [0] : [];
  const sheet = s.after(4, 18) ? 1 - s.prog(4, 18, 12) : s.prog(1, 52, 14);
  const settled = s.after(4, 22);
  const lines = T1_LINES;
  return (
    <>
      <PosScreen
        floor={{ selected: 'T-1' }}
        bill={{ mode: 'session', table: 'T-1', lines, ticked, paidAmount: settled ? 7.245 : 0, pressed: pressed(1, 50) ? 'split' : null, glow: { collect: pulse(s, 1, 4, 40), 'line-0': pulse(s, 0, 4, 30) } }}
      >
        <SplitSheet
          open={sheet}
          v={{ items: 1, total: 7.245, n: s.after(2, 32) ? 2 : null, paid: [s.after(3, 16) ? 'cash' : null, s.after(3, 52) ? 'card' : null], pressed: pressed(2, 30) ? 'ways-2' : pressed(3, 14) ? 'portion-0-cash' : pressed(3, 50) ? 'portion-1-card' : null }}
        />
        <Toast show={s.after(4, 22) ? 1 : 0}>{s.tx(L.paymentCollected)}</Toast>
      </PosScreen>
      <Finger
        moves={[
          [0, 30, 'tick-0'],
          [1, 16, 'bill-collect', false],
          [1, 50, 'bill-split'],
          [2, 30, 'ways-2'],
          [3, 14, 'portion-0-cash'],
          [3, 50, 'portion-1-card'],
          [4, 40, 'bill-outstanding', false],
        ]}
      />
    </>
  );
}
