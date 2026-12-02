// kds.tickets.reading — what is on a kitchen ticket: table, KOT number, time, dishes and extras,
// the colour-changing timer (WAITING → DELAYED → URGENT) and the green "Paid · finish & serve" tag.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { Board, KdsShell, TICKETS, Ticket, hold, pulse } from './screens.jsx';

export default function Reading() {
  const s = useStage();
  const hl = (id) => {
    if (id === 't7') return { table: hold(s, 1, 10), kot: hold(s, 1, 26), items: hold(s, 2, 10) * 0.6, mods: hold(s, 2, 34), timer: pulse(s, 3, 12, 30) };
    if (id === 't105') return { timer: pulse(s, 3, 40, 30), paid: hold(s, 5, 12) };
    if (id === 't4') return { timer: pulse(s, 3, 68, 30) + hold(s, 4, 10) };
    return {};
  };
  return (
    <>
      <KdsShell>
        <Board>
          {TICKETS.map((t) => (
            <Ticket key={t.id} t={t} o={{ hl: hl(t.id) }} />
          ))}
        </Board>
      </KdsShell>
      <Finger
        moves={[
          [0, 30, 't4-card', false],
          [1, 12, 't7-table', false],
          [1, 30, 't7-kot', false],
          [2, 14, 't7-item-0', false],
          [2, 36, 't7-mod-1', false],
          [3, 14, 't7-timer', false],
          [3, 42, 't105-timer', false],
          [3, 70, 't4-timer', false],
          [5, 14, 't105-paid', false],
        ]}
      />
    </>
  );
}
