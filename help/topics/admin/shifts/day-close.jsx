// admin.shifts.day-close — Counting the drawer and closing the day.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { DayCloseView, ShiftsList, ShiftsPage } from './screens.jsx';
import { L } from './labels.js';

export default function DayClose() {
  const s = useStage();
  const onDay = s.after(0, 26);
  const S = s.phone ? { a: 400, b: 460, c: 820 } : { a: 160, b: 200, c: 560 };
  const scroll = s.after(6, 24)
    ? S.b + (S.c - S.b) * s.prog(6, 24, 16)
    : s.after(5, 0)
      ? S.a + (S.b - S.a) * s.prog(5, 0, 12)
      : S.a * s.prog(4, 0, 14);
  const focus = s.after(1, 14) && !s.after(2, 0)
    ? (s.after(1, 54) ? 'refunds' : s.after(1, 34) ? 'card' : 'collected')
    : s.after(2, 14) && !s.after(3, 0) ? 'expected' : s.after(3, 14) && !s.after(4, 0) ? 'tabs' : undefined;
  const st = {
    day: 'today',
    focus,
    cash: s.typed('25.720', 4, 24, 10),
    cashFocus: s.after(4, 21) && !s.after(4, 48),
    card: s.typed('0.000', 4, 54, 10),
    cardFocus: s.after(4, 51) && !s.after(5, 10),
    balanced: s.after(4, 44),
    notes: s.typed('2 tabs carried to tomorrow', 5, 18, 18),
    notesFocus: s.after(5, 15) && !s.after(6, 10),
    pressed: s.after(6, 14) && !s.after(6, 20),
    newRow: s.prog(6, 34, 12),
  };
  const toast = s.after(6, 80) ? 1 - s.prog(6, 80, 10) : s.prog(6, 18, 10);
  return (
    <>
      <ShiftsPage tab={onDay ? 'dayclose' : 'shifts'} scroll={onDay ? scroll : 0}>
        {onDay ? <DayCloseView st={st} /> : <ShiftsList />}
      </ShiftsPage>
      <Toast show={toast}>{s.tx(L.dayClosed)}</Toast>
      <Finger
        moves={[
          [0, 24, 'tab-dayclose'],
          [1, 14, 'stat-collected', false],
          [1, 34, 'stat-card', false],
          [1, 54, 'stat-refunds', false],
          [2, 14, 'stat-expected', false],
          [3, 14, 'open-tabs', false],
          [4, 20, 'in-cash'],
          [4, 50, 'in-card'],
          [5, 14, 'in-notes'],
          [6, 14, 'close-day'],
          [6, 60, 'close-0', false],
        ]}
      />
    </>
  );
}
