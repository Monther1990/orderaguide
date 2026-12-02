// waiter.floor.seat — seat guests at a free table: open it, Seat guests, pick the count, Seat table.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { FloorScreen, GuestsSheet, TableSheet, withTable } from './screens.jsx';

export default function Seat() {
  const s = useStage();
  const seated = s.after(5, 18);
  const closing = s.after(6, 18);
  const tables = seated ? withTable('T-3', { total: 0, min: 0, pax: 4 }) : undefined;
  const name = s.typed(s.ar ? 'ضيف تجريبي' : 'Demo Guest', 4, 34, 12);
  return (
    <>
      <FloorScreen tables={tables} glow={{ 'T-3': s.after(6, 30) ? 0.8 : 0 }} />
      <TableSheet
        st={{
          open: closing ? 1 - s.prog(6, 18, 12) : s.prog(1, 18, 14),
          n: 'T-3', mode: seated ? 'empty' : 'free', pax: 4,
        }}
      />
      <GuestsSheet
        st={{
          open: seated ? 1 - s.prog(5, 18, 12) : s.prog(2, 18, 14),
          n: 'T-3', mode: 'seat', chosen: s.after(3, 18) ? 4 : null,
          details: s.prog(4, 18, 10), name, nameFocus: s.after(4, 20) && !s.after(5, 10),
          pressed: s.after(5, 14) && !s.after(5, 20),
        }}
      />
      <Finger
        moves={[
          [0, 44, 'table-T-3', false],
          [1, 16, 'table-T-3'],
          [2, 16, 'seat-guests'],
          [3, 16, 'pax-4'],
          [4, 16, 'add-guest'],
          [4, 32, 'guest-name', false],
          [5, 16, 'guests-save'],
          [6, 16, 'sheet-close'],
          [6, 40, 'table-T-3', false],
        ]}
      />
    </>
  );
}
