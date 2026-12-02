// admin.menu.sort — Drag sections, then dishes inside a section, into the order guests see.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { CATS, DISHES, MenuPage } from './screens.jsx';

const move = (arr, from, to) => {
  const a = [...arr];
  const [x] = a.splice(from, 1);
  a.splice(to, 0, x);
  return a;
};
const MAINS = DISHES.filter((d) => d.cat === 'mains');

export default function Sort() {
  const s = useStage();
  const catsDone = s.after(1, 39);
  const dishesDone = s.after(3, 43);
  const cat = s.after(2, 16) ? 'mains' : 'all';
  const st = {
    cats: catsDone ? move(CATS, 2, 1) : CATS,
    catDrag: !catsDone && s.after(1, 16) ? { from: 2, to: 1, p: s.prog(1, 18, 20) } : null,
    cat,
    rows: cat === 'mains' ? (dishesDone ? move(MAINS, 3, 1) : MAINS) : undefined,
    drag: cat === 'mains' && !dishesDone && s.after(3, 16) ? { from: 3, to: 1, p: s.prog(3, 20, 22) } : null,
    focusRow: s.after(3, 43) ? 9 : null,
    pageScroll: s.phone ? [['items', s.prog(2, 24, 16), 10]] : [],
  };
  return (
    <>
      <MenuPage st={st} />
      <Finger
        moves={[
          [0, 36, 'cat-mains', false],
          [1, 12, 'cat-handle-desserts'],
          [1, 40, 'cat-handle-desserts', false],
          [2, 14, 'cat-mains'],
          [3, 14, 'handle-9'],
          [3, 44, 'handle-9', false],
          [4, 22, 'row-9', false],
        ]}
      />
    </>
  );
}
