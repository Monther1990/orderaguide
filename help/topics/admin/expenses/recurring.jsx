// admin.expenses.recurring — A bill that comes back (rent, salaries): Recurring bill + the ↻ Recurring filter.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { BILLS, ExpenseDrawer, ExpensesPage, dsc, sc, scrollPath } from './screens.jsx';

const NEW = { ref: 'EXP-2026-0018', date: '2 Dec 2026', title: 'Shop rent', auto: true, cat: 'catRent', status: 'pending', amount: '1200.000' };

export default function Recurring() {
  const s = useStage();
  const saved = s.after(5, 12);
  const open = saved ? 1 - s.prog(5, 12, 12) : s.prog(0, 44, 14);
  const st = {
    open,
    catOpen: s.after(1, 28) ? 0 : s.prog(1, 10, 8),
    cat: s.after(1, 28) ? 'catRent' : 'catElectricity',
    title: s.typed('Shop rent', 1, 42, 20),
    titleFocus: s.after(1, 40) && !s.after(1, 60),
    amount: s.typed('1200.000', 1, 64, 18),
    amountFocus: s.after(1, 62) && !s.after(2, 4),
    scroll: scrollPath(s, [[2, 0, dsc(s, 'recurring')], [4, 0, dsc(s, 'each')]], 14),
    recurring: s.after(2, 22),
    repOpen: s.after(3, 28) ? 0 : s.prog(3, 10, 8),
    day: s.typed('1', 3, 46, 10),
    dayFocus: s.after(3, 44) && !s.after(4, 4),
    eachOpen: s.after(4, 34) ? 0 : s.prog(4, 16, 8),
    ready: s.after(1, 70),
    pressed: s.after(5, 10) && !s.after(5, 14),
  };
  const filtered = s.after(6, 16);
  const rows = saved ? [NEW, ...BILLS] : BILLS;
  return (
    <>
      <ExpensesPage
        scroll={scrollPath(s, [[0, 6, sc(s, 'bar')]], 20)}
        st={{
          rows: filtered ? rows.filter((r) => r.auto) : rows,
          count: filtered ? 3 : saved ? 13 : 12,
          filtered,
          recurringOn: filtered,
          rowHl: s.after(5, 26) && !filtered ? 0 : -1,
          pressed: { newExp: s.after(0, 40) && !s.after(0, 44) },
        }}
      />
      <ExpenseDrawer st={st} />
      <Finger
        moves={[
          [0, 40, 'btn-new'],
          [1, 8, 'f-cat'],
          [1, 26, 'fcat-opt-6'],
          [1, 40, 'f-title'],
          [1, 62, 'f-amount'],
          [2, 20, 'f-recurring'],
          [3, 8, 'f-repeats'],
          [3, 26, 'rep-opt-0'],
          [3, 44, 'f-day'],
          [4, 14, 'f-each'],
          [4, 32, 'each-opt-0'],
          [5, 10, 'exp-save'],
          [5, 40, 'bill-0', false],
          [6, 14, 'pill-recurring'],
        ]}
      />
    </>
  );
}
