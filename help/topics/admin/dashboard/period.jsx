// admin.dashboard.period — Switching between Today, 7 days and 30 days.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { DashboardPage } from './screens.jsx';

export default function Period() {
  const s = useStage();
  const period = s.after(5, 15) ? 'today' : s.after(2, 15) ? '30' : s.after(1, 15) ? '7' : 'today';
  const draw = s.after(5, 15) ? s.prog(5, 16, 16) : s.after(2, 15) ? s.prog(2, 16, 40) : s.after(1, 15) ? s.prog(1, 16, 16) : 1;
  const pressed = [[1, '7'], [2, '30'], [5, 'today']].find(([st]) => s.step === st && s.local >= 14 && s.local < 20)?.[1];
  // Phone: scroll to the chart (step 4), the top performer (step 5), then back up (step 6).
  const scroll = !s.phone ? 0
    : s.after(5, 0) ? (1 - s.prog(5, 0, 12)) * 690
    : s.after(4, 0) ? 560 + s.prog(4, 0, 18) * 130
    : s.prog(3, 0, 18) * 560;
  const focus = s.after(5, 0) ? null : s.after(4, 0) ? 'top' : s.after(3, 0) ? 'rev-chart' : null;
  return (
    <>
      <DashboardPage period={period} draw={draw} pressed={pressed} scroll={scroll} focus={focus} />
      <Finger
        moves={[
          [0, 30, 'period-today', false],
          [1, 14, 'period-7'],
          [2, 14, 'period-30'],
          [3, 24, 'rev-pt-2', false],
          [4, 26, 'top-card', false],
          [5, 14, 'period-today'],
        ]}
      />
    </>
  );
}
