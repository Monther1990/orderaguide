// admin.menu.overview — Sections on the left, dishes on the right, and what each column means.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { MenuPage } from './screens.jsx';

export default function Overview() {
  const s = useStage();
  const cat = s.after(1, 16) && !s.after(2, 16) ? 'mains' : 'all';
  const hiCols = s.step === 3 ? ['price', 'course', 'stock'] : s.step === 4 ? ['avail', 'feat'] : s.step === 5 ? ['actions'] : [];
  const hiP = s.step === 3 ? s.prog(3, 6, 10) : s.step === 4 ? s.prog(4, 6, 10) : s.prog(5, 14, 10);
  const st = {
    cat,
    hiCols,
    hiP,
    hscroll: s.phone ? 0 : s.prog(5, 0, 16) * (1 - s.prog(6, 0, 16)),
    pageScroll: s.phone ? [['items', s.prog(3, 0, 16), 10]] : [],
  };
  return (
    <>
      <MenuPage st={st} />
      <Finger
        moves={[
          [0, 36, 'cat-all', false],
          [1, 14, 'cat-mains'],
          [2, 14, 'cat-all'],
          [3, 20, 'price-1', false],
          [4, 18, 'avail-1', false],
          [4, 42, 'feat-1', false],
          [5, 26, 'edit-1', false],
          [6, 18, 'new-item', false],
          [6, 44, 'show-removed', false],
        ]}
      />
    </>
  );
}
