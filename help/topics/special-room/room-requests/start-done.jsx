// special-room.room-requests.start-done — a new request rings in (WAITING), "Start" turns it amber
// (IN PROGRESS, the Start button goes), "Done" takes it off the screen and the count drops. "Done"
// also works straight from WAITING. When everything is done: "Nothing waiting. The room is clear."
import { Finger, useStage } from '../../../ui/stage.jsx';
import { Empty, NEW_REQUEST, Queue, REQUESTS, RequestCard, RoomShell, hold, pulse } from './screens.jsx';

export default function StartDone() {
  const s = useStage();
  const enter7 = s.prog(0, 16, 16);
  const status7 = s.after(1, 22) ? 'preparing' : 'new';
  const exit7 = s.prog(3, 24, 16);
  const exit12 = s.prog(5, 26, 16);
  const clear = s.prog(6, 8, 14);
  const all = [...REQUESTS, NEW_REQUEST];
  const exitOf = (id) => (id === 'r7' ? Math.max(exit7, clear) : id === 'r12' ? Math.max(exit12, clear) : clear);
  const list = all.filter((r) => (r.id !== 'r7' || s.after(0, 16)) && exitOf(r.id) < 1);
  const count = s.after(6, 14) ? 0 : 4 + (s.after(0, 16) ? 1 : 0) - (s.after(3, 24) ? 1 : 0) - (s.after(5, 26) ? 1 : 0);
  const o = (id) => {
    const base = { exit: exitOf(id), canPrint: true };
    if (id === 'r7') {
      return {
        ...base,
        enter: enter7,
        status: status7,
        chime: pulse(s, 0, 16, 24),
        pressed: { start: s.after(1, 20) && !s.after(1, 24), done: s.after(3, 20) && !s.after(3, 24) },
        hl: { badge: hold(s, 0, 30) + hold(s, 2, 8) },
      };
    }
    if (id === 'r12') return { ...base, pressed: { done: s.after(5, 22) && !s.after(5, 26) } };
    return base;
  };
  return (
    <>
      <RoomShell st={{ count, mode: 'both', glow: { count: hold(s, 4, 6) } }}>
        {list.length > 0 && (
          <Queue>
            {list.map((r) => (
              <RequestCard key={r.id} r={r} o={o(r.id)} />
            ))}
          </Queue>
        )}
        {s.after(6, 20) && <Empty show={s.prog(6, 20, 12)} />}
      </RoomShell>
      <Finger
        moves={[
          [0, 34, 'r7-badge', false],
          [1, 20, 'r7-start'],
          [2, 12, 'r7-badge', false],
          [3, 20, 'r7-done'],
          [4, 10, 'count', false],
          [5, 22, 'r12-done'],
          [5, 56, 'r3-card', false],
          [6, 34, 'empty', false],
        ]}
      />
    </>
  );
}
