// admin.dashboard.overview — Reading the four cards, the top performer and the breakdown links.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { DashboardPage } from './screens.jsx';

export default function Overview() {
  const s = useStage();
  const focus = s.after(5, 0) ? null
    : s.after(4, 8) ? 'top'
    : s.after(3, 0) ? 'cancelled'
    : s.after(2, 34) ? 'avg'
    : s.after(2, 0) ? 'orders'
    : s.after(1, 0) ? 'revenue'
    : null;
  // Phone: the top performer card sits below the charts, so scroll down to it.
  const scroll = s.phone ? s.prog(4, 0, 22) * 690 : 0;
  return (
    <>
      <DashboardPage
        period="today"
        focus={focus}
        scroll={scroll}
        draw={s.prog(0, 4, 24)}
        linkFocus={s.after(5, 14) && !s.after(5, 42) ? 'team' : s.after(5, 44) ? 'analytics' : null}
      />
      <Finger
        moves={[
          [0, 30, 'period-today', false],
          [1, 12, 'kpi-revenue', false],
          [2, 12, 'kpi-orders', false],
          [2, 44, 'kpi-avg', false],
          [3, 12, 'kpi-cancelled', false],
          [4, 30, 'top-card', false],
          [5, 14, 'link-team', false],
          [5, 44, 'link-analytics', false],
        ]}
      />
    </>
  );
}
