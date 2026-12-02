// admin.credit.new-account — Opening a house (credit) account for a company or regular guest.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { ACCOUNTS, AccountDrawer, CreditPage } from './screens.jsx';

const NEW = { name: 'Al Noor Trading LLC', contact: 'Salim Al Hinai', limit: '300.000', owed: '0.000' };

export default function NewAccount() {
  const s = useStage();
  const created = s.after(6, 16);
  const focus =
    s.after(6, 0) ? null : s.after(5, 10) ? 'notes' : s.after(4, 10) ? 'limit' : s.after(3, 36) ? 'email' : s.after(3, 8) ? 'phone' : s.after(2, 44) ? 'contact' : s.after(2, 8) ? 'name' : null;
  const st = {
    open: created ? 1 - s.prog(6, 16, 12) : s.prog(1, 16, 14),
    name: s.typed('Al Noor Trading LLC', 2, 12, 22),
    contact: s.typed('Salim Al Hinai', 2, 48, 22),
    phone: s.typed('+968 9000 0000', 3, 12, 22),
    email: s.typed('accounts@alnoor.example', 3, 40, 30),
    limit: s.typed('300', 4, 14, 10),
    notes: s.typed('Team lunches, invoiced monthly', 5, 14, 30),
    focus,
    pressed: s.after(6, 14) && !s.after(6, 18),
  };
  const rows = created ? [ACCOUNTS[0], { ...NEW, fade: s.prog(6, 26, 10) }, ...ACCOUNTS.slice(1)] : ACCOUNTS;
  return (
    <>
      <CreditPage st={{ rows, hlRow: created ? 1 : -1, hlCol: s.after(0, 20) && !s.after(1, 0) ? 'owed' : null, pressed: { newAcc: s.after(1, 14) && !s.after(1, 18) } }} />
      <AccountDrawer st={st} />
      <Finger
        moves={[
          [0, 34, 'acc-3', false],
          [1, 14, 'cr-new'],
          [2, 8, 'ac-name'],
          [2, 44, 'ac-contact'],
          [3, 8, 'ac-phone'],
          [3, 36, 'ac-email'],
          [4, 10, 'ac-limit'],
          [5, 10, 'ac-notes'],
          [6, 14, 'ac-submit'],
          [6, 40, 'acc-1', false],
        ]}
      />
    </>
  );
}
