// admin.menu.special-room — Add a special room service (charcoal…): goes to the room, request
// button on the QR menu, complimentary.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { DISHES, ItemDrawer, MenuPage } from './screens.jsx';

const NEW = { id: 21, name: 'Charcoal Top-up', price: '1.000', course: 'other', cat: 'room', photo: null, letter: 'C', avail: true, feat: false, stock: '∞' };

export default function SpecialRoom() {
  const s = useStage();
  const created = s.after(5, 30);
  const form = {
    open: created ? 1 - s.prog(5, 30, 12) : s.prog(0, 28, 14),
    mode: 'new',
    name: s.typed('Charcoal Top-up', 1, 12, 18),
    price: s.typed('1.000', 1, 50, 10),
    focus: s.after(1, 10) && !s.after(1, 44) ? 'name' : s.after(1, 48) && !s.after(1, 70) ? 'price' : null,
    room: s.after(2, 28),
    request: s.after(3, 26),
    comp: s.after(4, 16),
    hi: s.after(2, 58) && !s.after(3, 0) ? 'roomNote' : null,
    ready: s.after(1, 66),
    pressed: s.after(5, 24) && !s.after(5, 30) ? 'save' : null,
    scroll: [
      ['room', s.prog(2, 0, 16), 140],
      ['price', s.prog(2, 42, 16), 40],
      ['room', s.prog(3, 0, 16), 140],
      ['footer', s.prog(5, 0, 14), 0],
    ],
  };
  const st = {
    rows: created ? [...DISHES, NEW] : undefined,
    fresh: { id: 21, p: s.prog(5, 36, 12) },
    focusRow: created ? 21 : null,
    pressed: s.after(0, 24) && !s.after(0, 30) ? 'new-item' : null,
    pageScroll: [['card-21', s.prog(5, 34, 18), s.phone ? 320 : 640]],
  };
  return (
    <>
      <MenuPage st={st} />
      <ItemDrawer st={form} />
      <Finger
        moves={[
          [0, 24, 'new-item'],
          [1, 10, 'f-name'],
          [1, 48, 'f-price'],
          [2, 26, 'f-room'],
          [2, 62, 'f-room-note', false],
          [3, 24, 'f-request'],
          [4, 14, 'f-comp'],
          [5, 22, 'f-save'],
          [5, 58, 'row-21', false],
        ]}
      />
    </>
  );
}
