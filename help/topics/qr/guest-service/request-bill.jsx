// qr.guest-service.request-bill — the white receipt button: confirm → Staff notified → tick for a minute.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from '../guest-ordering/labels.js';
import { BillSheet, BrowsePage, Fabs, GuestScreen, Toast, during, useG } from '../guest-ordering/screens.jsx';

function Notified({ show }) {
  const { t } = useG();
  return <Toast show={show}>{t(L.staffNotified)}</Toast>;
}

export default function RequestBill() {
  const s = useStage();
  const sent = s.after(2, 24);
  const since = s.frame - s.at(2, 24);
  const left = sent ? Math.max(0, 1 - since / 1800) : 0;
  const open = sent ? 1 - s.prog(2, 22, 12) : s.prog(1, 16, 14);
  return (
    <>
      <GuestScreen>
        <BrowsePage st={{}} />
        <Fabs bill={{ done: sent, left, glow: during(s, 0, 16, 90) || during(s, 3, 10, 100), pressed: during(s, 1, 14, 20) }} />
        <BillSheet open={open} st={{ pressed: during(s, 2, 20, 26) }} />
        <Notified show={s.after(3, 50) ? 1 - s.prog(3, 50, 10) : s.prog(2, 26, 10)} />
      </GuestScreen>
      <Finger
        moves={[
          [0, 24, 'fab-bill', false],
          [1, 14, 'fab-bill'],
          [2, 20, 'confirm-bill'],
          [3, 16, 'fab-bill', false],
        ]}
      />
    </>
  );
}
