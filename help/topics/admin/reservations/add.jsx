// admin.reservations.add — Writing down a new table booking from the "New reservation" drawer.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { NewReservationDrawer, ReservationsPage } from './screens.jsx';

const NEW = { name: 'Guest A. Salmi', guests: 4, table: 'T-7', time: '08:00 PM', status: 'pending' };

export default function AddReservation() {
  const s = useStage();
  const P = s.phone ? 400 : 0;
  const saved = s.after(7, 20);
  const days = saved ? { 12: [NEW] } : {};
  const open = s.after(7, 18) ? 1 - s.prog(7, 18, 12) : s.prog(2, 16, 14);
  const st = {
    open,
    name: s.typed('Guest A. Salmi', 3, 14),
    nameFocus: s.after(3, 12) && !s.after(3, 48),
    phone: s.typed('9000 0000', 3, 54, 12),
    phoneFocus: s.after(3, 50) && !s.after(4, 10),
    date: '12/12/2026',
    time: s.after(4, 20) ? '08:00 PM' : '07:00 PM',
    timeFocus: s.after(4, 16) && !s.after(4, 38),
    party: s.after(4, 44) ? '4' : '2',
    partyFocus: s.after(4, 40) && !s.after(5, 8),
    tableOpen: s.after(5, 36) ? 0 : s.prog(5, 14, 8),
    table: s.after(5, 36) ? 7 : 0,
    notes: s.typed('Birthday', 6, 16, 10),
    notesFocus: s.after(6, 12) && !s.after(7, 8),
    ready: s.after(3, 75),
    pressed: s.after(7, 14) && !s.after(7, 20),
  };
  return (
    <>
      <ReservationsPage
        st={{
          month: 'dec', days, selected: s.after(1, 16) ? 12 : 2,
          scroll: P * s.prog(7, 34, 16), pressNew: s.after(2, 14) && !s.after(2, 20),
          fadeIn: { 0: s.prog(7, 30, 12) }, hiCard: s.after(7, 44) ? 0 : -1,
        }}
      />
      <NewReservationDrawer st={st} />
      <Finger
        moves={[
          [0, 36, 'day-2', false],
          [1, 14, 'day-12'],
          [2, 14, 'new-res'],
          [3, 10, 'res-name'],
          [3, 50, 'res-phone'],
          [4, 16, 'res-time'],
          [4, 40, 'res-party'],
          [5, 12, 'res-table'],
          [5, 34, 'table-opt-7'],
          [6, 12, 'res-notes'],
          [7, 14, 'res-reserve'],
          [7, 58, 'card-0', false],
        ]}
      />
    </>
  );
}
