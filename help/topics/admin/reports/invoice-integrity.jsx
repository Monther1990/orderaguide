// admin.reports.invoice-integrity — Invoice Integrity Check: intact / skipped numbers, the Bill dialog.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { BillDialog, Catalogue, IntegrityReport, ReportsPage, scrollPath } from './screens.jsx';

export default function InvoiceIntegrity() {
  const s = useStage();
  const onReport = s.after(0, 38);
  const hlRows = s.after(1, 6) && !s.after(2, 0) ? [7, 8, 9] : s.after(2, 6) && !s.after(3, 0) ? [0, 1, 2, 3, 4, 5, 6] : [];
  const x = s.phone ? scrollPath(s, [[1, 0, 440], [3, 0, 502]], 14) : 0;
  const dialog = s.after(5, 16) ? 1 - s.prog(5, 16, 10) : s.prog(3, 18, 12);
  return (
    <>
      <ReportsPage>
        {onReport ? <IntegrityReport hlRows={hlRows} x={x} /> : <Catalogue q={s.after(0, 10) ? s.typed('integrity', 0, 12, 20) : ''} qFocus={s.after(0, 8)} />}
      </ReportsPage>
      <BillDialog open={dialog} hlSeal={s.after(4, 6)} />
      <Finger
        moves={[
          [0, 8, 'rep-search'],
          [0, 36, 'sug-0'],
          [1, 24, 'int-st-8', false],
          [2, 24, 'int-st-3', false],
          [3, 16, 'int-view-7'],
          [4, 16, 'bill-seal', false],
          [5, 14, 'bill-close'],
        ]}
      />
    </>
  );
}
