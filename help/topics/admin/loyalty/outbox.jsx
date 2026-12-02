// admin.loyalty.outbox — Checking what was sent on WhatsApp, and exporting the contact list.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from './labels.js';
import { LoyaltyPage, OutboxSheet, PHONE_MEMBERS_SCROLL, PROGRAM } from './screens.jsx';

export default function Outbox() {
  const s = useStage();
  const open = s.after(3, 20) ? 1 - s.prog(3, 20, 12) : s.prog(1, 18, 14);
  return (
    <>
      <LoyaltyPage program={PROGRAM} members={{}} scroll={s.phone ? PHONE_MEMBERS_SCROLL : 0} />
      <OutboxSheet open={open} />
      <Toast show={s.prog(4, 20, 10)}>{s.tx(L.exported)}</Toast>
      <Finger
        moves={[
          [0, 30, 'lm-outbox', false],
          [1, 16, 'lm-outbox'],
          [2, 20, 'ob-row-0', false],
          [3, 16, 'ob-close'],
          [3, 34, 'lm-outbox', false],
          [4, 16, 'lm-export'],
        ]}
      />
    </>
  );
}
