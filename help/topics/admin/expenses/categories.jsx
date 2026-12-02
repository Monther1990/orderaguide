// admin.expenses.categories — Expense categories: defaults, the Labour switch, adding and retiring.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { CategoriesDrawer, ExpensesPage, sc, scrollPath } from './screens.jsx';

export default function Categories() {
  const s = useStage();
  const st = {
    open: s.prog(0, 42, 14),
    name: s.typed('Delivery fees', 3, 12, 20),
    nameFocus: s.after(3, 10) && !s.after(3, 46),
    added: s.prog(3, 48, 10),
    pressed: s.after(3, 46) && !s.after(3, 50),
  };
  return (
    <>
      <ExpensesPage scroll={scrollPath(s, [[0, 6, sc(s, 'bar')]], 20)} st={{ pressed: { categories: s.after(0, 40) && !s.after(0, 44) } }} />
      <CategoriesDrawer st={st} />
      <Finger
        moves={[
          [0, 40, 'btn-categories'],
          [1, 14, 'catrow-0', false],
          [1, 44, 'catrow-6', false],
          [2, 20, 'catlab-5', false],
          [3, 10, 'cat-name'],
          [3, 46, 'cat-add'],
          [4, 20, 'catret-8', false],
        ]}
      />
    </>
  );
}
