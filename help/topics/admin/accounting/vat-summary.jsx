// admin.accounting.vat-summary — Working out the VAT owed for a period.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { AccountingBar, AccountingPage, AccountingView } from './screens.jsx';

export default function VatSummary() {
  const s = useStage();
  const V = s.phone ? 880 : 120;
  const scroll = s.after(5, 0) ? V * s.prog(5, 0, 14) : s.after(4, 0) ? V * (1 - s.prog(4, 0, 14)) : V * s.prog(0, 6, 16);
  const f = (a, b) => s.after(...a) && !s.after(...b);
  const focus = f([0, 24], [1, 0]) ? 'vat' : f([1, 14], [2, 0]) ? 'vout' : f([2, 14], [2, 34]) ? 'vcredit' : f([2, 34], [2, 54]) ? 'vpurch'
    : f([2, 54], [3, 0]) ? 'vexp' : f([3, 14], [4, 0]) ? 'vnet' : s.after(5, 20) ? 'note' : undefined;
  return (
    <>
      <AccountingPage bar={<AccountingBar fromFocus={f([4, 24], [5, 0])} />} scroll={scroll}>
        <AccountingView st={{ focus }} />
      </AccountingPage>
      <Finger
        moves={[
          [0, 30, 'card-vat', false],
          [1, 14, 'r-vout', false],
          [2, 14, 'r-vcredit', false],
          [2, 34, 'r-vpurch', false],
          [2, 54, 'r-vexp', false],
          [3, 14, 'r-vnet', false],
          [4, 24, 'date-from', false],
          [5, 24, 'vat-note', false],
        ]}
      />
    </>
  );
}
