// pos.till-payment.card-account — Collect → Card (record after the terminal approves) → On account.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from '../labels.js';
import { CollectSheet, PosScreen } from '../screens.jsx';

export default function CardAccount() {
  const s = useStage();
  const pressed = (st, f) => s.after(st, f) && !s.after(st, f + 6);
  const sheet = s.after(5, 18) ? 1 - s.prog(5, 18, 12) : s.prog(0, 32, 14);
  const method = s.after(3, 16) ? 'account' : s.after(1, 16) ? 'card' : 'cash';
  const paid = s.after(5, 20);
  return (
    <>
      <PosScreen floor={{ selected: 'T-1' }} bill={{ mode: 'session', table: 'T-1', paidAmount: paid ? 14.07 : 0, done: paid, doneTag: L.paidOnAccount, pressed: pressed(0, 30) ? 'collect' : null }}>
        <CollectSheet open={sheet} v={{ amount: 14.07, method, account: s.after(4, 16) ? 0 : null, pressed: pressed(5, 14) ? 'charge' : null }} />
        <Toast show={s.after(5, 22) ? 1 : 0}>{s.tx(L.paymentCollected)}</Toast>
      </PosScreen>
      <Finger
        moves={[
          [0, 30, 'bill-collect'],
          [1, 14, 'pm-card'],
          [2, 16, 'pm-record', false],
          [3, 14, 'pm-account'],
          [4, 14, 'acct-0'],
          [5, 14, 'pm-charge'],
        ]}
      />
    </>
  );
}
