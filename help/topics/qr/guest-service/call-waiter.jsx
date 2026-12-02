// qr.guest-service.call-waiter — the black bell: optional note → Ring for service → Staff notified → 60 s wait.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from '../guest-ordering/labels.js';
import { BellSheet, BrowsePage, Fabs, GuestScreen, Toast, during, useG } from '../guest-ordering/screens.jsx';

function Notified({ show }) {
  const { t } = useG();
  return <Toast show={show}>{t(L.staffNotified)}</Toast>;
}

export default function CallWaiter() {
  const s = useStage();
  const rung = s.after(3, 20);
  const since = s.frame - s.at(3, 20);
  const left = rung ? Math.max(0, 1 - since / 1800) : 0;
  const open = rung ? 1 - s.prog(3, 18, 12) : s.prog(1, 16, 14);
  const st = {
    note: s.typed(s.ar ? 'ماء إضافي من فضلك' : 'Two more waters, please', 2, 20, 16),
    focus: s.after(2, 16) && !s.after(3, 12),
    pressed: during(s, 3, 16, 22),
  };
  return (
    <>
      <GuestScreen>
        <BrowsePage st={{}} />
        <Fabs bell={{ done: rung, left, glow: during(s, 0, 16, 90) || during(s, 4, 10, 100), pressed: during(s, 1, 14, 20) }} />
        <BellSheet open={open} st={st} />
        <Notified show={s.after(4, 40) ? 1 - s.prog(4, 40, 10) : s.prog(3, 22, 10)} />
      </GuestScreen>
      <Finger
        moves={[
          [0, 24, 'fab-bell', false],
          [1, 14, 'fab-bell'],
          [2, 14, 'bell-note'],
          [3, 16, 'ring-bell'],
          [4, 16, 'fab-bell', false],
        ]}
      />
    </>
  );
}
