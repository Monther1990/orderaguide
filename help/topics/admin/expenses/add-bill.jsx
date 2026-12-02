// admin.expenses.add-bill — Recording a bill (category, title, amount, due date, VAT, receipt).
import { Finger, useStage } from '../../../ui/stage.jsx';
import { BILLS, ExpenseDrawer, ExpensesPage, dsc, sc, scrollPath } from './screens.jsx';

const NEW = { ref: 'EXP-2026-0018', date: '5 Dec 2026', title: 'Electricity — November', cat: 'catElectricity', status: 'pending', vat: '10.207', amount: '214.350' };

export default function AddBill() {
  const s = useStage();
  const saved = s.after(6, 16);
  const open = saved ? 1 - s.prog(6, 16, 12) : s.prog(1, 16, 14);
  const dueTyping = s.after(3, 42);
  const st = {
    open,
    catOpen: s.after(2, 28) ? 0 : s.prog(2, 10, 8),
    title: s.typed('Electricity — November', 2, 44, 22),
    titleFocus: s.after(2, 42) && !s.after(3, 6),
    amount: s.typed('214.350', 3, 12, 12),
    amountFocus: s.after(3, 10) && !s.after(3, 38),
    due: dueTyping ? s.typed('05/12/2026', 3, 46, 18) : '02/12/2026',
    dueFocus: dueTyping && !s.after(4, 6),
    vat: s.typed('5', 4, 12, 10),
    vatFocus: s.after(4, 10) && !s.after(4, 28),
    scroll: s.prog(5, 0, 16) * dsc(s, 'attach'),
    ready: s.after(3, 20),
    pressed: s.after(6, 14) && !s.after(6, 18),
  };
  const scroll = scrollPath(s, [[0, 14, sc(s, 'bar')]], 20);
  return (
    <>
      <ExpensesPage
        scroll={scroll}
        st={{
          rows: saved ? [NEW, ...BILLS] : BILLS,
          count: saved ? 13 : 12,
          rowHl: s.after(6, 28) ? 0 : -1,
          pressed: { newExp: s.after(1, 14) && !s.after(1, 18) },
        }}
      />
      <ExpenseDrawer st={st} />
      <Finger
        moves={[
          [0, 44, 'btn-new', false],
          [1, 14, 'btn-new'],
          [2, 8, 'f-cat'],
          [2, 26, 'fcat-opt-0'],
          [2, 40, 'f-title'],
          [3, 8, 'f-amount'],
          [3, 40, 'f-due'],
          [4, 8, 'f-vat'],
          [4, 32, 'f-above', false],
          [5, 22, 'f-status', false],
          [5, 44, 'f-attach', false],
          [6, 14, 'exp-save'],
          [6, 44, 'bill-0', false],
        ]}
      />
    </>
  );
}
