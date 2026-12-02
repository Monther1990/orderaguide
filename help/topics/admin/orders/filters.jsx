// admin.orders.filters — Status chips: Open, Bill requested, Calling, Empty, All.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { LiveFloor, OrdersScreen, PanelNote } from './screens.jsx';
import { L } from './labels.js';

export default function Filters() {
  const s = useStage();
  const filter = s.after(5, 15) ? 'all' : s.after(4, 15) ? 'empty' : s.after(3, 15) ? 'calling' : s.after(2, 15) ? 'bill' : s.after(1, 15) ? 'open' : 'all';
  // Phone: the chip row scrolls sideways to reach "Empty", then back to "All".
  const reach = s.ar ? 24 : 110; // how far the row must slide to show "Empty" (Arabic labels are shorter)
  const chipScroll = !s.phone ? 0 : s.after(5, 0) ? (1 - s.prog(5, 0, 10)) * reach : s.prog(3, 0, 10) * reach;
  return (
    <>
      <OrdersScreen tab="live" floor={<LiveFloor filter={filter} chipScroll={chipScroll} />} panel={<PanelNote>{s.tx(L.selectTable)}</PanelNote>} />
      <Finger
        moves={[
          [0, 30, 'chip-all', false],
          [1, 14, 'chip-open'],
          [2, 14, 'chip-bill'],
          [3, 14, 'chip-calling'],
          [4, 14, 'chip-empty'],
          [5, 14, 'chip-all'],
        ]}
      />
    </>
  );
}
