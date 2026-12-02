// admin.expenses.filters — Finding bills (status pills, search, category / method), exporting, editing one.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { BILLS, ExpenseDrawer, ExpensesPage, sc, scrollPath } from './screens.jsx';

export default function Filters() {
  const s = useStage();
  const overdue = s.after(1, 16) && !s.after(2, 12);
  const search = s.after(2, 30) ? s.typed('takeaway', 2, 32, 16) : '';
  let rows = BILLS;
  if (overdue) rows = BILLS.filter((r) => r.status === 'overdue');
  if (search) rows = BILLS.filter((r) => r.title.toLowerCase().includes(search));
  return (
    <>
      <ExpensesPage
        scroll={scrollPath(s, [[0, 6, sc(s, 'bar')]], 20)}
        st={{
          status: overdue ? 'overdue' : 'all',
          search,
          searchFocus: s.after(2, 28) && !s.after(3, 10),
          catOpen: s.after(3, 40) ? 0 : s.prog(3, 14, 8),
          rows,
          count: rows.length,
          filtered: overdue || !!search,
          tableX: s.prog(5, 0, 16) * 218,
          rowHl: s.after(5, 22) ? 0 : -1,
        }}
      />
      <ExpenseDrawer st={{ mode: 'edit', open: s.prog(5, 26, 14) }} />
      <Finger
        moves={[
          [0, 40, 'bill-count', false],
          [1, 14, 'pill-overdue'],
          [2, 10, 'pill-all'],
          [2, 28, 'exp-search'],
          [3, 12, 'exp-cat'],
          [3, 38, 'cat-opt-0'],
          [3, 58, 'exp-method', false],
          [4, 14, 'btn-csv', false],
          [4, 40, 'btn-pdf', false],
          [5, 24, s.phone ? 'bill-0' : 'bill-edit-0'],
          [6, 14, 'exp-save', false],
          [6, 40, 'exp-delete', false],
        ]}
      />
    </>
  );
}
