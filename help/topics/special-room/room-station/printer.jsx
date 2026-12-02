// special-room.room-station.printer — "This device's printers": the panel looks for QZ Tray (red /
// green dot, Refresh), then "Special room tickets" gets a printer from the list, "Use this device's
// default" is shown, and "Test print" / "Test Arabic" end with "Sent to <printer>".
import { Finger, useStage } from '../../../ui/stage.jsx';
import { PRINTERS, Queue, REQUESTS, RequestCard, RoomShell, hold } from './screens.jsx';

export default function Printer() {
  const s = useStage();
  const open = s.prog(1, 18, 10) * (1 - s.prog(7, 18, 8));
  let status = 'checking';
  if (s.after(1, 44)) status = 'missing';
  if (s.after(3, 0)) status = 'checking';
  if (s.after(3, 8)) status = 'ready';
  const selectOpen = s.prog(4, 16, 8) * (1 - s.prog(4, 42, 6));
  const chosen = s.after(4, 42) ? PRINTERS[0] : null;
  const testing = s.after(6, 18) && !s.after(6, 34) ? 'en' : s.after(6, 54) && !s.after(6, 66) ? 'ar' : null;
  const sent = s.after(6, 34) ? PRINTERS[0] : null;
  const press = (st, f) => s.after(st, f) && !s.after(st, f + 4);
  return (
    <>
      <RoomShell
        st={{
          count: REQUESTS.length,
          mode: 'both',
          panel: open > 0,
          glow: { printers: hold(s, 0, 20) },
          pressed: { printers: press(1, 16) || press(7, 16) },
        }}
        panel={{
          open,
          status,
          chosen,
          selectOpen,
          hover: s.after(4, 34) ? 0 : -1,
          testing,
          sent,
          pressed: { refresh: press(2, 30), test: press(6, 16), testAr: press(6, 52) },
          glow: { select: hold(s, 4, 4) * (1 - selectOpen), useDefault: hold(s, 5, 14) },
        }}
      >
        <Queue>
          {REQUESTS.map((r) => (
            <RequestCard key={r.id} r={r} o={{ canPrint: true }} />
          ))}
        </Queue>
      </RoomShell>
      <Finger
        moves={[
          [0, 30, 'printers', false],
          [1, 16, 'printers'],
          [2, 30, 'prn-refresh'],
          [3, 20, 'prn-status', false],
          [4, 14, 'prn-select'],
          [4, 40, 'prn-opt-0'],
          [5, 20, 'prn-default', false],
          [6, 16, 'prn-test'],
          [6, 52, 'prn-test-ar'],
          [7, 16, 'printers'],
        ]}
      />
    </>
  );
}
