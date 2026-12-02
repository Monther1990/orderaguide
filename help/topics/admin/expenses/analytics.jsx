// admin.expenses.analytics — The expense analytics panel: where the money goes and spend by day.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { ExpensesPage, sc, scrollPath } from './screens.jsx';

export default function Analytics() {
  const s = useStage();
  const analytics = s.after(4, 26) ? 1 - s.prog(4, 26, 12) : s.prog(0, 42, 18);
  const on = (a) => s.after(a, 4) && !s.after(a + 1, 0);
  const scroll = scrollPath(s, [[0, 6, sc(s, 'bar')], [1, 0, sc(s, 'where')], [2, 0, sc(s, 'spend')], [3, 0, sc(s, 'strip')], [4, 0, sc(s, 'bar')]], 18);
  return (
    <>
      <ExpensesPage scroll={scroll} st={{ analytics, hl: { where: on(1), spend: on(2), strip: on(3) } }} />
      <Finger
        moves={[
          [0, 40, 'pill-analytics'],
          [1, 22, 'an-cat-0', false],
          [2, 24, 'an-bar-1', false],
          [3, 24, 'an-strip', false],
          [4, 24, 'pill-analytics'],
        ]}
      />
    </>
  );
}
