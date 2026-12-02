// admin.shifts.z-report — Checking one cashier shift and its Z-report.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { DateField, ShiftsList, ShiftsPage, ZReport } from './screens.jsx';
import { L } from './labels.js';

export default function ZReportTopic() {
  const s = useStage();
  const calOpen = s.after(1, 52) ? 0 : s.prog(1, 16, 8);
  const picked = s.after(1, 52);
  const filter = (
    <DateField
      value={picked ? '07/11/2026' : ''}
      placeholder={s.tx(L.datePh)}
      tid="date-filter"
      active={calOpen > 0}
      width={s.phone ? 240 : 216}
      calAlign={s.phone ? 'start' : 'end'}
      cal={{ open: calOpen, month: s.after(1, 34) ? 'nov' : 'dec', selected: s.after(1, 34) ? (s.after(1, 50) ? 7 : undefined) : 2 }}
    />
  );
  const zFocus = s.after(4, 14) && !s.after(5, 0) ? (s.after(4, 58) ? 'disc' : s.after(4, 36) ? 'counted' : 'opening') : undefined;
  return (
    <>
      <ShiftsPage tab="shifts" filter={filter}>
        <ShiftsList st={{ only7: picked, focus: s.after(2, 14) && !s.after(3, 16) ? 1 : s.after(3, 16) ? 0 : undefined }} />
      </ShiftsPage>
      <ZReport st={{ open: s.after(6, 16) ? 1 - s.prog(6, 16, 12) : s.prog(3, 18, 14), focus: zFocus }} />
      <Finger
        moves={[
          [0, 30, 'row-2', false],
          [1, 14, 'date-filter'],
          [1, 32, 'cal-prev'],
          [1, 50, 'cal-day-7'],
          [2, 14, 'disc-1', false],
          [3, 16, 'zr-0'],
          [4, 14, 'zl-opening', false],
          [4, 36, 'zl-counted', false],
          [4, 58, 'zl-disc', false],
          [5, 14, 'z-export', false],
          [6, 14, 'z-close'],
        ]}
      />
    </>
  );
}
