// kds.tickets.sold-out — hold a dish name on a ticket to mark it sold out ("86"): the row turns
// pink, a bottom sheet asks "Mark “…” as sold out?", "86 it" confirms (Cancel leaves it).
import { Finger, useStage } from '../../../ui/stage.jsx';
import { Board, KdsShell, Sheet86, TICKETS, Ticket, hold } from './screens.jsx';

export default function SoldOut() {
  const s = useStage();
  const holding = s.after(1, 18) && !s.after(1, 40);
  const open = s.after(4, 20) ? 1 - s.prog(4, 20, 12) : s.prog(1, 38, 14);
  return (
    <>
      <KdsShell
        overlay={
          <Sheet86
            open={open}
            item="Roasted Garlic Hummus"
            glowBody={hold(s, 2, 10)}
            pressed={s.after(4, 16) && !s.after(4, 20)}
          />
        }
      >
        <Board>
          {TICKETS.map((t) => (
            <Ticket key={t.id} t={t} o={t.id === 't7' ? { holdItem: holding ? 1 : -1 } : {}} />
          ))}
        </Board>
      </KdsShell>
      <Finger
        moves={[
          [0, 30, 't7-item-1', false],
          [1, 16, 't7-item-1'],
          [2, 14, 'sheet-body', false],
          [3, 16, 'sheet-cancel', false],
          [4, 16, 'sheet-86'],
        ]}
      />
    </>
  );
}
