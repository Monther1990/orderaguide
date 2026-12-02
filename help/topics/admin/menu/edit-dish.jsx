// admin.menu.edit-dish — Open a dish with Edit, change its price and photo, Save changes.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { ItemDrawer, MenuPage, SHUWA_FORM } from './screens.jsx';

export default function EditDish() {
  const s = useStage();
  const saved = s.after(4, 30);
  const newPhoto = s.after(3, 30);
  const form = {
    ...SHUWA_FORM,
    open: saved ? 1 - s.prog(4, 30, 12) : s.prog(0, 34, 14),
    mode: 'edit',
    price: s.after(2, 16) ? s.typed('7.200', 2, 20, 10) : '6.900',
    focus: s.after(2, 14) && !s.after(2, 42) ? 'price' : null,
    photo: newPhoto ? 'shuwa2' : 'shuwa',
    photoP: newPhoto ? s.prog(3, 30, 10) : 1,
    ready: true,
    pressed: s.after(3, 26) && !s.after(3, 32) ? 'replace' : s.after(4, 24) && !s.after(4, 30) ? 'save' : null,
    scroll: [
      ['photo', s.prog(3, 0, 16), 60],
      ['footer', s.prog(4, 0, 16), 0],
    ],
  };
  const st = {
    over: saved ? { 7: { price: '7.200', photo: 'shuwa2' } } : {},
    focusRow: saved ? 7 : null,
    hscroll: s.phone ? 0 : s.prog(0, 4, 14) * (1 - s.prog(4, 32, 14)),
    pressed: s.after(0, 30) && !s.after(0, 36) ? 'edit-7' : null,
    pageScroll: s.phone ? [['card-7', s.prog(0, 0, 16), 160]] : [],
  };
  return (
    <>
      <MenuPage st={st} />
      <ItemDrawer st={form} />
      <Finger
        moves={[
          [0, 30, 'edit-7'],
          [1, 22, 'f-desc', false],
          [2, 14, 'f-price'],
          [3, 26, 'f-replace'],
          [4, 24, 'f-save'],
          [4, 52, 'price-7', false],
        ]}
      />
    </>
  );
}
