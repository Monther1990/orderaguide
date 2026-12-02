// admin.expenses.pay-dues — Marking bills paid in one go from the dues banner.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { ExpensesPage, PayDuesDrawer, sc, scrollPath } from './screens.jsx';

export default function PayDues() {
  const s = useStage();
  const paid = s.after(4, 16);
  const st = {
    open: paid ? 1 - s.prog(4, 16, 12) : s.prog(1, 16, 14),
    unticked: s.after(2, 18) ? [3] : [],
    paidByOpen: s.after(3, 52) ? 0 : s.prog(3, 32, 8),
    paidBy: s.after(3, 52) ? 'mBank' : 'notRecorded',
    pressed: s.after(4, 14) && !s.after(4, 18),
  };
  const scroll = scrollPath(s, [[0, 0, sc(s, 'banner')], [4, 44, sc(s, 'table')]], 20);
  return (
    <>
      <ExpensesPage
        scroll={scroll}
        st={{
          dues: paid ? 1 : 4,
          hl: { banner: s.after(0, 20) && !s.after(1, 10) },
          paidRefs: paid ? ['EXP-2026-0012', 'EXP-2026-0016', 'EXP-2026-0013'] : [],
          tableX: s.prog(5, 4, 16) * 218,
          pressed: { banner: s.after(1, 14) && !s.after(1, 18) },
        }}
      />
      <PayDuesDrawer st={st} />
      <Finger
        moves={[
          [0, 34, 'dues-banner', false],
          [1, 14, 'banner-pay'],
          [2, 16, 'due-check-3'],
          [3, 12, 'pay-date', false],
          [3, 30, 'pay-by'],
          [3, 50, 'paidby-opt-3'],
          [4, 14, 'pay-go'],
          [4, 72, 'bill-1', false],
          [5, 30, s.phone ? 'bill-pay-0' : 'bill-mark-0', false],
        ]}
      />
    </>
  );
}
