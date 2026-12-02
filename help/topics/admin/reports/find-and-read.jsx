// admin.reports.find-and-read — Searching the report library, opening a report, changing its dates.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { Catalogue, ReportsPage, VatReport } from './screens.jsx';

export default function FindAndRead() {
  const s = useStage();
  const onReport = s.after(2, 18) && !s.after(5, 18);
  const q = s.after(1, 10) && !s.after(2, 18) ? s.typed('vat', 1, 12, 8) : '';
  const fromTyping = s.after(4, 12);
  return (
    <>
      <ReportsPage>
        {onReport ? (
          <VatReport
            from={fromTyping ? s.typed('01/11/2026', 4, 14, 24) : '02/11/2026'}
            fromFocus={fromTyping && !s.after(4, 44)}
            range={s.after(4, 40) ? '2026-11-01 → 2026-12-02' : '2026-11-02 → 2026-12-02'}
            hl={s.after(3, 6) && !s.after(4, 0)}
          />
        ) : (
          <Catalogue q={q} qFocus={s.after(1, 8) && !s.after(2, 18)} />
        )}
      </ReportsPage>
      <Finger
        moves={[
          [0, 40, 'rep-search', false],
          [1, 8, 'rep-search'],
          [2, 14, 'sug-0'],
          [3, 24, 'rep-table', false],
          [4, 10, 'rep-from'],
          [5, 14, 'rep-back'],
        ]}
      />
    </>
  );
}
