// admin.loyalty.setup — Setting up the points program (earn rate, point value, minimum, active, save).
import { Finger, useStage } from '../../../ui/stage.jsx';
import { LoyaltyPage } from './screens.jsx';

export default function Setup() {
  const s = useStage();
  const active = s.after(5, 15);
  const focus =
    s.after(1, 12) && !s.after(2, 8) ? 'name'
      : s.after(2, 12) && !s.after(3, 8) ? 'rate'
        : s.after(3, 12) && !s.after(4, 8) ? 'worth'
          : s.after(4, 12) && !s.after(4, 44) ? 'min' : null;
  const program = {
    name: s.typed('Saffron Rewards', 1, 14, 16),
    rate: s.typed('2.00', 2, 14, 10),
    worth: s.typed('0.0100', 3, 14, 14),
    min: s.typed('100', 4, 14, 10),
    focus,
    active,
    running: s.after(6, 20),
    help: active ? 'active' : 'paused',
    pressed: s.after(6, 16) && !s.after(6, 22),
  };
  return (
    <>
      <LoyaltyPage program={program} scroll={s.phone ? s.prog(4, 40, 12) * 240 : 0} />
      <Finger
        moves={[
          [0, 30, 'program-card', false],
          [1, 12, 'lp-name'],
          [2, 12, 'lp-rate'],
          [3, 12, 'lp-worth'],
          [4, 12, 'lp-min'],
          [4, 56, 'lp-preview', false],
          [5, 14, 'lp-active'],
          [6, 16, 'lp-save'],
          [6, 44, 'program-card', false],
        ]}
      />
    </>
  );
}
