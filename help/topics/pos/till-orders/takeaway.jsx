// pos.till-orders.takeaway — "+ Takeaway" → name/phone (optional) → "Create & add items" → dishes →
// review → send; the ticket waits in the strip; "+ Walk-in" works the same way.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from '../labels.js';
import { MENU, NewTicketDialog, OrderScreen, PosScreen, pulse } from '../screens.jsx';

const dish = (id, qty = 1) => ({ ...MENU.find((d) => d.id === id), qty });

export default function Takeaway() {
  const s = useStage();
  const pressed = (st, f) => s.after(st, f) && !s.after(st, f + 6);
  const dlg = s.after(3, 16) ? 1 - s.prog(3, 16, 10) : s.prog(1, 16, 12);
  const name = s.typed('Salma', 2, 12, 10);
  const phone = s.typed('9000 0000', 2, 44, 14);
  const orderOpen = s.after(4, 70) ? 1 - s.prog(4, 70, 12) : s.prog(3, 20, 14);
  const lines = [];
  if (s.after(4, 12)) lines.push(dish('latte'));
  if (s.after(4, 28)) lines.push(dish('milkcake'));
  const created = s.after(3, 18);
  const sent = s.after(4, 70);
  const strip = created ? [{ id: 'T-104', kind: L.takeawayShort, amount: sent ? 4.2 : 0 }] : [];
  return (
    <>
      <PosScreen
        floor={{
          strip,
          pressed: pressed(1, 14) ? 'add-takeaway' : null,
          glow: { types: pulse(s, 0, 20, 50) + pulse(s, 6, 20, 50), 'tkt-T-104': pulse(s, 5, 14, 50) },
        }}
        bill={{ mode: 'empty' }}
      >
        <NewTicketDialog
          open={dlg}
          v={{ kind: 'takeaway', name, phone, focus: s.after(2, 10) && !s.after(2, 42) ? 'name' : s.after(2, 42) && !s.after(3, 10) ? 'phone' : null, ready: true, pressed: pressed(3, 14) }}
        />
        <OrderScreen
          open={orderOpen}
          o={{
            title: 'T-104',
            lines,
            review: s.after(4, 70) ? 0 : s.prog(4, 48, 12),
            pressed: pressed(4, 10) ? 'dish-latte' : pressed(4, 26) ? 'dish-milkcake' : pressed(4, 44) ? 'review' : pressed(4, 64) ? 'send' : null,
          }}
        />
        <Toast show={s.after(4, 72) && !s.after(5, 40) ? 1 : 0}>{s.tx(L.sendingToKitchen)}</Toast>
      </PosScreen>
      <Finger
        moves={[
          [0, 30, 'add-takeaway', false],
          [1, 14, 'add-takeaway'],
          [2, 10, 'nt-name'],
          [2, 42, 'nt-phone'],
          [3, 14, 'nt-create'],
          [4, 10, 'dish-latte'],
          [4, 26, 'dish-milkcake'],
          [4, 44, 'review-btn'],
          [4, 64, 'send-btn'],
          [5, 16, 'tkt-T-104', false],
          [6, 16, 'add-walkin', false],
        ]}
      />
    </>
  );
}
