// qr.guest-ordering.order-status — the order page: number, progress dots, minutes left, bill, Order more.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { BrowsePage, Fabs, GuestScreen, StatusPage, during, useScroll } from './screens.jsx';

export default function OrderStatus() {
  const s = useStage();
  const scroll = useScroll([[3, 0, 'st-items', 16, 220], [4, 0, 'order-more', 14, 620]]);
  const back = s.after(4, 24);
  const at = s.after(1, 60) ? 2 : s.after(1, 30) ? 1 : 0;
  const st = {
    at,
    glowSteps: during(s, 1, 8, 100),
    glowMinutes: during(s, 2, 8, 100),
    glowItems: during(s, 3, 14, 100),
    pressMore: during(s, 4, 20, 26),
  };
  return (
    <>
      <GuestScreen>
        {back ? <BrowsePage st={{}} /> : <StatusPage scroll={scroll} st={st} />}
        <Fabs />
      </GuestScreen>
      <Finger
        moves={[
          [0, 24, 'st-head', false],
          [1, 16, 'st-steps', false],
          [2, 16, 'st-minutes', false],
          [3, 20, 'st-items', false],
          [4, 20, 'order-more'],
        ]}
      />
    </>
  );
}
