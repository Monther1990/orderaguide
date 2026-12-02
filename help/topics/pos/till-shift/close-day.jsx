// pos.till-shift.close-day — header "Close day" → today's totals → expected in drawer → count → Close day.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { CloseDaySheet, PosScreen } from '../screens.jsx';

export default function CloseDay() {
  const s = useStage();
  const pressed = (st, f) => s.after(st, f) && !s.after(st, f + 6);
  const sheet = s.after(5, 20) ? 1 - s.prog(5, 20, 12) : s.prog(1, 16, 14);
  const counted = s.typed('80.410', 4, 20, 10);
  const glow = s.step === 1 && s.local > 36 ? 'collected' : s.step === 2 ? 'expected' : s.step === 3 ? 'tabs' : null;
  return (
    <>
      <PosScreen h={{ glow: s.step === 0 ? 'h-close-day' : null, pressed: pressed(1, 14) ? 'h-close-day' : null }} floor={{}} bill={{ mode: 'empty' }}>
        <CloseDaySheet open={sheet} v={{ counted, focus: s.after(4, 16) && !s.after(5, 8), glow, pressed: pressed(5, 14) }} />
      </PosScreen>
      <Finger
        moves={[
          [0, 30, 'h-close-day', false],
          [1, 14, 'h-close-day'],
          [1, 46, 'cd-collected', false],
          [2, 16, 'cd-expected', false],
          [3, 16, 'cd-open-tabs', false],
          [4, 16, 'cd-counted'],
          [5, 14, 'cd-close'],
        ]}
      />
    </>
  );
}
