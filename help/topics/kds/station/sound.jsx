// kds.station.sound — the right side of the header: clock, "Sound on" / "Muted", the live dot,
// the "🔔 Tap once to enable sound alerts" bar, and the pop-up notes (waiter called, dish removed).
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L, fill } from './labels.js';
import { Board, KdsShell, KdsToast, TICKETS, Ticket, hold } from './screens.jsx';

export default function Sound() {
  const s = useStage();
  const bar = 1 - s.prog(1, 22, 10);
  const muted = s.after(3, 18) && !s.after(3, 62);
  const offline = s.after(4, 34) && !s.after(4, 64);
  const t2 = s.prog(2, 16, 16);
  const list = TICKETS.filter((t) => t.id !== 't2' || t2 > 0);
  const call = s.step === 5 ? s.prog(5, 6, 10) * (1 - s.prog(5, 42, 8)) : 0;
  const removed = s.prog(5, 46, 14);
  const removedToast = s.step === 5 ? s.prog(5, 48, 10) : 0;
  return (
    <>
      <KdsShell
        st={{
          soundBar: bar,
          muted,
          live: !offline,
          glow: { clock: hold(s, 0, 16), dot: s.step === 4 ? s.prog(4, 12, 10) : 0, bar: hold(s, 1, 4) },
          pressed: { sound: (s.after(3, 14) && !s.after(3, 18)) || (s.after(3, 58) && !s.after(3, 62)) },
        }}
        overlay={
          <>
            <KdsToast show={call} italic>
              {fill(s.tx(L.waiterCalled), { table: '9' })}
            </KdsToast>
            <KdsToast show={removedToast} icon="✕">
              {fill(s.tx(L.itemRemoved), { item: 'Saffron Karak' })}
            </KdsToast>
          </>
        }
      >
        <Board>
          {list.map((t) => (
            <Ticket
              key={t.id}
              t={t}
              o={t.id === 't2' ? { enter: t2 } : t.id === 't4' ? { removing: { index: 1, p: removed } } : {}}
            />
          ))}
        </Board>
      </KdsShell>
      <Finger
        moves={[
          [0, 30, 'clock', false],
          [1, 20, 'sound-bar'],
          [2, 30, 't2-card', false],
          [3, 16, 'sound'],
          [3, 60, 'sound'],
          [4, 14, 'live-dot', false],
          [5, 20, 'toast', false],
        ]}
      />
    </>
  );
}
