// waiter.floor.overview — the Tables screen: what a table card says, the bottom tabs, the live dot.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { bump } from '../common/shell.jsx';
import { FloorScreen } from './screens.jsx';

export default function Overview() {
  const s = useStage();
  const glow = {
    'T-1': s.step === 1 ? 0.4 + bump(s, 1, 16, 40) * 0.6 : 0,
    'T-3': s.step === 2 ? 0.4 + bump(s, 2, 16, 40) * 0.6 : 0,
  };
  let navGlow = null;
  if (s.step === 3) navGlow = s.after(3, 60) ? 'orders' : s.after(3, 38) ? 'calls' : 'tables';
  if (s.step === 4) navGlow = s.after(4, 40) ? 'menu' : 'curbside';
  if (s.step === 5) navGlow = 'orders';
  return (
    <>
      <FloorScreen glow={glow} navGlow={navGlow} />
      <Finger
        moves={[
          [0, 40, 'table-T-2', false],
          [1, 16, 'table-T-1', false],
          [2, 16, 'table-T-3', false],
          [3, 16, 'wnav-tables', false],
          [3, 38, 'wnav-calls', false],
          [3, 60, 'wnav-orders', false],
          [4, 16, 'wnav-curbside', false],
          [4, 40, 'wnav-menu', false],
          [5, 16, 'wnav-orders', false],
          [6, 16, 'live-dot', false],
        ]}
      />
    </>
  );
}
