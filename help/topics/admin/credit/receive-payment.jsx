// admin.credit.receive-payment — Recording a payment on a credit account from its ledger.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { ACCOUNTS, CreditPage, LedgerDrawer, scrollPath } from './screens.jsx';

const LEDGER_END = { desktop: 330, phone: 420 };

export default function ReceivePayment() {
  const s = useStage();
  const received = s.after(4, 16);
  const closed = s.after(5, 32);
  const st = {
    open: closed ? 1 - s.prog(5, 32, 12) : s.prog(1, 16, 14),
    hl: s.after(2, 6) && !s.after(3, 0) ? 'summary' : '',
    amount: s.typed('66.675', 3, 12, 14),
    amountFocus: s.after(3, 8) && !s.after(3, 38),
    note: s.typed('Cheque #004600', 3, 44, 26),
    noteFocus: s.after(3, 40) && !s.after(4, 10),
    received,
    pressed: s.after(4, 14) && !s.after(4, 18),
    scroll: scrollPath(s, [[5, 0, LEDGER_END[s.phone ? 'phone' : 'desktop']]], 16),
  };
  const rows = received ? ACCOUNTS.map((a, i) => (i === 3 ? { ...a, owed: '0.000' } : a)) : ACCOUNTS;
  return (
    <>
      <CreditPage
        st={{
          rows,
          outstanding: received ? '99.470' : '166.145',
          hlCol: s.after(0, 10) && !s.after(1, 0) ? 'owed' : null,
          hlRow: closed ? 3 : -1,
          x: s.phone ? scrollPath(s, [[0, 0, 150]], 14) : 0,
        }}
      />
      <LedgerDrawer st={st} />
      <Finger
        moves={[
          [0, 30, 'owed-3', false],
          [1, 14, 'acc-3'],
          [2, 20, 'led-summary', false],
          [3, 8, 'led-amount'],
          [3, 40, 'led-note'],
          [4, 14, 'led-receive'],
          [4, 40, 'led-0', false],
          [5, 30, 'led-close'],
        ]}
      />
    </>
  );
}
