// admin.accounting.sales-summary — Reading the sales summary for a period.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { AccountingBar, AccountingPage, AccountingView } from './screens.jsx';

export default function SalesSummary() {
  const s = useStage();
  const scroll = s.phone ? 120 * s.prog(2, 0, 14) : 0;
  const f = (a, b) => s.after(...a) && !s.after(...b);
  const focus = f([2, 14], [2, 32]) ? 'gross' : f([2, 32], [2, 50]) ? 'discounts' : f([2, 50], [3, 0]) ? 'net'
    : f([3, 14], [3, 40]) ? 'vat' : f([3, 40], [4, 0]) ? 'tips' : s.after(4, 20) ? 'total' : undefined;
  return (
    <>
      <AccountingPage bar={<AccountingBar />} scroll={scroll}>
        <AccountingView st={{ focus }} />
      </AccountingPage>
      <Finger
        moves={[
          [0, 30, 'card-summary', false],
          [1, 14, 'btn-7', false],
          [1, 40, 'btn-90', false],
          [2, 14, 'r-gross', false],
          [2, 32, 'r-discounts', false],
          [2, 50, 'r-net', false],
          [3, 14, 'r-vat', false],
          [3, 40, 'r-tips', false],
          [4, 20, 'r-total', false],
        ]}
      />
    </>
  );
}
