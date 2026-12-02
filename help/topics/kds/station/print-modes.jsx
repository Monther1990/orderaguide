// kds.station.print-modes — the mode pill cycles Screen → Screen + Print → Print only (this device
// only). "Print only" swaps the board for the print station: Print / Print again / Test print.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { Board, KdsShell, PrintStation, TICKETS, Ticket, hold, pulse } from './screens.jsx';

const ROW = {
  t2: { id: 't2', table: 'T-2', kot: 'KOT-TA-0049', no: '261202-2D94AC', n: 2 },
  t7: { id: 't7', table: 'T-7', kot: 'KOT-TA-0048', no: '261202-B71F05', n: 3 },
  t105: { id: 't105', table: 'T-105', kot: 'KOT-ON-0047', no: '261202-8E30D2', n: 2 },
  t4: { id: 't4', table: 'T-4', kot: 'KOT-TA-0042', no: '261202-4C1A9E', n: 3 },
};

export default function PrintModes() {
  const s = useStage();
  const mode = s.after(3, 18) ? 'print' : s.after(2, 18) ? 'both' : 'screen';
  const printedT2 = s.after(4, 34);
  const st = {
    pending: printedT2 ? [] : [ROW.t2],
    printed: printedT2 ? [ROW.t2, ROW.t7, ROW.t105, ROW.t4] : [ROW.t7, ROW.t105, ROW.t4],
    pressed: {
      id: s.after(4, 28) && !s.after(4, 34) ? 't2' : null,
      again: s.after(5, 16) && !s.after(5, 22) ? 't2' : null,
    },
    glow: { test: hold(s, 6, 10), again: pulse(s, 5, 14, 30) },
  };
  return (
    <>
      <KdsShell
        st={{
          mode,
          glow: { mode: hold(s, 0, 20) + hold(s, 1, 6) },
          pressed: { mode: (s.after(2, 14) && !s.after(2, 18)) || (s.after(3, 14) && !s.after(3, 18)) },
        }}
      >
        {mode === 'print' ? (
          <PrintStation st={st} />
        ) : (
          <Board>
            {TICKETS.map((t) => (
              <Ticket key={t.id} t={t} />
            ))}
          </Board>
        )}
      </KdsShell>
      <Finger
        moves={[
          [0, 30, 'mode', false],
          [2, 16, 'mode'],
          [3, 16, 'mode'],
          [4, 30, 'ps-print-0'],
          [5, 16, 'ps-again-0'],
          [6, 16, 'ps-test'],
        ]}
      />
    </>
  );
}
