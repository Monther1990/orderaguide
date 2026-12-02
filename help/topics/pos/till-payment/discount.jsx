// pos.till-payment.discount — quick-discount buttons on the Collect payment sheet (set up in Admin → Offers).
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from '../labels.js';
import { CollectSheet, PosScreen, pulse } from '../screens.jsx';

export default function Discount() {
  const s = useStage();
  const pressed = (st, f) => s.after(st, f) && !s.after(st, f + 6);
  const sheet = s.after(4, 20) ? 1 - s.prog(4, 20, 12) : s.prog(1, 16, 14);
  const applied = s.after(2, 18);
  const paid = s.after(4, 22);
  const amount = applied ? 12.663 : 14.07;
  return (
    <>
      <PosScreen
        floor={{ selected: 'T-1' }}
        bill={{ mode: 'session', table: 'T-1', discount: applied ? { label: L.discountLine, amount: 1.34 } : null, paidAmount: paid ? amount : 0, done: paid, pressed: pressed(1, 14) ? 'collect' : null, glow: { collect: pulse(s, 0, 20, 60) } }}
      >
        <CollectSheet
          open={sheet}
          v={{ amount, method: 'cash', discounts: ['Staff 10%', 'Regular 5%'], applied: applied ? { label: 'Staff 10%', amount: 1.34 } : null, glow: s.step === 1 && s.local > 30 ? 'qd' : null, pressed: pressed(2, 14) ? 'qd-0' : pressed(4, 14) ? 'collect' : null }}
        />
        <Toast show={paid ? 1 : 0}>{s.tx(L.paymentCollected)}</Toast>
      </PosScreen>
      <Finger
        moves={[
          [0, 30, 'bill-collect', false],
          [1, 14, 'bill-collect'],
          [1, 44, 'qd-0', false],
          [2, 14, 'qd-0'],
          [3, 16, 'qd-remove', false],
          [4, 14, 'pm-collect'],
        ]}
      />
    </>
  );
}
