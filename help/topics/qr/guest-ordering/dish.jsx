// qr.guest-ordering.dish — the dish sheet: details, allergen, required choice, quantity, Add to order.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { BrowsePage, DishSheet, Fabs, GuestScreen, OrderBar, during, useScroll } from './screens.jsx';

export default function Dish() {
  const s = useStage();
  const pageScroll = useScroll([[0, 0, 'sec-mains', 1, 150]]);
  const sheetScroll = useScroll([[2, 0, 'dish-group', 16, 380], [4, 0, 'qty-row', 14, 600]]);
  const added = s.after(5, 22);
  const qty = s.after(4, 26) ? 2 : 1;
  const sheet = {
    scroll: sheetScroll,
    choice: s.after(3, 18) ? 1 : -1,
    warn: s.after(2, 42) && !s.after(3, 18),
    flash: during(s, 2, 42, 54),
    qty,
    plusPressed: during(s, 4, 24, 30),
    pressed: during(s, 5, 16, 22),
    glowAllergen: during(s, 1, 8, 100),
  };
  const bar = s.prog(5, 30, 12);
  return (
    <>
      <GuestScreen>
        <BrowsePage scroll={pageScroll} st={{ count: added ? 2 : 0 }} />
        <Fabs bar={bar > 0} />
        <OrderBar show={bar} count={2} total={9.6} flash={during(s, 5, 30, 46)} />
        <DishSheet open={added ? 1 - s.prog(5, 22, 12) : s.prog(0, 2, 14)} st={sheet} />
      </GuestScreen>
      <Finger
        moves={[
          [0, 30, 'dish-name', false],
          [1, 16, 'dish-allergen', false],
          [2, 40, 'dish-add'],
          [3, 16, 'opt-1'],
          [4, 24, 'qty-plus'],
          [5, 16, 'dish-add'],
          [5, 44, 'order-bar', false],
        ]}
      />
    </>
  );
}
