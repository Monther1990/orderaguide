// admin.menu.remove-restore — Remove a dish, find it under Show removed, Restore it.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { ConfirmDialog, MenuPage, dish } from './screens.jsx';
import { L, fill } from './labels.js';

export default function RemoveRestore() {
  const s = useStage();
  const removedView = s.after(3, 18) && !s.after(6, 18);
  const restored = s.after(5, 20);
  const st = {
    gone: s.after(2, 18) && !restored ? [1] : [],
    removedView,
    removedRows: restored ? [] : [dish(1)],
    focusRow: s.after(6, 18) ? 1 : null,
    hscroll: s.phone ? 0 : s.prog(0, 4, 14) * (1 - s.prog(6, 22, 14)),
    pressed:
      s.after(0, 30) && !s.after(0, 36) ? 'remove-1'
      : s.after(3, 16) && !s.after(3, 20) ? 'show-removed'
      : s.after(5, 16) && !s.after(5, 20) ? 'restore-1'
      : s.after(6, 14) && !s.after(6, 18) ? 'back-menu'
      : null,
    pageScroll: s.phone ? [['items', s.prog(0, 0, 16), 10]] : [],
  };
  const dlg = {
    open: s.after(2, 18) ? 1 - s.prog(2, 18, 10) : s.prog(0, 34, 12),
    title: fill(s.tx(L.removeItemTitle), 'Saffron Chicken Machboos'),
    body: s.tx(L.removeItemBody),
    hiBody: s.step === 1 ? s.prog(1, 6, 12) : 0,
    pressed: s.after(2, 14) && !s.after(2, 18),
  };
  return (
    <>
      <MenuPage st={st} />
      <ConfirmDialog st={dlg} />
      <Finger
        moves={[
          [0, 30, 'remove-1'],
          [1, 20, 'dlg-body', false],
          [2, 14, 'dlg-ok'],
          [3, 16, 'show-removed'],
          [4, 18, 'delete-1', false],
          [5, 16, 'restore-1'],
          [6, 14, 'back-menu'],
          [6, 44, 'row-1', false],
        ]}
      />
    </>
  );
}
