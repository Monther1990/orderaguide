// admin.reservations.calendar — Reading the booking calendar: months, day counts, the day list, statuses.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { NOV, ReservationsPage } from './screens.jsx';

export default function Calendar() {
  const s = useStage();
  const P = s.phone ? 430 : 0; // phone: the day list sits under the calendar
  const inNov = s.after(1, 18);
  let selected = 2;
  let listMonth = 'dec';
  if (s.after(3, 16)) { selected = 8; listMonth = 'nov'; }
  if (s.after(5, 26)) selected = 2;
  const scroll = P * (s.prog(3, 22, 16) - s.prog(5, 0, 14) + s.prog(5, 30, 16));
  const hiCard = s.after(4, 0) && !s.after(5, 0) ? (s.after(4, 38) ? 1 : 0) : s.after(5, 50) ? 1 : -1;
  return (
    <>
      <ReservationsPage
        st={{ month: inNov ? 'nov' : 'dec', days: inNov ? NOV : {}, selected, listMonth, listDays: listMonth === 'nov' ? NOV : {}, scroll, hiCard }}
      />
      <Finger
        moves={[
          [0, 36, 'day-2', false],
          [1, 16, 'month-prev'],
          [1, 46, 'month-next', false],
          [2, 16, 'day-7', false],
          [3, 14, 'day-8'],
          [4, 12, 'card-0', false],
          [4, 40, 'card-1', false],
          [5, 24, 'day-2'],
          [5, 52, 'card-1', false],
        ]}
      />
    </>
  );
}
