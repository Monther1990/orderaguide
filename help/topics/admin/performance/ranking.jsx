// admin.performance.ranking — Staff ranked by the sales they rang up.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { Footnote, PerformancePage, PerformanceTable } from './screens.jsx';

export default function Ranking() {
  const s = useStage();
  const range = s.after(3, 18) ? '7' : '30';
  const f = (a, b) => s.after(...a) && !s.after(...b);
  const focusCol = f([2, 14], [2, 34]) ? 'orders' : f([2, 34], [2, 54]) ? 'rev' : f([2, 54], [3, 0]) ? 'avg' : undefined;
  const tableX = s.phone ? 80 * (s.after(3, 0) ? 1 - s.prog(3, 0, 10) : s.prog(2, 40, 10)) : 0;
  return (
    <>
      <PerformancePage range={range} pressed={f([3, 16], [3, 22]) ? '7' : undefined}>
        <PerformanceTable st={{ range, focusRow: f([0, 20], [2, 0]) ? 0 : undefined, focusCol, tableX }} />
        <Footnote focus={s.after(4, 20)} />
      </PerformancePage>
      <Finger
        moves={[
          [0, 30, 'row-0', false],
          [1, 14, 'bar-0', false],
          [1, 40, 'bar-2', false],
          [2, 14, 'orders-0', false],
          [2, 34, 'rev-0', false],
          [2, 56, 'avg-0', false],
          [3, 16, 'days-7'],
          [4, 22, 'footnote', false],
        ]}
      />
    </>
  );
}
