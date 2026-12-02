// admin.menu.serving-hours — Serve a dish only between two times.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { ItemDrawer, MenuPage, SHUWA_FORM } from './screens.jsx';

export default function ServingHours() {
  const s = useStage();
  const saved = s.after(4, 30);
  const form = {
    ...SHUWA_FORM,
    open: saved ? 1 - s.prog(4, 30, 12) : s.prog(0, 34, 14),
    mode: 'edit',
    hours: s.after(1, 28),
    from: s.typed('12:00 PM', 2, 14, 12),
    until: s.typed('04:00 PM', 2, 46, 12),
    focus: s.after(2, 12) && !s.after(2, 38) ? 'from' : s.after(2, 44) && !s.after(2, 72) ? 'until' : null,
    hi: s.step === 3 ? 'hours' : null,
    ready: true,
    pressed: s.after(4, 24) && !s.after(4, 30) ? 'save' : null,
    scroll: [
      ['hours', s.prog(1, 0, 16), 150],
      ['footer', s.prog(4, 0, 16), 0],
    ],
  };
  const st = {
    focusRow: saved ? 7 : null,
    hscroll: s.phone ? 0 : s.prog(0, 4, 14) * (1 - s.prog(4, 32, 14)),
    pressed: s.after(0, 30) && !s.after(0, 36) ? 'edit-7' : null,
    pageScroll: s.phone ? [['card-7', s.prog(0, 0, 16), 160]] : [],
  };
  return (
    <>
      <MenuPage st={st} />
      <ItemDrawer st={form} />
      <Finger
        moves={[
          [0, 30, 'edit-7'],
          [1, 26, 'f-hours'],
          [2, 12, 'f-from'],
          [2, 44, 'f-until'],
          [3, 20, 'f-hours-help', false],
          [4, 24, 'f-save'],
          [4, 52, 'row-7', false],
        ]}
      />
    </>
  );
}
