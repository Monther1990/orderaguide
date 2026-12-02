// admin.settings.billing — Billing & tax: tax, service charge, preview, tips and delivery fee.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { BillingTab, RestaurantTab, SaveBar, SettingsPage, saveFlow } from './screens.jsx';

export default function Billing() {
  const s = useStage();
  const ph = s.phone;
  const onTab = s.after(0, 26);
  const scroll = ph ? s.prog(2, 0, 14) * 120 + s.prog(3, 0, 14) * 300 - s.prog(4, 0, 14) * 140 : 0;
  const serviceRate = s.after(2, 38) ? s.typed('10', 2, 40, 8) : '0';
  const fee = s.after(4, 44) ? s.typed('1', 4, 46, 8) : '1.5';
  const st = {
    tax: s.prog(1, 18, 8),
    service: s.prog(2, 16, 8),
    serviceRate,
    serviceFocus: s.after(2, 36) && !s.after(3, 0),
    hl: s.after(3, 16) && !s.after(4, 0),
    fee,
    feeFocus: s.after(4, 42) && !s.after(5, 0),
  };
  const n = [s.after(1, 18), s.after(2, 16), s.after(2, 40), s.after(4, 46)].filter(Boolean).length;
  const sv = saveFlow(s, 5);
  const show = s.prog(1, 20, 12) * (1 - sv.gone);
  return (
    <>
      <SettingsPage tab={onTab ? 'billing' : 'restaurant'} strip="billing" scroll={scroll} dirty={show > 0.5 ? 'billing' : null}>
        {onTab ? <BillingTab st={st} /> : <RestaurantTab />}
      </SettingsPage>
      <SaveBar n={Math.max(n, 1)} show={show} saving={sv.saving} pressed={sv.pressed} />
      <Finger
        moves={[
          [0, 24, 'tab-billing'],
          [1, 16, 'sw-tax'],
          [1, 40, 'tax-rate', false],
          [2, 14, 'sw-service'],
          [2, 34, 'service-rate'],
          [3, 18, 'preview', false],
          [4, 14, 'sw-tips', false],
          [4, 40, 'fee'],
          [5, 16, 'save-changes'],
        ]}
      />
    </>
  );
}
