// admin.menu.add-dish — The full New item form: names, description, price, section, course,
// prep time, calories, allergens, photo, Featured, then Create item.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { DISHES, ItemDrawer, MenuPage } from './screens.jsx';

const NEW = { id: 21, name: 'Chicken Shawarma Plate', price: '3.500', course: 'main', cat: 'mains', photo: 'shawarma', avail: true, feat: true, stock: '∞' };

export default function AddDish() {
  const s = useStage();
  const created = s.after(7, 32);
  const allergens = [s.after(4, 28) && 'aGluten', s.after(4, 46) && 'aEggs', s.after(4, 64) && 'aSesame'].filter(Boolean);
  const form = {
    open: s.after(7, 30) ? 1 - s.prog(7, 30, 12) : s.prog(0, 28, 14),
    mode: 'new',
    name: s.typed('Chicken Shawarma Plate', 1, 12, 20),
    nameAr: s.typed('صحن شاورما دجاج', 1, 50, 18),
    desc: s.typed('Grilled chicken with garlic sauce, pickles and fries.', 1, 80, 40),
    price: s.typed('3.500', 2, 14, 10),
    cat: 0,
    catOpen: s.after(2, 56) ? 0 : s.prog(2, 34, 8),
    course: s.after(2, 96) ? 'main' : 'other',
    courseOpen: s.after(2, 96) ? 0 : s.prog(2, 74, 8),
    prep: s.after(3, 14) ? s.typed('20', 3, 16, 8) : '15',
    cal: s.typed('650', 3, 40, 10),
    allergens,
    photo: s.after(5, 30) ? 'shawarma' : null,
    photoP: s.prog(5, 30, 12),
    featured: s.after(6, 28),
    focus:
      s.after(1, 10) && !s.after(1, 47) ? 'name'
      : s.after(1, 48) && !s.after(1, 77) ? 'nameAr'
      : s.after(1, 78) && !s.after(2, 6) ? 'desc'
      : s.after(2, 12) && !s.after(2, 30) ? 'price'
      : s.after(3, 14) && !s.after(3, 36) ? 'prep'
      : s.after(3, 38) && !s.after(3, 62) ? 'cal'
      : null,
    ready: s.after(2, 28),
    pressed: s.after(5, 24) && !s.after(5, 30) ? 'upload' : s.after(7, 24) && !s.after(7, 30) ? 'save' : null,
    scroll: [
      ['allergens', s.prog(4, 0, 16), 20],
      ['photo', s.prog(5, 0, 16), 20],
      ['footer', s.prog(7, 0, 16), 0],
    ],
  };
  const st = {
    rows: created ? [...DISHES, NEW] : undefined,
    fresh: { id: 21, p: s.prog(7, 36, 12) },
    focusRow: created ? 21 : null,
    pressed: s.after(0, 24) && !s.after(0, 30) ? 'new-item' : null,
    pageScroll: [['card-21', s.prog(7, 34, 18), s.phone ? 320 : 640]],
  };
  return (
    <>
      <MenuPage st={st} />
      <ItemDrawer st={form} />
      <Finger
        moves={[
          [0, 24, 'new-item'],
          [1, 10, 'f-name'],
          [1, 48, 'f-name-ar'],
          [1, 78, 'f-desc'],
          [2, 12, 'f-price'],
          [2, 32, 'f-cat'],
          [2, 54, 'fcat-opt-0'],
          [2, 72, 'f-course'],
          [2, 94, 'fcourse-opt-1'],
          [3, 14, 'f-prep'],
          [3, 38, 'f-cal'],
          [4, 26, 'alg-aGluten'],
          [4, 44, 'alg-aEggs'],
          [4, 62, 'alg-aSesame'],
          [5, 24, 'f-upload'],
          [6, 6, 'f-available', false],
          [6, 26, 'f-featured'],
          [7, 24, 'f-save'],
          [7, 58, 'row-21', false],
        ]}
      />
    </>
  );
}
