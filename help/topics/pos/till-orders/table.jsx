// pos.till-orders.table — free table → New order → seat guests → tap dishes → review → send.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from '../labels.js';
import { GuestsSheet, MENU, OrderScreen, PosScreen, TABLES } from '../screens.jsx';

const dish = (id, qty = 1) => ({ ...MENU.find((d) => d.id === id), qty });

export default function TableOrder() {
  const s = useStage();
  const picked = s.after(0, 32);
  const seatOpen = s.after(2, 16) ? 1 - s.prog(2, 16, 10) : s.prog(1, 16, 14);
  const orderOpen = s.after(5, 26) ? 1 - s.prog(5, 26, 12) : s.prog(2, 18, 14);
  const lines = [];
  if (s.after(3, 16)) lines.push(dish('taouk'));
  if (s.after(3, 36)) lines.push(dish('hummus'));
  if (s.after(3, 56)) lines.push(dish('karak', s.after(3, 74) ? 2 : 1));
  const sent = s.after(5, 30);
  const tables = TABLES.map((t) => (t.id === 'T-3' && sent ? { id: 'T-3', state: 'occupied', orders: 1, amount: 7.77, min: 0, pax: 2 } : t));
  const bill = !picked
    ? { mode: 'empty' }
    : sent
      ? { mode: 'session', table: 'T-3', session: '3371', guests: 2, lines: lines.map((l) => ({ name: l.name, qty: l.qty, price: l.price })) }
      : { mode: 'free', table: 'T-3', pressed: s.after(1, 14) && !s.after(1, 20) ? 'new-order' : null };
  const pressed = (st, f) => s.after(st, f) && !s.after(st, f + 6);
  return (
    <>
      <PosScreen floor={{ selected: picked ? 'T-3' : null, tables }} bill={bill}>
        <GuestsSheet open={seatOpen} v={{ table: 'T-3', seat: true, chosen: s.after(1, 52) ? 2 : null, pressed: pressed(2, 14) }} />
        <OrderScreen
          open={orderOpen}
          o={{
            title: 'T-3',
            lines,
            review: s.after(5, 26) ? 0 : s.prog(4, 16, 14),
            pressed: pressed(4, 14) ? 'review' : pressed(5, 14) ? 'send' : pressed(3, 14) ? 'dish-taouk' : pressed(3, 34) ? 'dish-hummus' : pressed(3, 54) || pressed(3, 72) ? 'dish-karak' : null,
          }}
        />
        <Toast show={s.after(5, 30) ? Math.min(1, s.prog(5, 30, 8)) : 0}>{s.tx(L.sendingToKitchen)}</Toast>
      </PosScreen>
      <Finger
        moves={[
          [0, 30, 'tbl-T-3'],
          [1, 14, 'bill-new-order'],
          [1, 50, 'pax-2'],
          [2, 14, 'pax-save'],
          [3, 14, 'dish-taouk'],
          [3, 34, 'dish-hummus'],
          [3, 54, 'dish-karak'],
          [3, 72, 'dish-karak'],
          [4, 14, 'review-btn'],
          [5, 14, 'send-btn'],
          [5, 50, 'tbl-T-3', false],
        ]}
      />
    </>
  );
}
