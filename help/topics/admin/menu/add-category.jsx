// admin.menu.add-category — Add a section (EN + AR name), then choose where its tickets print.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { CATS, CategoryDialog, MenuPage } from './screens.jsx';

const BREAKFAST = { id: 'breakfast', en: 'Breakfast', ar: 'الفطور' };

export default function AddCategory() {
  const s = useStage();
  const added = s.after(2, 18);
  const st = {
    cats: added ? [...CATS, BREAKFAST] : CATS,
    fresh: { id: 'breakfast', p: s.prog(2, 18, 12) },
    catForm: added
      ? {}
      : {
          en: s.typed('Breakfast', 1, 14, 14),
          enFocus: s.after(1, 12) && !s.after(1, 50),
          ar: s.typed('الفطور', 1, 54, 12),
          arFocus: s.after(1, 52) && !s.after(2, 14),
        },
    addPressed: s.after(2, 14) && !s.after(2, 20),
    prints: s.after(6, 22) ? { bev: 'bar' } : {},
  };
  const dlg = {
    open: s.after(6, 20) ? 1 - s.prog(6, 20, 10) : s.prog(3, 18, 12),
    cat: 'bev',
    printsOpen: s.after(4, 40) ? 0 : s.prog(4, 14, 8),
    prints: s.after(4, 40) ? 'bar' : 'default',
    hiHelp: s.step === 5 ? s.prog(5, 6, 12) : 0,
    pressed: s.after(6, 14) && !s.after(6, 20),
  };
  return (
    <>
      <MenuPage st={st} />
      <CategoryDialog st={dlg} />
      <Finger
        moves={[
          [0, 36, 'cat-mains', false],
          [1, 10, 'cat-en'],
          [1, 50, 'cat-ar'],
          [2, 14, 'cat-add'],
          [2, 40, 'cat-breakfast', false],
          [3, 16, 'cat-edit-bev'],
          [4, 12, 'prints-select'],
          [4, 38, 'prints-opt-2'],
          [5, 20, 'prints-help', false],
          [6, 14, 'cat-save'],
          [6, 40, 'cat-bev', false],
        ]}
      />
    </>
  );
}
