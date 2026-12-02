// pos.till-orders.curbside-delivery — "+ Curbside" (plate required, car type/colour) and
// "+ Delivery" (address required); both continue with "Create & add items".
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from '../labels.js';
import { MENU, NewTicketDialog, OrderScreen, PosScreen, pulse } from '../screens.jsx';

const dish = (id, qty = 1) => ({ ...MENU.find((d) => d.id === id), qty });

export default function CurbsideDelivery() {
  const s = useStage();
  const pressed = (st, f) => s.after(st, f) && !s.after(st, f + 6);
  // Curbside dialog: step 1 → 2; delivery dialog: step 4 → 5.
  const curbOpen = s.after(2, 62) ? 1 - s.prog(2, 62, 10) : s.prog(1, 16, 12);
  const delOpen = s.after(5, 16) ? 1 - s.prog(5, 16, 10) : s.prog(4, 26, 12);
  const isDel = s.after(4, 20);
  const plate = s.typed('45821', 1, 48, 10);
  const car = s.typed('Nissan Patrol · white', 2, 10, 18);
  const address = s.typed('Al Khuwair, Way 3021, villa 14', 4, 56, 20);
  const orderOpen = s.after(4, 0) ? 1 - s.prog(4, 0, 12) : s.prog(2, 66, 14);
  const lines = [];
  if (s.after(3, 16)) lines.push(dish('shuwa'));
  if (s.after(3, 36)) lines.push(dish('cooler'));
  const strip = [];
  if (s.after(2, 64)) strip.push({ id: 'T-105', kind: L.curbsideShort, amount: s.after(4, 0) ? 9.03 : 0 });
  if (s.after(5, 18)) strip.push({ id: 'T-106', kind: L.deliveryShort, amount: 0 });
  const v = isDel
    ? { kind: 'delivery', address, focus: s.after(4, 54) && !s.after(5, 10) ? 'address' : null, ready: address.length > 3, pressed: pressed(5, 14) }
    : { kind: 'curbside', plate, car, focus: s.after(1, 46) && !s.after(2, 8) ? 'plate' : s.after(2, 8) && !s.after(2, 56) ? 'car' : null, ready: plate.length > 0, pressed: pressed(2, 60) };
  return (
    <>
      <PosScreen
        floor={{
          strip,
          pressed: pressed(1, 14) ? 'add-curbside' : pressed(4, 24) ? 'add-delivery' : null,
          glow: { types: pulse(s, 0, 20, 50) },
        }}
        bill={{ mode: 'empty' }}
      >
        <NewTicketDialog open={isDel ? delOpen : curbOpen} v={v} />
        <OrderScreen open={orderOpen} o={{ title: 'T-105', lines, pressed: pressed(3, 14) ? 'dish-shuwa' : pressed(3, 34) ? 'dish-cooler' : null }} />
        <Toast show={s.after(4, 2) && !s.after(4, 22) ? 1 : 0}>{s.tx(L.sendingToKitchen)}</Toast>
      </PosScreen>
      <Finger
        moves={[
          [0, 30, 'add-curbside', false],
          [0, 64, 'add-delivery', false],
          [1, 14, 'add-curbside'],
          [1, 46, 'nt-plate'],
          [2, 8, 'nt-car'],
          [2, 60, 'nt-create'],
          [3, 14, 'dish-shuwa'],
          [3, 34, 'dish-cooler'],
          [4, 24, 'add-delivery'],
          [4, 54, 'nt-address'],
          [5, 14, 'nt-create'],
          [5, 50, 'tkt-T-106', false],
        ]}
      />
    </>
  );
}
