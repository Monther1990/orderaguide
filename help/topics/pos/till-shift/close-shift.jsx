// pos.till-shift.close-shift — header "Close shift" → count the drawer → Z-report → Done.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { CloseShiftSheet, PosScreen } from '../screens.jsx';

export default function CloseShift() {
  const s = useStage();
  const pressed = (st, f) => s.after(st, f) && !s.after(st, f + 6);
  const sheet = s.after(5, 50) ? 1 - s.prog(5, 50, 12) : s.prog(1, 16, 14);
  const counted = s.typed('84.300', 2, 20, 10);
  const closed = s.after(5, 52);
  return (
    <>
      <PosScreen h={{ shift: closed ? null : '8h 05m', glow: s.step === 0 ? 'h-close-shift' : null }} floor={{}} bill={{ mode: 'empty' }}>
        <CloseShiftSheet open={sheet} v={{ counted, focus: s.after(2, 16) && !s.after(3, 10), z: s.after(3, 18), pressed: pressed(3, 14) ? 'close' : pressed(5, 44) ? 'done' : null }} />
      </PosScreen>
      <Finger
        moves={[
          [0, 30, 'h-close-shift', false],
          [1, 14, 'h-close-shift'],
          [2, 16, 'cs-counted'],
          [3, 14, 'cs-close'],
          [4, 16, 'z-title', false],
          [4, 50, 'z-diff', false],
          [5, 44, 'z-done'],
        ]}
      />
    </>
  );
}
