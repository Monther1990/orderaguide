// pos.till-payment.print — the printer button on the bill, and the "Printer" popover when the printer is off.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from '../labels.js';
import { PosScreen, PrinterPopover, pulse } from '../screens.jsx';

export default function Print() {
  const s = useStage();
  const pressed = (st, f) => s.after(st, f) && !s.after(st, f + 6);
  const offline = s.after(2, 8) && !s.after(4, 30);
  const pop = s.prog(3, 16, 10);
  const jobs = offline
    ? [
        { kind: L.billJob, table: 'T-1', time: '07:44 PM · no-printer' },
        { kind: L.kitchenJob, table: 'T-104', time: '07:41 PM · no-printer' },
      ]
    : [];
  return (
    <>
      <PosScreen
        h={{ printerBadge: offline ? 2 : 0, glow: s.step === 2 ? 'h-printer' : null, pressed: pressed(3, 14) ? 'h-printer' : null }}
        floor={{ selected: 'T-1' }}
        bill={{ mode: 'session', table: 'T-1', pressed: pressed(1, 14) ? 'print' : null, glow: { print: pulse(s, 0, 20, 60) } }}
      >
        <PrinterPopover open={pop} v={{ offline, jobs, pressed: pressed(4, 20) ? 'try' : null }} />
        <Toast show={s.after(2, 10) && !s.after(3, 10) ? 1 : 0} tone="warn">{s.tx(L.printerOfflineToast)}</Toast>
      </PosScreen>
      <Finger
        moves={[
          [0, 30, 'bill-print', false],
          [1, 14, 'bill-print'],
          [2, 16, 'h-printer', false],
          [3, 14, 'h-printer'],
          [4, 20, 'pr-try-all'],
          [4, 56, 'pr-status', false],
          [5, 14, 'pr-opt-0', false],
          [5, 44, 'pr-opt-1', false],
        ]}
      />
    </>
  );
}
