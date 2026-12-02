// admin.reservations.manage — Moving bookings along on the day: confirm, seat, complete, no-show, cancel.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { NOV, ReservationsPage } from './screens.jsx';

export default function ManageReservations() {
  const s = useStage();
  const P = s.phone ? 430 : 0;
  const [c0, c1, c2] = NOV[8];
  const status0 = s.after(3, 52) ? 'completed' : s.after(3, 18) ? 'seated' : c0.status;
  const status1 = s.after(4, 18) ? 'noshow' : s.after(1, 22) ? 'confirmed' : c1.status;
  const status2 = s.after(5, 18) ? 'cancelled' : c2.status;
  const days = { ...NOV, 8: [{ ...c0, status: status0 }, { ...c1, status: status1 }, { ...c2, status: status2 }] };
  let hiCard = -1;
  if (s.after(1, 0) && !s.after(3, 0)) hiCard = 1;
  else if (s.after(3, 0) && !s.after(4, 0)) hiCard = 0;
  else if (s.after(4, 0) && !s.after(5, 0)) hiCard = 1;
  else if (s.after(5, 0)) hiCard = 2;
  return (
    <>
      <ReservationsPage st={{ month: 'nov', days, selected: s.after(0, 26) ? 8 : 7, scroll: P * s.prog(0, 32, 16), hiCard }} />
      <Finger
        moves={[
          [0, 24, 'day-8'],
          [1, 20, 'card-1-confirm'],
          [2, 14, 'card-1-seat', false],
          [2, 32, 'card-1-noShow', false],
          [2, 50, 'card-1-cancel', false],
          [3, 16, 'card-0-seat'],
          [3, 50, 'card-0-complete'],
          [4, 16, 'card-1-noShow'],
          [5, 16, 'card-2-cancel'],
        ]}
      />
    </>
  );
}
