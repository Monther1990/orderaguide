// admin.reports.export — Opening a report, rows per page, Export PDF / Export CSV.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { Catalogue, DailySalesReport, ReportsPage } from './screens.jsx';

export default function Export() {
  const s = useStage();
  const onReport = s.after(0, 36);
  const press = (st) => s.after(st, 14) && !s.after(st, 19);
  return (
    <>
      <ReportsPage>
        {onReport ? (
          <DailySalesReport
            pressed={{ pdf: press(3), csv: press(4) }}
            sizeOpen={s.after(2, 32) ? 0 : s.prog(2, 12, 8)}
            size={s.after(2, 32) ? 100 : 50}
          />
        ) : (
          <Catalogue hlCard={s.after(0, 22) ? 'Daily Sales Report' : null} />
        )}
      </ReportsPage>
      <Finger
        moves={[
          [0, 34, 'card-Daily Sales Report'],
          [1, 20, 'rep-rowsearch', false],
          [2, 10, 'rep-size'],
          [2, 30, 'size-opt-2'],
          [3, 14, 'rep-pdf'],
          [4, 14, 'rep-csv'],
        ]}
      />
    </>
  );
}
