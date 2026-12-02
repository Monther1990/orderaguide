// admin.credit.read-ledger — Reading an account's ledger: charges, payments, running balance.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { CreditPage, LedgerDrawer, scrollPath } from './screens.jsx';

const SCROLL = { desktop: [0, 120, 260], phone: [80, 200, 380] };

export default function ReadLedger() {
  const s = useStage();
  const sc = SCROLL[s.phone ? 'phone' : 'desktop'];
  const hl = s.after(1, 4) && !s.after(2, 0) ? 'row-0' : s.after(2, 4) && !s.after(3, 0) ? 'row-3' : s.after(3, 4) && !s.after(4, 0) ? 'owes' : s.after(4, 4) ? 'row-6' : '';
  return (
    <>
      <CreditPage st={{ x: 0 }} />
      <LedgerDrawer st={{ open: s.prog(0, 32, 14), hl, scroll: scrollPath(s, [[1, 0, sc[0]], [2, 0, sc[1]], [4, 0, sc[2]]], 16) }} />
      <Finger
        moves={[
          [0, 30, 'acc-3'],
          [1, 22, 'led-0', false],
          [2, 22, 'led-3', false],
          [3, 18, 'owes-0', false],
          [3, 44, 'owes-2', false],
          [4, 24, 'led-6', false],
        ]}
      />
    </>
  );
}
