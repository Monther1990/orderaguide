// admin.loyalty.punch-card — Café punch card: stamps for a free item; only one program runs at a time.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from './labels.js';
import { LoyaltyPage, PROGRAM } from './screens.jsx';

export default function PunchCardTopic() {
  const s = useStage();
  const ticked = s.after(4, 15);
  const saved = s.after(5, 20);
  const nameTyping = s.after(1, 14);
  const punch = {
    name: nameTyping ? s.typed('Coffee Card', 1, 16, 14) : s.tx(L.punchCardName),
    stamps: s.after(2, 14) ? s.typed('6', 2, 18, 8) || '' : '5',
    focus: s.after(1, 12) && !s.after(2, 8) ? 'name' : s.after(2, 12) && !s.after(3, 8) ? 'stamps' : null,
    active: ticked,
    running: saved,
    help: saved ? 'active' : ticked ? 'other' : 'paused',
    pressed: s.after(5, 16) && !s.after(5, 22),
  };
  const program = saved ? { ...PROGRAM, active: false, running: false, help: 'paused' } : PROGRAM;
  return (
    <>
      <LoyaltyPage punch={punch} program={program} scroll={s.prog(5, 56, 14) * (s.phone ? 420 : 160)} />
      <Finger
        moves={[
          [0, 30, 'punch-card', false],
          [1, 12, 'pc-name'],
          [2, 12, 'pc-stamps'],
          [2, 50, 'pc-preview', false],
          [3, 20, 'pc-help', false],
          [4, 14, 'pc-active'],
          [5, 16, 'pc-save'],
          [5, 40, 'punch-badge', false],
          [5, 76, 'program-badge', false],
        ]}
      />
    </>
  );
}
