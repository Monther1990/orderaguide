// qr.guest-ordering.place-order — order bar → cart → kitchen note → tip → Place order → review → Confirm.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from './labels.js';
import { BrowsePage, CartSheet, Fabs, GuestScreen, OrderBar, ReviewSheet, StatusPage, Toast, during, useG, useScroll } from './screens.jsx';

function Placed({ show }) {
  const { t } = useG();
  return <Toast show={show} italic>{t(L.orderPlaced)}</Toast>;
}

export default function PlaceOrder() {
  const s = useStage();
  const pageScroll = useScroll([[0, 0, 'sec-mains', 1, 150]]);
  const cartScroll = useScroll([
    [2, 0, 'cart-notes', 16, 300],
    [3, 0, 'tip-10', 16, 330],
    [3, 40, 'cart-total', 16, 620],
    [4, 0, 'place-order', 14, 730],
  ]);
  const sent = s.after(5, 26);
  const tip = s.after(3, 22) ? 0.1 : 0;
  const note = s.typed(s.ar ? 'بدون بصل من فضلك.' : 'No onions, please.', 2, 26, 16);
  const cart = {
    scroll: cartScroll,
    note,
    noteFocus: s.after(2, 22) && !s.after(3, 10),
    tip,
    pressed: during(s, 4, 20, 26),
  };
  return (
    <>
      <GuestScreen>
        {sent ? (
          <>
            <StatusPage st={{ at: 0, tip, glowSteps: during(s, 6, 10, 90) }} />
            <Fabs />
            <Placed show={s.after(5, 70) ? 1 - s.prog(5, 70, 10) : s.prog(5, 30, 10)} />
          </>
        ) : (
          <>
            <BrowsePage scroll={pageScroll} st={{ count: 1 }} />
            <Fabs bar />
            <OrderBar count={1} total={4.8} glow={during(s, 0, 16, 90)} pressed={during(s, 1, 14, 20)} />
            <CartSheet open={s.prog(1, 16, 14)} st={cart} />
            <ReviewSheet open={s.prog(4, 22, 14)} st={{ tip, note, pressed: during(s, 5, 20, 26) }} />
          </>
        )}
      </GuestScreen>
      <Finger
        moves={[
          [0, 24, 'order-bar', false],
          [1, 14, 'order-bar'],
          [2, 20, 'cart-notes'],
          [3, 20, 'tip-10'],
          [3, 58, 'cart-total', false],
          [4, 20, 'place-order'],
          [5, 20, 'confirm-order'],
          [6, 16, 'st-steps', false],
        ]}
      />
    </>
  );
}
