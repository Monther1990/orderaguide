// admin.refunds.approve — Approving a pending refund (credit note issued) or rejecting it with a reason.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from './labels.js';
import { LIVE_ROWS, P2_ROW, REQ_ROW, RefundsPage, RejectDrawer } from './screens.jsx';

export default function ApproveRefund() {
  const s = useStage();
  const approved = s.after(2, 18);
  const rejected = s.after(5, 18);
  const req = approved ? { ...REQ_ROW, status: 'processed', cn: 'CN-NA-000003' } : REQ_ROW;
  const p2 = rejected ? { ...P2_ROW, status: 'rejected' } : P2_ROW;
  let filter = s.after(0, 26) ? 'pending' : 'all';
  if (s.after(6, 18)) filter = 'all';
  // Rows that just left the "Pending" list stay a moment, fading, before they disappear.
  const rows = [req, p2, ...LIVE_ROWS];
  const keepReq = filter === 'pending' && approved && !s.after(2, 54);
  const keepP2 = filter === 'pending' && rejected && !s.after(5, 54);
  const shown = rows.map((r) => ((r.id === 'req' && keepReq) || (r.id === 'p2' && keepP2) ? { ...r, keep: true } : r));
  const fade = filter === 'pending' ? { req: approved ? 1 - s.prog(2, 40, 12) : 1, p2: rejected ? 1 - s.prog(5, 40, 12) : 1 } : {};
  let hiRow = null;
  if (s.after(1, 0) && !s.after(3, 0)) hiRow = 'req';
  else if (s.after(3, 0) && !s.after(6, 0)) hiRow = 'p2';
  const toastCn = s.after(3, 10) ? 0 : s.prog(2, 22, 10);
  const toastRej = s.after(6, 10) ? 0 : s.prog(5, 24, 10);
  const hscroll = s.phone ? (s.after(6, 0) ? 1 - s.prog(6, 30, 12) : s.prog(1, 0, 14)) : 0;
  const rj = {
    open: s.after(5, 16) ? 1 - s.prog(5, 16, 12) : s.prog(3, 18, 14),
    order: P2_ROW.order,
    reason: s.typed('Guest ate the meal', 4, 14, 16),
    reasonFocus: s.after(4, 10) && !s.after(5, 8),
    ready: s.after(4, 18),
    pressed: s.after(5, 12) && !s.after(5, 18),
  };
  return (
    <>
      <RefundsPage st={{ filter, rows: shown, hiRow, hscroll, fade }} />
      <RejectDrawer st={rj} />
      <Toast show={toastCn}>{s.tx(L.cnIssued).replace('{cn}', 'CN-NA-000003')}</Toast>
      <Toast show={toastRej}>{s.tx(L.refundRejected)}</Toast>
      <Finger
        moves={[
          [0, 24, 'filter-pending'],
          [1, 24, 'approve-req', false],
          [1, 44, 'reject-req', false],
          [2, 16, 'approve-req'],
          [3, 16, 'reject-p2'],
          [4, 10, 'rj-reason'],
          [5, 12, 'rj-submit'],
          [6, 16, 'filter-all'],
          [6, 50, 'status-req', false],
        ]}
      />
    </>
  );
}
