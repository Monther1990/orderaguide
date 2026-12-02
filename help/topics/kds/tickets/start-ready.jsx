// kds.tickets.start-ready — a new ticket arrives (NEW), "Start preparing" turns it amber
// (PREPARING, the button becomes "Mark ready"), "Mark ready" turns it green and it leaves the board.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { Board, KdsShell, TICKETS, Ticket, hold } from './screens.jsx';

export default function StartReady() {
  const s = useStage();
  const status7 = s.after(3, 22) ? 'ready' : s.after(1, 22) ? 'preparing' : 'new';
  const exit7 = s.prog(4, 30, 24);
  const list = TICKETS.filter((t) => t.id !== 't7' || exit7 < 1);
  const o = (id) => {
    if (id === 't2') return { enter: s.prog(0, 16, 16), hl: { badge: hold(s, 0, 30) } };
    if (id === 't7') {
      return {
        status: status7,
        exit: exit7,
        pressed: (s.after(1, 16) && !s.after(1, 22)) || (s.after(3, 16) && !s.after(3, 22)),
        hl: { badge: hold(s, 2, 8) + (s.step === 4 ? 1 - s.prog(4, 26, 6) : 0) },
      };
    }
    return {};
  };
  return (
    <>
      <KdsShell>
        <Board>
          {list.map((t) => (
            <Ticket key={t.id} t={t} o={o(t.id)} />
          ))}
        </Board>
      </KdsShell>
      <Finger
        moves={[
          [0, 34, 't2-badge', false],
          [1, 20, 't7-btn'],
          [2, 12, 't7-badge', false],
          [3, 20, 't7-btn'],
          [4, 8, 't7-badge', false],
        ]}
      />
    </>
  );
}
