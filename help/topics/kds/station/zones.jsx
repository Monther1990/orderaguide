// kds.station.zones — the zone chips in the header: "All zones" vs one station ("Hot Kitchen").
// With a zone on, tickets without its dishes leave and other dishes fade to 30 % (as live).
import { Finger, useStage } from '../../../ui/stage.jsx';
import { Board, KdsShell, TICKETS, Ticket, hold } from './screens.jsx';

export default function Zones() {
  const s = useStage();
  const zoneOn = s.after(2, 18) && !s.after(5, 18);
  // T-2 has no Hot Kitchen dish: it leaves when the zone is picked and comes back with All zones.
  const t2 = s.after(5, 18) ? s.prog(5, 18, 14) : 1 - s.prog(2, 18, 14);
  const list = TICKETS.filter((t) => t.id !== 't2' || t2 > 0);
  const glow = {
    hot: hold(s, 0, 20),
    all: hold(s, 1, 8),
  };
  const dot = hold(s, 4, 12);
  return (
    <>
      <KdsShell st={{ zone: zoneOn ? 'hot' : null, glow }}>
        <Board>
          {list.map((t) => (
            <Ticket key={t.id} t={t} o={{ dimOthers: zoneOn, hl: { dot }, ...(t.id === 't2' ? { enter: t2 } : {}) }} />
          ))}
        </Board>
      </KdsShell>
      <Finger
        moves={[
          [0, 30, 'chip-hot', false],
          [1, 12, 'chip-all', false],
          [2, 16, 'chip-hot'],
          [3, 16, 't4-item-1', false],
          [4, 14, 't7-dot-0', false],
          [5, 16, 'chip-all'],
          [6, 16, 'chip-hot', false],
        ]}
      />
    </>
  );
}
