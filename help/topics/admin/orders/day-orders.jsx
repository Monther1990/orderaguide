// admin.orders.day-orders — Day orders tab: summary line, date picker, curbside cards, Today.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { Calendar, DayFloor, LiveFloor, NOV5_CARDS, OrdersScreen, PanelNote, TODAY_CARDS } from './screens.jsx';
import { L } from './labels.js';

export default function DayOrders() {
  const s = useStage();
  const day = s.after(0, 15);
  const nov = s.after(3, 42) && !s.after(5, 42);
  const open = s.after(5, 42) ? 1 - s.prog(5, 42, 8)
    : s.after(5, 12) ? s.prog(5, 14, 10)
      : s.after(3, 48) ? 1 - s.prog(3, 48, 8)
        : s.prog(2, 16, 10);
  const month = s.after(3, 16) && !s.after(5, 42) ? 'nov' : 'dec';
  const calDay = month === 'nov' ? (s.after(3, 42) ? 5 : null) : 2;
  const floor = day ? (
    <>
      <DayFloor
        date={nov ? '05/11/2026' : '02/12/2026'}
        summary={nov ? ['38', '1310.570'] : ['3', '31.500']}
        cards={nov ? NOV5_CARDS : TODAY_CARDS}
        dateFocus={open > 0}
        focusSummary={s.after(1, 10) && !s.after(2, 0)}
      />
      <Calendar month={month} day={calDay} open={open} />
    </>
  ) : <LiveFloor />;
  return (
    <>
      <OrdersScreen tab={day ? 'day' : 'live'} floor={floor} panel={<PanelNote>{s.tx(day ? L.selectTableDay : L.selectTable)}</PanelNote>} />
      <Finger
        moves={[
          [0, 14, 'tab-day'],
          [1, 14, 'day-summary', false],
          [2, 14, 'day-date'],
          [3, 14, 'cal-prev'],
          [3, 40, 'cal-day-5'],
          [3, 62, 'day-date', false],
          [4, 16, 'day-C-101', false],
          [5, 12, 'day-date'],
          [5, 40, 'cal-today'],
          [5, 64, 'day-date', false],
        ]}
      />
    </>
  );
}
