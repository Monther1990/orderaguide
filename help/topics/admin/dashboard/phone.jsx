// admin.dashboard.phone — The Dashboard on a phone: stacked cards, period buttons, scrolling, ☰ menu.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { DashboardPage } from './screens.jsx';

export default function Phone() {
  const s = useStage();
  const period = s.after(1, 17) ? '30' : 'today';
  const scroll = s.after(3, 0) ? 690 : s.prog(2, 8, 50) * 690;
  return (
    <>
      <DashboardPage
        period={period}
        draw={s.after(1, 17) ? s.prog(1, 18, 30) : 1}
        pressed={s.step === 1 && s.local >= 16 && s.local < 22 ? '30' : null}
        scroll={scroll}
        menuOpen={s.prog(3, 16, 14)}
      />
      <Finger
        moves={[
          [0, 30, 'kpi-revenue', false],
          [1, 16, 'period-30'],
          [2, 34, 'chart-rev', false],
          [2, 62, 'top-card', false],
          [3, 14, 'menu-burger'],
          [3, 46, 'nav-orders', false],
        ]}
      />
    </>
  );
}
