// qr.guest-paying.rewards — join the loyalty club from the order (email + mobile); points land when paying.
import { interpolate } from 'remotion';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { BrowsePage, CartSheet, Fabs, GuestScreen, OrderBar, RewardCard, StatusPage, during, useScroll } from '../guest-ordering/screens.jsx';

export default function Rewards() {
  const s = useStage();
  const pageScroll = useScroll([[0, 0, 'sec-mains', 1, 150]]);
  const cartScroll = useScroll([[0, 8, 'cart-rewards', 16, 420], [2, 0, 'place-order', 14, 730]]);
  const statusScroll = useScroll([[3, 0, 'st-paid', 1, 320]]);
  const paidView = s.after(3, 0);
  const email = s.typed('guest@example.com', 1, 18, 20);
  const phone = s.typed('9000 0000', 1, 58, 14);
  const count = Math.round(interpolate(s.frame, [s.at(3, 14), s.at(3, 44)], [0, 10], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  return (
    <>
      <GuestScreen>
        {paidView ? (
          <>
            <StatusPage scroll={statusScroll} st={{ at: 3, paid: true }} />
            <Fabs />
            <RewardCard open={s.prog(3, 6, 12)} count={count} />
          </>
        ) : (
          <>
            <BrowsePage scroll={pageScroll} st={{ count: 1 }} />
            <Fabs bar />
            <OrderBar count={1} total={4.8} />
            <CartSheet
              open={1}
              st={{
                scroll: cartScroll,
                glowRewards: during(s, 0, 30, 95),
                email,
                emailFocus: s.after(1, 16) && !s.after(1, 54),
                phone,
                phoneFocus: s.after(1, 54) && !s.after(2, 0),
              }}
            />
          </>
        )}
      </GuestScreen>
      <Finger
        moves={[
          [0, 40, 'cart-rewards', false],
          [1, 14, 'cart-email'],
          [1, 54, 'cart-phone'],
          [2, 24, 'place-order', false],
        ]}
      />
    </>
  );
}
