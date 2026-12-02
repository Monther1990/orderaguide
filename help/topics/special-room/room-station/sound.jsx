// special-room.room-station.sound — the top bar: "{n} waiting", the "🔔 Tap once to enable sound
// alerts" bar, the chime for a new request, "Sound" ↔ "Muted", and the live / reconnecting dot.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { NEW_REQUEST, Queue, REQUESTS, RequestCard, RoomShell, hold, pulse } from './screens.jsx';

export default function Sound() {
  const s = useStage();
  const bar = 1 - s.prog(1, 22, 10);
  const muted = s.after(3, 18) && !s.after(3, 60);
  const offline = s.step === 4 && s.after(4, 30);
  const in7 = s.after(2, 16);
  const list = in7 ? [...REQUESTS, NEW_REQUEST] : REQUESTS;
  const press = (st, f) => s.after(st, f) && !s.after(st, f + 4);
  return (
    <>
      <RoomShell
        st={{
          count: list.length,
          mode: 'both',
          soundBar: bar,
          muted,
          live: !offline,
          glow: { count: hold(s, 0, 10) + hold(s, 5, 10), sound: hold(s, 0, 30), dot: s.step === 4 ? s.prog(4, 12, 10) : 0, bar: hold(s, 1, 4) },
          pressed: { sound: press(3, 14) || press(3, 56) },
        }}
      >
        <Queue>
          {list.map((r) => (
            <RequestCard key={r.id} r={r} o={{ canPrint: true, ...(r.id === 'r7' ? { enter: s.prog(2, 16, 16), chime: pulse(s, 2, 16, 30) } : {}) }} />
          ))}
        </Queue>
      </RoomShell>
      <Finger
        moves={[
          [0, 30, 'count', false],
          [1, 20, 'sound-bar'],
          [2, 34, 'r7-card', false],
          [3, 14, 'sound'],
          [3, 56, 'sound'],
          [4, 14, 'live-dot', false],
          [5, 20, 'count', false],
        ]}
      />
    </>
  );
}
