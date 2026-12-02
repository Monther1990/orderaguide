// admin.refunds.creditnote — Finding a processed refund and printing its credit note.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { CreditNoteSlip, LIVE_ROWS, RefundsPage } from './screens.jsx';

export default function CreditNote() {
  const s = useStage();
  const filter = s.after(0, 26) ? 'processed' : 'all';
  const hscroll = s.phone ? s.prog(1, 0, 14) : 0;
  return (
    <>
      <RefundsPage
        st={{
          filter, rows: LIVE_ROWS, hscroll,
          hiRow: s.after(1, 0) ? 'l1' : null,
          pressPrint: s.after(2, 16) && !s.after(2, 22) ? 'l1' : null,
        }}
      />
      <CreditNoteSlip show={s.prog(2, 20, 14)} hi={s.after(4, 4) ? 'total' : null} />
      <Finger
        moves={[
          [0, 24, 'filter-processed'],
          [1, 20, 'status-l1', false],
          [2, 16, 'print-l1'],
          [3, 14, 'slip-head', false],
          [4, 14, 'slip-total', false],
        ]}
      />
    </>
  );
}
