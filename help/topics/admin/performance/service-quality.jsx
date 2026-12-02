// admin.performance.service-quality — Guest service rating and how fast dishes reach the table.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { Footnote, PerformancePage, PerformanceTable } from './screens.jsx';

export default function ServiceQuality() {
  const s = useStage();
  const f = (a, b) => s.after(...a) && !s.after(...b);
  const focusCol = f([0, 20], [2, 0]) ? 'service' : f([2, 14], [3, 0]) ? 'deliv' : f([3, 14], [4, 0]) ? 'avgdel' : undefined;
  const tableX = s.phone ? (s.after(2, 0) ? 300 + 118 * s.prog(2, 0, 12) : 300 * s.prog(0, 4, 14)) : 0;
  const menuOpen = s.phone ? s.prog(4, 16, 12) : 0;
  return (
    <>
      <PerformancePage range="30" menuOpen={menuOpen}>
        <PerformanceTable st={{ range: '30', focusCol, focusRow: f([1, 14], [1, 40]) ? 0 : f([1, 40], [2, 0]) ? 2 : undefined, tableX }} />
        <Footnote focus={false} />
      </PerformancePage>
      <Finger
        moves={[
          [0, 30, 'stars-0', false],
          [1, 14, 'stars-0', false],
          [1, 40, 'stars-2', false],
          [2, 16, 'deliv-0', false],
          [3, 14, 'avgdel-1', false],
          ...(s.phone ? [[4, 14, 'menu-burger'], [4, 44, 'nav-team', false]] : [[4, 24, 'nav-team', false]]),
        ]}
      />
    </>
  );
}
