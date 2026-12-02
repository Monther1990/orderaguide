// admin.dashboard.charts — Reading the revenue line and the orders-by-hour bars.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { DashboardPage } from './screens.jsx';

export default function Charts() {
  const s = useStage();
  const period = s.after(0, 21) ? '30' : 'today';
  const draw = s.after(0, 21) ? s.prog(0, 22, 36) : 1;
  const hoverRev = s.after(1, 16) && !s.after(2, 0) ? 2 : null;
  const hoverBar = s.after(2, 16) && !s.after(3, 0) ? 20 : null;
  const emph = s.after(4, 8) ? [9, 11] : s.after(3, 8) ? [19, 22] : null;
  // Phone: the charts sit below the four cards — scroll to the line, then to the bars.
  const scroll = !s.phone ? 0 : s.after(2, 0) ? 560 + s.prog(2, 0, 14) * 130 : s.prog(0, 40, 24) * 560;
  return (
    <>
      <DashboardPage period={period} draw={draw} hoverRev={hoverRev} hoverBar={hoverBar} emph={emph} scroll={scroll} pressed={s.step === 0 && s.local >= 20 && s.local < 26 ? '30' : null} />
      <Finger
        moves={[
          [0, 20, 'period-30'],
          [1, 14, 'rev-pt-2', false],
          [2, 14, 'bar-20', false],
          [3, 12, 'bar-19', false],
          [3, 40, 'bar-22', false],
          [4, 14, 'band-10', false],
        ]}
      />
    </>
  );
}
