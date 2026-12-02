// pos.till-orders.options — a dish with a required choice (Rice Choice), then a kitchen note and Hold.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { MENU, OptionsSheet, OrderScreen, PosScreen, pulse } from '../screens.jsx';

const machboos = MENU.find((d) => d.id === 'machboos');

export default function Options() {
  const s = useStage();
  const pressed = (st, f) => s.after(st, f) && !s.after(st, f + 6);
  const sheet = s.after(3, 32) ? 1 - s.prog(3, 32, 12) : s.prog(1, 16, 14);
  const added = s.after(3, 34);
  const note = s.typed('No onions, please', 4, 20, 14);
  const lines = added
    ? [{ ...machboos, price: 4.8, qty: 1, mods: 'Brown Rice', note, hold: s.after(5, 16) }]
    : [];
  return (
    <>
      <PosScreen floor={{ selected: 'T-1' }} bill={{ mode: 'session', table: 'T-1' }}>
        <OrderScreen
          open={1}
          o={{
            title: 'T-1',
            lines,
            noteFocus: s.after(4, 16) && !s.after(5, 8) ? 0 : null,
            glow: { 'dish-machboos': pulse(s, 0, 20, 60) },
            pressed: pressed(1, 14) ? 'dish-machboos' : null,
          }}
        />
        <OptionsSheet open={sheet} v={{ chosen: s.after(2, 42) ? 1 : null, pressed: pressed(3, 30) }} />
      </PosScreen>
      <Finger
        moves={[
          [0, 30, 'dish-machboos', false],
          [1, 14, 'dish-machboos'],
          [2, 12, 'opt-group', false],
          [2, 40, 'opt-1'],
          [3, 30, 'opt-add'],
          [4, 16, 'tl-note-0'],
          [5, 14, 'tl-hold-0'],
        ]}
      />
    </>
  );
}
