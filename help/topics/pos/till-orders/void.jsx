// pos.till-orders.void — "Void" on a sent dish → reason + manager passcode → "Void item".
import { Finger, useStage } from '../../../ui/stage.jsx';
import { PosScreen, T1_LINES, VoidSheet, pulse } from '../screens.jsx';

export default function VoidDish() {
  const s = useStage();
  const pressed = (st, f) => s.after(st, f) && !s.after(st, f + 6);
  const sheet = s.after(4, 18) ? 1 - s.prog(4, 18, 12) : s.prog(1, 16, 14);
  const gone = s.after(4, 22);
  const lines = gone ? T1_LINES.filter((_, i) => i !== 2) : T1_LINES;
  const reason = s.typed('Guest changed their mind', 2, 18, 16);
  const code = s.typed('2580', 3, 20, 8);
  return (
    <>
      <PosScreen
        floor={{ selected: 'T-1', tables: undefined }}
        bill={{ mode: 'session', table: 'T-1', lines, pressed: pressed(1, 14) ? 'void-2' : null, glow: { 'line-2': gone ? 0 : pulse(s, 0, 20, 60), 'bill-outstanding': 0 } }}
      >
        <VoidSheet open={sheet} v={{ reason, code, focus: s.after(2, 14) && !s.after(3, 16) ? 'reason' : s.after(3, 16) ? 'code' : null, pressed: pressed(4, 14) }} />
      </PosScreen>
      <Finger
        moves={[
          [0, 30, 'line-2', false],
          [1, 14, 'void-2'],
          [2, 14, 'void-reason'],
          [3, 16, 'void-code'],
          [4, 14, 'void-confirm'],
          [4, 50, 'bill-outstanding', false],
        ]}
      />
    </>
  );
}
