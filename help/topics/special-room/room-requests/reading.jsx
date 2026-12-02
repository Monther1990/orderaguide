// special-room.room-requests.reading — what is on a request card: the table, minutes waited (red
// from 10 min), the WAITING / IN PROGRESS tag, who asked (Guest / Till / Waiter / Order), the lines
// and the guest's note, and the "{n} waiting" count in the top bar.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { Queue, REQUESTS, RequestCard, RoomShell, hold } from './screens.jsx';

export default function Reading() {
  const s = useStage();
  const hl = (id) => {
    if (id === 'r9') return { table: hold(s, 1, 10), timer: hold(s, 1, 34), badge: hold(s, 3, 10), source: hold(s, 4, 10), lines: hold(s, 5, 10), note: hold(s, 5, 36) };
    if (id === 'r5') return { timer: hold(s, 2, 10), badge: hold(s, 3, 40) };
    if (id === 'r12') return { source: hold(s, 4, 40) };
    return {};
  };
  return (
    <>
      <RoomShell st={{ count: REQUESTS.length, mode: 'both', glow: { count: hold(s, 6, 10) } }}>
        <Queue>
          {REQUESTS.map((r) => (
            <RequestCard key={r.id} r={r} o={{ hl: hl(r.id), canPrint: true }} />
          ))}
        </Queue>
      </RoomShell>
      <Finger
        moves={[
          [0, 30, 'r5-card', false],
          [1, 12, 'r9-table', false],
          [1, 36, 'r9-timer', false],
          [2, 12, 'r5-timer', false],
          [3, 12, 'r9-badge', false],
          [3, 42, 'r5-badge', false],
          [4, 12, 'r9-source', false],
          [4, 42, 'r12-source', false],
          [5, 12, 'r9-lines', false],
          [5, 38, 'r9-note', false],
          [6, 12, 'count', false],
        ]}
      />
    </>
  );
}
