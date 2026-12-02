// pos.till-orders.floor — the till screen at a glance: tables left, bill right, ticket buttons, top bar.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { PosScreen, pulse } from '../screens.jsx';

export default function Floor() {
  const s = useStage();
  const open = s.after(2, 16);
  return (
    <>
      <PosScreen
        h={{ printerBadge: 0, glow: s.step === 4 ? (s.local < 40 ? 'h-calls' : s.local < 70 ? 'h-printer' : 'h-close-day') : null }}
        floor={{
          selected: open ? 'T-1' : null,
          glow: { 'tbl-T-1': pulse(s, 1, 10, 50), types: pulse(s, 3, 10, 50), filters: pulse(s, 5, 10, 50) },
        }}
        bill={open ? { mode: 'session', table: 'T-1' } : { mode: 'empty' }}
      />
      <Finger
        moves={[
          [0, 40, 'tbl-T-3', false],
          [1, 16, 'tbl-T-1', false],
          [2, 14, 'tbl-T-1'],
          [3, 16, 'add-takeaway', false],
          [4, 14, 'h-calls', false],
          [4, 44, 'h-printer', false],
          [4, 74, 'h-close-day', false],
          [5, 16, 'f-occupied', false],
          [5, 50, 'view-map', false],
        ]}
      />
    </>
  );
}
