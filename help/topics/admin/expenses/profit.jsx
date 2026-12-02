// admin.expenses.profit — Reading the profit & loss panel for a chosen period.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { ExpensesPage, sc, scrollPath } from './screens.jsx';

export default function Profit() {
  const s = useStage();
  const typing = s.after(1, 14);
  const range = s.after(1, 40) ? 'nov' : 'dec';
  const on = (a, b) => s.after(a, 6) && !s.after(b, 0);
  const hl = {
    revenue: on(2, 3), cogs: on(2, 3), gross: on(2, 3),
    labor: on(3, 4), opex: on(3, 4),
    net: on(4, 5) || (s.after(0, 24) && !s.after(1, 0)),
    dues: s.after(5, 6), once: s.after(5, 6),
  };
  const scroll = scrollPath(s, [[2, 0, sc(s, 'cells')], [4, 0, sc(s, 'net')], [5, 0, sc(s, 'strip3')]], 16);
  return (
    <>
      <ExpensesPage
        scroll={scroll}
        st={{
          range,
          from: typing && !s.after(1, 40) ? s.typed('01/11/2026', 1, 16, 24) : undefined,
          fromFocus: typing && !s.after(1, 42),
          hl,
        }}
      />
      <Finger
        moves={[
          [0, 30, 'pnl-net', false],
          [1, 12, 'exp-from'],
          [2, 12, 'pnl-revenue', false],
          [2, 32, 'pnl-cogs', false],
          [2, 52, 'pnl-gross', false],
          [3, 14, 'pnl-labor', false],
          [3, 34, 'pnl-opex', false],
          [4, 16, 'pnl-net', false],
          [5, 14, 'pnl-dues', false],
          [5, 40, 'pnl-once', false],
        ]}
      />
    </>
  );
}
