// admin.refunds.request — Requesting a full or partial refund for a paid order.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { LIVE_ROWS, NewRefundDrawer, REQ_ROW, RefundsPage } from './screens.jsx';

export default function RequestRefund() {
  const s = useStage();
  const saved = s.after(6, 20);
  const open = s.after(6, 18) ? 1 - s.prog(6, 18, 12) : s.prog(1, 16, 14);
  const st = {
    open,
    pickerOpen: s.after(2, 46) ? 0 : s.prog(2, 12, 8),
    query: s.typed('2612', 2, 22, 10),
    chosen: s.after(2, 46),
    partial: s.after(3, 36),
    amount: s.typed('2.000', 4, 14, 10),
    amountFocus: s.after(4, 10) && !s.after(5, 8),
    reason: s.typed('Dish arrived cold', 5, 14, 16),
    reasonFocus: s.after(5, 10) && !s.after(6, 8),
    ready: s.after(5, 20),
    pressed: s.after(6, 14) && !s.after(6, 20),
  };
  return (
    <>
      <RefundsPage
        st={{
          rows: saved ? [REQ_ROW, ...LIVE_ROWS] : LIVE_ROWS,
          fade: { req: s.prog(6, 30, 12) },
          hiRow: s.after(6, 30) ? 'req' : null,
          pressNew: s.after(1, 14) && !s.after(1, 20),
        }}
      />
      <NewRefundDrawer st={st} />
      <Finger
        moves={[
          [0, 40, 'row-l1', false],
          [1, 14, 'new-refund'],
          [2, 10, 'rf-order'],
          [2, 44, 'order-opt-0'],
          [3, 12, 'rf-full', false],
          [3, 34, 'rf-partial'],
          [4, 10, 'rf-amount'],
          [5, 10, 'rf-reason'],
          [6, 14, 'rf-submit'],
          [6, 56, 'row-req', false],
        ]}
      />
    </>
  );
}
