// qr.guest-paying.pay-online — Pay online on the order page → secure card payment → Payment confirmed → Paid.
// The card window itself belongs to the payment provider and is not re-created (not seen live).
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from '../guest-ordering/labels.js';
import { Fabs, GuestScreen, StatusPage, Toast, during, useG, useScroll } from '../guest-ordering/screens.jsx';

function Confirmed({ show }) {
  const { t } = useG();
  return <Toast show={show}>{t(L.paymentConfirmed)}</Toast>;
}

export default function PayOnline() {
  const s = useStage();
  const scroll = useScroll([[0, 8, 'pay-online', 16, 580], [3, 0, 'st-paid', 16, 300], [4, 0, 'view-receipt', 16, 600]]);
  const paid = s.after(2, 6);
  const st = {
    at: 3,
    paid,
    paidIn: s.prog(2, 6, 12),
    processing: s.after(1, 18),
    pressPay: during(s, 1, 16, 22),
    glowPaid: during(s, 3, 14, 100),
    pressReceipt: during(s, 4, 22, 28),
  };
  return (
    <>
      <GuestScreen>
        <StatusPage scroll={scroll} st={st} />
        <Fabs />
        <Confirmed show={s.after(3, 10) ? 1 - s.prog(3, 10, 10) : s.prog(2, 8, 10)} />
      </GuestScreen>
      <Finger
        moves={[
          [0, 36, 'pay-online', false],
          [1, 16, 'pay-online'],
          [3, 20, 'st-paid', false],
          [4, 22, 'view-receipt'],
        ]}
      />
    </>
  );
}
