// admin.credit.edit-account — Changing an account's credit limit; the Active switch.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { ACCOUNTS, AccountDrawer, CreditPage, scrollPath } from './screens.jsx';

export default function EditAccount() {
  const s = useStage();
  const saved = s.after(3, 16);
  const limitEdit = s.after(1, 10);
  const st = {
    mode: 'edit',
    open: saved ? 1 - s.prog(3, 16, 12) : s.prog(0, 32, 14),
    name: 'Al Mouj Marina Management',
    contact: 'Sara Thompson',
    phone: '+968 9000 0000',
    email: 'accounts@example.com',
    limit: limitEdit ? s.typed('500', 1, 16, 10) : '300',
    focus: limitEdit && !s.after(2, 0) ? 'limit' : null,
    active: true,
    pressed: s.after(3, 14) && !s.after(3, 18),
  };
  const rows = saved ? ACCOUNTS.map((a, i) => (i === 0 ? { ...a, limit: '500.000' } : a)) : ACCOUNTS;
  return (
    <>
      <CreditPage st={{ rows, hlRow: saved ? 0 : -1, x: s.phone ? scrollPath(s, [[0, 0, 210]], 16) : 0, pressed: { edit: s.after(0, 30) && !s.after(0, 34) ? 0 : -1 } }} />
      <AccountDrawer st={st} />
      <Finger
        moves={[
          [0, 30, 'edit-0'],
          [1, 10, 'ac-limit'],
          [2, 20, 'ac-active', false],
          [3, 14, 'ac-submit'],
          [3, 40, 'acc-0', false],
        ]}
      />
    </>
  );
}
