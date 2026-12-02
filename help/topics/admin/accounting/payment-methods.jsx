// admin.accounting.payment-methods — Cash, card, online and on-account totals.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { AccountingBar, AccountingPage, AccountingView } from './screens.jsx';

export default function PaymentMethods() {
  const s = useStage();
  const S = s.phone ? 500 : 0;
  const scroll = s.after(3, 0) ? S * (1 - s.prog(3, 0, 14)) : S * s.prog(0, 6, 16);
  const mfocus = s.after(1, 14) && !s.after(2, 0) ? (s.after(1, 68) ? 3 : s.after(1, 50) ? 2 : s.after(1, 32) ? 1 : 0) : undefined;
  return (
    <>
      <AccountingPage bar={<AccountingBar />} scroll={scroll}>
        <AccountingView st={{ focus: s.after(0, 24) && !s.after(1, 0) ? 'methods' : undefined, mfocus, share: s.after(2, 14) && !s.after(3, 0) }} />
      </AccountingPage>
      <Finger
        moves={[
          [0, 30, 'card-methods', false],
          [1, 14, 'm-0', false],
          [1, 32, 'm-1', false],
          [1, 50, 'm-2', false],
          [1, 68, 'm-3', false],
          [2, 14, 'share-0', false],
          [2, 40, 'share-2', false],
          [3, 20, 'export', false],
        ]}
      />
    </>
  );
}
