// admin.analytics.change-period — Switching the period with 7D / 30D / 90D or the date boxes.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { AnalyticsPage, AnalyticsView, DATA, RangeBar } from './screens.jsx';

export default function ChangePeriod() {
  const s = useStage();
  const range = s.after(1, 18) && !s.after(2, 42) ? '7' : '30';
  const calOpen = s.after(2, 42) ? 0 : s.prog(2, 16, 8);
  const p = {
    from: DATA[range].from,
    to: '02/12/2026',
    fromActive: calOpen > 0,
    fromCal: { open: calOpen, month: 'nov', selected: s.after(2, 40) ? 3 : 26 },
    pressed: s.after(1, 16) && !s.after(1, 22) ? '7' : undefined,
  };
  return (
    <>
      <AnalyticsPage bar={<RangeBar p={p} />}>
        <AnalyticsView st={{ range, focus: s.after(3, 20) && !s.after(4, 0) ? 'revenue' : undefined }} />
      </AnalyticsPage>
      <Finger
        moves={[
          [0, 14, 'btn-7', false],
          [0, 36, 'btn-90', false],
          [1, 16, 'btn-7'],
          [2, 14, 'date-from'],
          [2, 40, 'cal-day-3'],
          [3, 20, 'kpi-revenue', false],
          [4, 16, 'export', false],
        ]}
      />
    </>
  );
}
