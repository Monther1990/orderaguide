// qr.guest-paying.pay-waiter — Pay with a waiter: staff are told, the page says a waiter is on the way.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from '../guest-ordering/labels.js';
import { Fabs, GuestScreen, StatusPage, Toast, during, useG, useScroll } from '../guest-ordering/screens.jsx';

function Sent({ show }) {
  const { t } = useG();
  return <Toast show={show}>{t(L.payWaiterSent)}</Toast>;
}

export default function PayWaiter() {
  const s = useStage();
  const scroll = useScroll([[0, 8, 'pay-waiter', 16, 560]]);
  const st = {
    at: 3,
    waiter: s.after(1, 20),
    waiterIn: s.prog(1, 20, 12),
    pressWaiter: during(s, 1, 16, 22),
    glowWaiter: during(s, 2, 10, 100),
    glowMore: during(s, 3, 10, 100),
  };
  return (
    <>
      <GuestScreen>
        <StatusPage scroll={scroll} st={st} />
        <Fabs />
        <Sent show={s.after(2, 50) ? 1 - s.prog(2, 50, 10) : s.prog(1, 22, 10)} />
      </GuestScreen>
      <Finger
        moves={[
          [0, 36, 'pay-waiter', false],
          [1, 16, 'pay-waiter'],
          [2, 16, 'waiter-done', false],
          [3, 16, 'order-more', false],
        ]}
      />
    </>
  );
}
