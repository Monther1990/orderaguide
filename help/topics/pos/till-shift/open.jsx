// pos.till-shift.open — the "Open your shift" sheet that greets the till before the first order.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from '../labels.js';
import { OpenShiftSheet, PosScreen } from '../screens.jsx';

export default function OpenShift() {
  const s = useStage();
  const pressed = (st, f) => s.after(st, f) && !s.after(st, f + 6);
  const sheet = s.after(3, 18) ? 1 - s.prog(3, 18, 12) : s.prog(0, 6, 16);
  const cash = s.typed('20.000', 1, 20, 10);
  const opened = s.after(3, 20);
  const mins = opened ? Math.max(0, Math.floor((s.frame - s.at(3, 20)) / 60)) : 0;
  return (
    <>
      <PosScreen h={{ shift: opened ? `0h ${mins}m` : null }} floor={{}} bill={{ mode: 'empty' }}>
        <OpenShiftSheet open={sheet} v={{ cash, focus: s.after(1, 16) && !s.after(2, 16) ? 'cash' : null, label: s.after(2, 22) ? 'day' : null, pressed: pressed(3, 14) }} />
        <Toast show={opened && !s.after(4, 50) ? 1 : 0}>{s.tx(L.shiftOpened)}</Toast>
      </PosScreen>
      <Finger
        moves={[
          [1, 16, 'os-cash'],
          [2, 20, 'os-day'],
          [3, 14, 'os-open'],
          [4, 16, 'h-shift', false],
        ]}
      />
    </>
  );
}
