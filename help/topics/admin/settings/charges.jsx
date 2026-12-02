// admin.settings.charges — Billing & tax → Custom charges: add an extra percentage (e.g. tourism tax).
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from './labels.js';
import { BillingTab, ChargeDialog, SettingsPage } from './screens.jsx';

export default function Charges() {
  const s = useStage();
  const ph = s.phone;
  const scroll = s.prog(0, 6, 22) * (ph ? 1180 : 560);
  const name = s.typed('Tourism Tax', 2, 12, 16);
  const nameAr = s.typed('رسوم سياحية', 2, 40, 16);
  const pct = s.typed('4', 2, 72, 8);
  const dlg = {
    open: s.after(4, 38) ? 1 - s.prog(4, 38, 12) : s.prog(1, 16, 12),
    name,
    nameFocus: s.after(2, 10) && !s.after(2, 38),
    nameAr,
    nameArFocus: s.after(2, 38) && !s.after(2, 70),
    pct,
    pctFocus: s.after(2, 70) && !s.after(3, 8),
    calcOpen: s.after(3, 28) ? 0 : s.prog(3, 12, 8),
    calc: s.after(3, 28) ? 1 : 0,
    appliesOpen: s.after(3, 62) ? 0 : s.prog(3, 46, 8),
    applies: s.after(3, 62) ? 1 : 0,
    ready: !!(name && pct),
    pressed: s.after(4, 34) && !s.after(4, 40),
  };
  const svc = { name: s.ar ? 'رسوم الخدمة' : 'Service Charge', rate: '5%', calc: L.calcSubtotal, where: L.allBranches, active: false };
  const added = s.prog(4, 46, 12);
  const charges = added > 0
    ? [svc, { name: s.ar ? 'رسوم سياحية' : 'Tourism Tax', rate: '4%', calc: L.calcSubSvc, where: 'Muscat Waterfront', active: true, show: added }]
    : [svc];
  return (
    <>
      <SettingsPage tab="billing" scroll={scroll}>
        <BillingTab st={{ charges, addPressed: s.after(1, 14) && !s.after(1, 20) }} />
      </SettingsPage>
      <ChargeDialog st={dlg} />
      <Finger
        moves={[
          [0, 40, 'charges-head', false],
          [1, 14, 'add-charge'],
          [2, 10, 'ch-name'],
          [2, 38, 'ch-name-ar'],
          [2, 70, 'ch-pct'],
          [3, 10, 'ch-calc'],
          [3, 26, 'calc-opt-1'],
          [3, 44, 'ch-applies'],
          [3, 60, 'applies-opt-1'],
          [4, 10, 'ch-active', false],
          [4, 34, 'ch-add'],
          [5, 20, 'charge-active-1', false],
        ]}
      />
    </>
  );
}
