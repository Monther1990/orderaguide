// pos.till-extras.top-bar — clock + live dot, "Orders" sync popover, "Rush" on/off, "Sound" mute/unmute.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { OrdersPopover, PosScreen } from '../screens.jsx';

export default function TopBar() {
  const s = useStage();
  const pressed = (st, f) => s.after(st, f) && !s.after(st, f + 6);
  const pop = s.after(1, 70) ? 1 - s.prog(1, 70, 8) : s.prog(1, 16, 10);
  const rush = s.after(2, 16) && !s.after(3, 16);
  const muted = s.after(4, 16) && !s.after(5, 16);
  return (
    <>
      <PosScreen
        h={{
          rush, muted,
          glow: s.step === 0 ? 'h-clock' : null,
          pressed: pressed(1, 14) ? 'h-orders' : pressed(2, 14) || pressed(3, 14) ? 'h-rush' : pressed(4, 14) || pressed(5, 14) ? 'h-sound' : null,
        }}
        floor={{ selected: 'T-1' }}
        bill={{ mode: 'session', table: 'T-1' }}
      >
        <OrdersPopover open={pop} />
      </PosScreen>
      <Finger
        moves={[
          [0, 30, 'h-clock', false],
          [1, 14, 'h-orders'],
          [2, 14, 'h-rush'],
          [3, 14, 'h-rush'],
          [4, 14, 'h-sound'],
          [5, 14, 'h-sound'],
        ]}
      />
    </>
  );
}
