// special-room.room-station.print-modes — the mode button cycles Screen → Screen + Print → Print only
// (this device only, with an italic toast). When the device prints, each card gets a ⎙ reprint
// button ("Reprinting…"); "Print only" swaps the cards for a list with printed / Print again / Done.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from './labels.js';
import { NEW_REQUEST, PrintList, Queue, REQUESTS, RequestCard, RoomShell, RoomToast, hold, toastAt } from './screens.jsx';

export default function PrintModes() {
  const s = useStage();
  const mode = s.after(4, 18) ? 'print' : s.after(2, 18) ? 'both' : 'screen';
  const canPrint = s.prog(2, 18, 10);
  const enter7 = s.prog(5, 6, 12);
  const exit12 = s.prog(6, 22, 12);
  const rows = [
    ...REQUESTS.map((r) => ({ r, printed: true, exit: r.id === 'r12' ? exit12 : 0 })),
    ...(s.after(5, 6) ? [{ r: NEW_REQUEST, printed: s.after(5, 24), enter: enter7 }] : []),
  ];
  const count = REQUESTS.length + (s.after(5, 6) ? 1 : 0) - (s.after(6, 22) ? 1 : 0);
  const modeToast = s.step === 2 ? toastAt(s, 2, 20, 36) : s.step === 4 ? toastAt(s, 4, 20, 36) : 0;
  const reprint = s.step === 3 ? toastAt(s, 3, 26, 34) : s.step === 5 ? toastAt(s, 5, 48, 30) : 0;
  return (
    <>
      <RoomShell
        st={{
          count,
          mode,
          glow: { mode: hold(s, 0, 20) + hold(s, 1, 6) + hold(s, 7, 10) },
          pressed: { mode: (s.after(2, 16) && !s.after(2, 20)) || (s.after(4, 16) && !s.after(4, 20)) },
        }}
        overlay={
          <>
            <RoomToast show={modeToast} italic>{s.tx(mode === 'print' ? L.modePrint : L.modeBoth)}</RoomToast>
            <RoomToast show={reprint} italic>{s.tx(L.reprinting)}</RoomToast>
          </>
        }
      >
        {mode === 'print' ? (
          <PrintList
            rows={rows}
            o={{
              pressed: { again: s.after(5, 46) && !s.after(5, 50) ? 'r7' : null, done: s.after(6, 20) && !s.after(6, 24) ? 'r12' : null },
              glow: { printed: s.step === 5 && s.after(5, 26) ? 'r7' : null },
            }}
          />
        ) : (
          <Queue>
            {REQUESTS.map((r) => (
              <RequestCard
                key={r.id}
                r={r}
                o={{
                  canPrint: mode === 'both' ? canPrint : 0,
                  pressed: { reprint: r.id === 'r9' && s.after(3, 24) && !s.after(3, 28) },
                  hl: { reprint: r.id === 'r9' ? hold(s, 3, 4) : 0 },
                }}
              />
            ))}
          </Queue>
        )}
      </RoomShell>
      <Finger
        moves={[
          [0, 30, 'mode', false],
          [2, 16, 'mode'],
          [3, 24, 'r9-reprint'],
          [4, 16, 'mode'],
          [5, 26, 'row-r7', false],
          [5, 46, 'again-r7'],
          [6, 20, 'rowdone-r12'],
          [6, 48, 'row-r3', false],
          [7, 16, 'mode', false],
        ]}
      />
    </>
  );
}
