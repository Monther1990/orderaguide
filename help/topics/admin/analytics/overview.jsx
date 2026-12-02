// admin.analytics.overview — Reading the KPI tiles and the revenue line.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { AnalyticsPage, AnalyticsView, DATA, RangeBar } from './screens.jsx';

export default function Overview() {
  const s = useStage();
  const P = s.phone ? [0, 0, 260, 470, 830] : [0, 0, 0, 0, 160];
  let scroll = 0;
  for (let i = 1; i < P.length; i++) if (s.after(i, 0)) scroll = P[i - 1] + (P[i] - P[i - 1]) * s.prog(i, 0, 14);
  const f = (a, b) => (s.after(...a) && !s.after(...b));
  const focus = f([1, 14], [1, 40]) ? 'revenue' : f([1, 40], [2, 0]) ? 'orders' : f([2, 14], [2, 40]) ? 'avg' : f([2, 40], [3, 0]) ? 'spend' : f([3, 14], [3, 40]) ? 'discount' : f([3, 40], [4, 0]) ? 'loyalty' : undefined;
  return (
    <>
      <AnalyticsPage bar={<RangeBar p={{ from: DATA[30].from, to: '02/12/2026' }} />} scroll={scroll}>
        <AnalyticsView st={{ range: '30', focus }} />
      </AnalyticsPage>
      <Finger
        moves={[
          [0, 30, 'kpi-revenue', false],
          [1, 14, 'kpi-revenue', false],
          [1, 40, 'kpi-orders', false],
          [2, 14, 'kpi-avg', false],
          [2, 40, 'kpi-spend', false],
          [3, 14, 'kpi-discount', false],
          [3, 40, 'kpi-loyalty', false],
          [4, 24, 'pt-0', false],
          [4, 44, 'pt-2', false],
          [4, 64, 'pt-5', false],
        ]}
      />
    </>
  );
}
