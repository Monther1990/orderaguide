// admin.menu.remove-category — Remove a section; its dishes stay in the list.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { CATS, ConfirmDialog, MenuPage } from './screens.jsx';
import { L, fill } from './labels.js';

export default function RemoveCategory() {
  const s = useStage();
  const gone = s.after(3, 20);
  const st = {
    cats: gone ? CATS.filter((c) => c.id !== 'room') : CATS,
    hotCross: s.after(1, 10) && !gone ? 'room' : null,
    focusRow: s.after(4, 30) ? 5 : null,
    hscroll: s.phone ? 0 : s.prog(4, 24, 14),
    pageScroll: s.phone ? [['card-5', s.prog(4, 22, 16), 90]] : [],
  };
  const dlg = {
    open: s.after(3, 18) ? 1 - s.prog(3, 18, 10) : s.prog(1, 16, 12),
    title: fill(s.tx(L.removeCatTitle), 'Special Room Services'),
    body: s.tx(L.removeCatBody),
    hiBody: s.step === 2 ? s.prog(2, 6, 12) : 0,
    pressed: s.after(3, 14) && !s.after(3, 18),
  };
  return (
    <>
      <MenuPage st={st} />
      <ConfirmDialog st={dlg} />
      <Finger
        moves={[
          [0, 36, 'cat-room', false],
          [1, 14, 'cat-del-room'],
          [2, 20, 'dlg-body', false],
          [3, 14, 'dlg-ok'],
          [4, 14, 'cat-all', false],
          [4, 46, 'edit-5', false],
        ]}
      />
    </>
  );
}
