// pos.till-payment.cash — open T-1 → Collect → tendered 20 → change 5.930 → Collect → Free table.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from '../labels.js';
import { CollectSheet, PosScreen, TABLES, pulse } from '../screens.jsx';

export default function Cash() {
  const s = useStage();
  const pressed = (st, f) => s.after(st, f) && !s.after(st, f + 6);
  const picked = s.after(0, 32);
  const sheet = s.after(4, 18) ? 1 - s.prog(4, 18, 12) : s.prog(1, 16, 14);
  const tendered = s.after(2, 30) ? '20' : s.after(2, 12) ? '2' : '';
  const paid = s.after(4, 20);
  const freed = s.after(5, 22);
  const tables = TABLES.map((t) => (t.id === 'T-1' && freed ? { id: 'T-1', state: 'free', seats: 4 } : t.id === 'T-1' && paid ? { ...t, paid: true } : t));
  const bill = !picked
    ? { mode: 'empty' }
    : freed
      ? { mode: 'free', table: 'T-1' }
      : { mode: 'session', table: 'T-1', paidAmount: paid ? 14.07 : 0, done: paid, pressed: pressed(1, 14) ? 'collect' : pressed(5, 20) ? 'free' : null, glow: { collect: pulse(s, 1, 0, 30) } };
  return (
    <>
      <PosScreen floor={{ selected: picked ? 'T-1' : null, tables }} bill={bill}>
        <CollectSheet
          open={sheet}
          v={{ amount: 14.07, method: 'cash', tendered, glow: s.step === 3 ? 'change' : null, pressed: pressed(2, 10) ? 'key-2' : pressed(2, 28) ? 'key-0' : pressed(4, 14) ? 'collect' : null }}
        />
        <Toast show={s.after(4, 22) && !s.after(5, 18) ? 1 : 0}>{s.tx(L.paymentCollected)}</Toast>
      </PosScreen>
      <Finger
        moves={[
          [0, 30, 'tbl-T-1'],
          [0, 64, 'bill-outstanding', false],
          [1, 14, 'bill-collect'],
          [2, 10, 'key-2'],
          [2, 28, 'key-0'],
          [3, 16, 'pm-change', false],
          [4, 14, 'pm-collect'],
          [5, 20, 'bill-free'],
        ]}
      />
    </>
  );
}
