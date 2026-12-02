// admin.analytics.busy-times — Orders by hour, the peak-hours grid and top dishes.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { AnalyticsPage, AnalyticsView, DATA, RangeBar } from './screens.jsx';

export default function BusyTimes() {
  const s = useStage();
  // scroll targets per step: hours chart, hours chart, heat map, heat map, top dishes
  const P = s.phone ? [1140, 1140, 1560, 1560, 1300] : [250, 250, 420, 420, 420];
  let scroll = P[0] * s.prog(0, 0, 16);
  for (let i = 1; i < P.length; i++) if (s.after(i, 0)) scroll = P[i - 1] + (P[i] - P[i - 1]) * s.prog(i, 0, 14);
  const focus = s.after(0, 20) && !s.after(2, 0) ? 'hours' : s.after(2, 20) && !s.after(4, 0) ? 'heat' : s.after(4, 18) ? 'dishes' : undefined;
  const bars = s.after(1, 14) && !s.after(2, 0) ? (s.after(1, 36) ? [20, 21] : [20]) : [];
  return (
    <>
      <AnalyticsPage bar={<RangeBar p={{ from: DATA[30].from, to: '02/12/2026' }} />} scroll={scroll}>
        <AnalyticsView st={{ range: '30', focus, bars, tip: s.after(4, 0) ? 0 : s.prog(3, 10, 6), dish: s.after(4, 18) ? 0 : undefined }} />
      </AnalyticsPage>
      <Finger
        moves={[
          [0, 30, 'chart-hours', false],
          [1, 14, 'bar-20', false],
          [1, 36, 'bar-21', false],
          [2, 30, 'heat-fri-20', false],
          [4, 20, 'dish-0', false],
        ]}
      />
    </>
  );
}
