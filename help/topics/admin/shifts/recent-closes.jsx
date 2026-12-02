// admin.shifts.recent-closes — Reviewing past day closes and a past day's totals.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { DayCloseView, ShiftsPage } from './screens.jsx';

export default function RecentCloses() {
  const s = useStage();
  const R = s.phone ? 930 : 600;
  const scroll = s.after(4, 0) ? R * s.prog(4, 0, 14) : s.after(2, 0) ? R * (1 - s.prog(2, 0, 14)) : R * s.prog(0, 10, 16);
  const tableX = s.phone ? (s.after(4, 0) ? 566 * s.prog(4, 4, 12) : s.after(2, 0) ? 300 * (1 - s.prog(2, 0, 10)) : 300 * s.prog(1, 0, 12)) : 0;
  const calOpen = s.after(2, 60) ? 0 : s.prog(2, 26, 8);
  const st = {
    day: s.after(2, 60) ? 'nov7' : 'today',
    calOpen,
    calMonth: s.after(2, 44) ? 'nov' : 'dec',
    calSel: s.after(2, 44) ? (s.after(2, 58) ? 7 : undefined) : 2,
    focus: s.after(3, 14) && !s.after(4, 0) ? 'onaccount' : undefined,
    rowFocus: s.after(1, 10) && !s.after(2, 0) ? 0 : undefined,
    tableX,
  };
  return (
    <>
      <ShiftsPage tab="dayclose" scroll={scroll}>
        <DayCloseView st={st} />
      </ShiftsPage>
      <Finger
        moves={[
          [0, 36, 'recent-head', false],
          [1, 16, 'exp-0', false],
          [1, 34, 'cnt-0', false],
          [1, 52, 'var-0', false],
          [2, 24, 'dc-date'],
          [2, 42, 'cal-prev'],
          [2, 58, 'cal-day-7'],
          [3, 14, 'stat-onaccount', false],
          [4, 30, 'void-0', false],
        ]}
      />
    </>
  );
}
