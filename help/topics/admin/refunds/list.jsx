// admin.refunds.list — Reading the refunds list and its status filters.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { LIVE_ROWS, RefundsPage } from './screens.jsx';

export default function RefundsList() {
  const s = useStage();
  let filter = 'all';
  if (s.after(3, 18)) filter = 'pending';
  if (s.after(4, 18)) filter = 'rejected';
  if (s.after(5, 18)) filter = 'all';
  const hiRow = s.after(1, 0) && !s.after(3, 0) ? 'l1' : null;
  const hscroll = s.phone ? s.prog(2, 0, 14) - s.prog(3, 0, 10) : 0;
  return (
    <>
      <RefundsPage st={{ filter, rows: LIVE_ROWS, hiRow, hscroll }} />
      <Finger
        moves={[
          [0, 40, 'row-l2', false],
          [1, 14, 'row-l1', false],
          [2, 20, 'status-l1', false],
          [3, 16, 'filter-pending'],
          [4, 16, 'filter-rejected'],
          [5, 16, 'filter-all'],
        ]}
      />
    </>
  );
}
