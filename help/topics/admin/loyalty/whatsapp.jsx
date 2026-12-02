// admin.loyalty.whatsapp — Ticking members and sending them an offer on WhatsApp (no sender number set: open each chat).
import { Finger, useStage } from '../../../ui/stage.jsx';
import { LoyaltyPage, PHONE_MEMBERS_SCROLL, PROGRAM, WaSheet } from './screens.jsx';

export default function Whatsapp() {
  const s = useStage();
  const selected = [0, 1, 2].filter((i) => s.after(1, 13 + i * 16));
  const open = s.after(7, 20) ? 1 - s.prog(7, 20, 12) : s.prog(2, 18, 14);
  const w = {
    offer: s.typed('20% off every grill this Thursday', 3, 14, 22),
    offerFocus: s.after(3, 12) && !s.after(4, 6),
    scroll: s.phone ? s.prog(5, 0, 12) * 260 : 0,
  };
  return (
    <>
      <LoyaltyPage program={PROGRAM} members={{ selected }} scroll={s.phone ? PHONE_MEMBERS_SCROLL : 0} />
      <WaSheet open={open} w={w} />
      <Finger
        moves={[
          [0, 30, 'lm-caption', false],
          [1, 12, 'lm-check-0'],
          [1, 28, 'lm-check-1'],
          [1, 44, 'lm-check-2'],
          [2, 16, 'lm-wa'],
          [3, 12, 'wa-offer'],
          [4, 20, 'wa-preview', false],
          [5, 24, 'wa-warning', false],
          [6, 16, 'wa-chat-0'],
          [7, 16, 'wa-done'],
          [7, 34, 'lm-selected', false],
        ]}
      />
    </>
  );
}
